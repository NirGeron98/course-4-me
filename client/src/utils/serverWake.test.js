const AWAKE_WINDOW_MS = 13 * 60 * 1000;
const ok = (body) => ({
  ok: true,
  status: 200,
  text: async () => JSON.stringify(body),
});

let wakeServer;
let apiFetch;

beforeEach(() => {
  jest.resetModules();
  jest.useFakeTimers();
  localStorage.clear();
  global.fetch = jest.fn();
  ({ wakeServer } = require("./serverWake"));
  ({ apiFetch } = require("../hooks/useApi"));
});

afterEach(() => jest.useRealTimers());

const advance = async (ms) => {
  for (let elapsed = 0; elapsed < ms; elapsed += 500) {
    jest.advanceTimersByTime(500);
    for (let i = 0; i < 10; i += 1) await Promise.resolve();
  }
};

test("concurrent callers share one health check", async () => {
  global.fetch.mockResolvedValue(ok({}));
  await Promise.all([wakeServer(), wakeServer()]);
  expect(global.fetch).toHaveBeenCalledTimes(1);
});

test("skips the check while the server answered recently, then checks again", async () => {
  global.fetch.mockResolvedValue(ok({}));
  await wakeServer();
  await wakeServer();
  expect(global.fetch).toHaveBeenCalledTimes(1);
  localStorage.setItem("serverLastContact", String(Date.now() - AWAKE_WINDOW_MS - 1));
  await wakeServer();
  expect(global.fetch).toHaveBeenCalledTimes(2);
});

test("a login sent during a 50 second cold start succeeds and is sent once", async () => {
  const start = Date.now();
  global.fetch.mockImplementation(async (url) => {
    if (url.endsWith("/api/health")) {
      if (Date.now() - start < 50000) throw new TypeError("Failed to fetch");
      return ok({});
    }
    return ok({ token: "t" });
  });

  let result;
  apiFetch("/api/auth/login", { method: "POST", body: {} }).then((data) => {
    result = data;
  });
  await advance(40000);
  expect(result).toBeUndefined();
  await advance(15000);

  expect(result).toEqual({ token: "t" });
  const logins = global.fetch.mock.calls.filter(([url]) => url.endsWith("/login"));
  expect(logins).toHaveLength(1);
});

test("an aborted request stops waiting and is never sent", async () => {
  global.fetch.mockImplementation(() => new Promise(() => {}));
  const controller = new AbortController();
  const request = apiFetch("/api/courses", { signal: controller.signal });
  controller.abort();
  await expect(request).rejects.toMatchObject({ aborted: true });
  expect(global.fetch).toHaveBeenCalledTimes(1);
});
