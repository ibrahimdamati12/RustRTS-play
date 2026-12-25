// A copy of the game without a picture: makes models, pictures and sounds for the page (see index.html).
import init, { make } from './rustrts.js';

onmessage = async ({ data }) => {
  if (data.module) {
    await init({ module_or_path: data.module });
    postMessage({});
  } else {
    const bytes = make(data.n);
    postMessage({ n: data.n, bytes }, [bytes.buffer]);
  }
};
