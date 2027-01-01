import { apiFetch } from '../hooks/useApi';
import { dashboardCache } from './cacheUtils';

const REQUEST_TIMEOUT_MS = 5000;
const MAX_RETRIES = 1;

// Module-level controller so logout (or a subsequent login) can cancel an
// in-flight preload. Exported via `abortPreload` below.
let currentController = null;

export const abortPreload = () => {
  if (currentController) {
    try {
      currentController.abort();
    } catch (error) {
      console.error('Failed to abort in-flight preload:', error);
    }
    currentController = null;
  }
};

const emitProgress = (completed, total, message) => {
  try {
    const progress = total > 0 ? Math.round((completed / total) * 100) : 0;
    window.dispatchEvent(
      new CustomEvent('userDataPreloadProgress', {
        detail: { completed, total, progress, message },
      })
    );
    // Legacy event retained so existing listeners keep working.
    window.dispatchEvent(
      new CustomEvent('userDataLoadingProgress', {
        detail: { message, progress },
      })
    );
  } catch (error) {
    console.error('Failed to dispatch preload progress event:', error);
  }
};

// Fetch helper with a 5s timeout and one retry on failure. Honors an
// external AbortSignal so callers can cancel mid-flight without triggering
// a retry. Returns `null` when the request ultimately fails.
const safeFetch = async (path, { token, signal, attempt = 0 } = {}) => {
  if (signal && signal.aborted) {
    throw new DOMException('Preload aborted', 'AbortError');
  }

  try {
    const data = await apiFetch(path, {
      token,
      auth: Boolean(token),
      signal,
      timeout: REQUEST_TIMEOUT_MS,
    });
    return data;
  } catch (error) {
    // Do not retry if the caller explicitly aborted — surface the abort.
    if (signal && signal.aborted) {
      throw error;
    }
    if (attempt < MAX_RETRIES) {
      return safeFetch(path, { token, signal, attempt: attempt + 1 });
    }
    console.error(
      `safeFetch gave up on ${path}:`,
      (error && error.message) || error
    );
    return null;
  }
};

// Only data that a page reads from cache after sign-in. The dashboard loads the
// course and lecturer lists itself, so preloading them would download them twice.
const buildEndpoints = () => [
  { key: 'trackedCourses', url: `/api/tracked-courses`, auth: true },
  { key: 'trackedLecturers', url: `/api/tracked-lecturers`, auth: true },
  { key: 'contactRequests', url: `/api/contact-requests/my-requests`, auth: true },
];

export const preloadUserData = async (token, userId) => {
  const userData = {
    trackedCourses: [],
    trackedLecturers: [],
    contactRequests: [],
  };

  if (!token || !userId) return userData;

  // Cancel any previous in-flight preload before starting a new one so two
  // concurrent logins cannot race each other.
  abortPreload();
  currentController = new AbortController();
  const { signal } = currentController;
  const localController = currentController;

  const endpoints = buildEndpoints();
  const total = endpoints.length;
  let completed = 0;

  emitProgress(0, total, 'starting preload');

  // Fire all requests in parallel. Each one updates progress as soon as it
  // settles so the UI reflects real completion, not fixed checkpoints.
  const results = await Promise.allSettled(
    endpoints.map((endpoint) =>
      safeFetch(endpoint.url, {
        token: endpoint.auth ? token : undefined,
        signal,
      }).then(
        (data) => {
          completed += 1;
          emitProgress(completed, total, `loaded ${endpoint.key}`);
          return { key: endpoint.key, data };
        },
        (error) => {
          completed += 1;
          emitProgress(completed, total, `failed ${endpoint.key}`);
          throw error;
        }
      )
    )
  );

  // If the preload was aborted (e.g. logout) bail out without touching caches
  // — we do not want to persist data that belongs to a session the user just
  // ended.
  if (signal.aborted) {
    if (currentController === localController) currentController = null;
    return userData;
  }

  const resultMap = {};
  for (const result of results) {
    if (result.status === 'fulfilled' && result.value && result.value.data) {
      resultMap[result.value.key] = result.value.data;
    }
  }

  userData.trackedCourses = resultMap.trackedCourses || [];
  userData.trackedLecturers = resultMap.trackedLecturers || [];
  userData.contactRequests = resultMap.contactRequests || [];

  try {
    saveToCache(userData);
  } catch (error) {
    console.error('Failed to persist preloaded data to cache:', error);
  }

  emitProgress(total, total, 'preload complete');
  if (currentController === localController) currentController = null;

  return userData;
};

const saveToCache = (userData) => {
  dashboardCache.saveToCache('tracked_courses', userData.trackedCourses);

  const timestamp = Date.now();

  localStorage.setItem(
    'tracked_courses_data',
    JSON.stringify({
      trackedCourses: userData.trackedCourses,
      timestamp,
    })
  );

  localStorage.setItem(
    'tracked_lecturers_data',
    JSON.stringify({
      trackedLecturers: userData.trackedLecturers,
      timestamp,
    })
  );

  localStorage.setItem(
    'contact_requests_data',
    JSON.stringify({
      contactRequests: userData.contactRequests,
      timestamp,
    })
  );

  sendDataLoadedEvents(userData);
};

const sendDataLoadedEvents = (userData) => {
  try {
    window.dispatchEvent(
      new CustomEvent('trackedCoursesPreloaded', {
        detail: {
          count: userData.trackedCourses.length,
          timestamp: Date.now(),
        },
      })
    );
    window.dispatchEvent(
      new CustomEvent('trackedLecturersPreloaded', {
        detail: {
          count: userData.trackedLecturers.length,
          timestamp: Date.now(),
        },
      })
    );
    window.dispatchEvent(
      new CustomEvent('contactRequestsPreloaded', {
        detail: {
          count: userData.contactRequests.length,
          timestamp: Date.now(),
        },
      })
    );
  } catch (error) {
    console.error('Failed to dispatch data-loaded events:', error);
  }
};

export default preloadUserData;
