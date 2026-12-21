import { lazy, type ComponentType } from "react";

/**
 * Recovery for visitors who still have a page from an older deploy open.
 *
 * Every deploy renames the hashed JS chunks (Projects-<hash>.js). A tab that
 * loaded the previous index.html still asks for the old names when it opens
 * a lazy page, those files no longer exist, and the import fails with
 * "Failed to fetch dynamically imported module". Reloading fetches the new
 * index.html and its current chunk names, so we reload once. A short guard in
 * sessionStorage stops a reload loop if the chunk is genuinely broken.
 */
const RELOAD_KEY = "portfolio:chunk-reload-at";
const RELOAD_GUARD_MS = 10_000;
let reloadedThisPage = false;

const CHUNK_ERROR =
  /dynamically imported module|Importing a module script failed|Failed to load module script|error loading dynamically imported module/i;

export const isChunkLoadError = (error: unknown): boolean =>
  CHUNK_ERROR.test(error instanceof Error ? error.message : String(error));

/** A chunk loaded, so the last reload (if any) worked: let a later deploy reload again. */
const clearReloadGuard = () => {
  try {
    sessionStorage.removeItem(RELOAD_KEY);
  } catch {
    // Nothing to clear when storage is blocked.
  }
};

/** Reloads the page once; returns false when a reload was already tried just now. */
export const reloadForNewDeploy = (): boolean => {
  if (reloadedThisPage) return false;
  try {
    const last = Number(sessionStorage.getItem(RELOAD_KEY) ?? 0);
    if (Date.now() - last < RELOAD_GUARD_MS) return false;
    sessionStorage.setItem(RELOAD_KEY, String(Date.now()));
  } catch {
    // Without storage the guard can't survive the reload, so reloading could loop: skip it.
    return false;
  }
  reloadedThisPage = true;
  window.location.reload();
  return true;
};

/** React.lazy that reloads once when its chunk belongs to a previous deploy. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const lazyWithReload = <T extends ComponentType<any>>(load: () => Promise<{ default: T }>) =>
  lazy(() =>
    load().then(
      (module) => {
        clearReloadGuard();
        return module;
      },
      (error: unknown) => {
        // While the page reloads, keep the Suspense fallback instead of an error screen.
        if (isChunkLoadError(error) && reloadForNewDeploy()) return new Promise<never>(() => {});
        throw error;
      },
    ),
  );

/** Vite fires this when preloading a lazy chunk's dependencies fails. */
export const installPreloadErrorReload = () => {
  window.addEventListener("vite:preloadError", (event) => {
    if (reloadForNewDeploy()) event.preventDefault();
  });
};
