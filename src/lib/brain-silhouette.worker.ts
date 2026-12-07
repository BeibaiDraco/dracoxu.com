// Builds the silhouette texture for the cartoon brain off the main thread.
import { makeDome, silhouetteTexture } from './brain-geometry';

self.onmessage = (e: MessageEvent<number>) => {
  const data = silhouetteTexture(e.data, makeDome(128));
  (self as unknown as Worker).postMessage(data, [data.buffer]);
};
