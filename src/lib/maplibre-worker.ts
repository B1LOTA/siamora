import { setWorkerUrl } from "maplibre-gl";
import workerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?url";

// Loaded only from the client-side map initializer so SSR never touches WebGL.
export function configureMaplibreWorker() {
  setWorkerUrl(workerUrl);
}
