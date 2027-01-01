import { useEffect, useState } from "react";

// The API runs on a Render free instance that is stopped after 15 idle
// minutes and needs about a minute to start again. This module wakes it as
// soon as the site opens and lets every request wait for it, instead of
// timing out half way through the start-up.
const API_BASE = process.env.REACT_APP_API_BASE_URL;
const STORAGE_KEY = "serverLastContact";
const AWAKE_WINDOW_MS = 13 * 60 * 1000;
const WAKE_DEADLINE_MS = 90 * 1000;
const ATTEMPT_TIMEOUT_MS = 30 * 1000;
const RETRY_DELAY_MS = 1500;
const SLOW_NOTICE_MS = 2500;

let wakePromise = null;
let isSlow = false;
const listeners = new Set();

const setSlow = (value) => {
  if (isSlow === value) return;
  isSlow = value;
  listeners.forEach((listener) => listener(value));
};

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const markServerAwake = () => {
  try {
    localStorage.setItem(STORAGE_KEY, String(Date.now()));
  } catch {
    // Storage can be blocked; the only cost is an extra health check.
  }
};

const wasRecentlyAwake = () => {
  try {
    const elapsed = Date.now() - Number(localStorage.getItem(STORAGE_KEY));
    return elapsed >= 0 && elapsed < AWAKE_WINDOW_MS;
  } catch {
    return false;
  }
};

const pingOnce = async () => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ATTEMPT_TIMEOUT_MS);
  try {
    const response = await fetch(`${API_BASE}/api/health`, {
      signal: controller.signal,
      cache: "no-store",
    });
    return response.ok;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
};

const runWake = async () => {
  const deadline = Date.now() + WAKE_DEADLINE_MS;
  const slowTimer = setTimeout(() => setSlow(true), SLOW_NOTICE_MS);
  try {
    while (Date.now() < deadline) {
      if (await pingOnce()) {
        markServerAwake();
        return true;
      }
      if (navigator.onLine === false) return false;
      await sleep(RETRY_DELAY_MS);
    }
    return false;
  } finally {
    clearTimeout(slowTimer);
    setSlow(false);
  }
};

// Resolves to true once the server answers, or false if it never did. Never
// rejects, and concurrent callers share one attempt.
export const wakeServer = () => {
  if (wasRecentlyAwake()) return Promise.resolve(true);
  if (!wakePromise) {
    wakePromise = runWake().finally(() => {
      wakePromise = null;
    });
  }
  return wakePromise;
};

// True only while a wake-up is taking noticeably long.
export const useServerWaking = () => {
  const [waking, setWaking] = useState(isSlow);

  useEffect(() => {
    setWaking(isSlow);
    listeners.add(setWaking);
    return () => {
      listeners.delete(setWaking);
    };
  }, []);

  return waking;
};
