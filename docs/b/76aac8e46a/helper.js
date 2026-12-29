// A copy of the game without a picture: makes models, pictures and sounds for the page (see index.html).
import init, { make, paint_new } from './rustrts.js';

onmessage = async ({ data }) => {
  if (data.module) {
    await init({ module_or_path: data.module });
    paint_new(data.design);
    postMessage({});
  } else {
    const bytes = make(data.n);
    postMessage({ n: data.n, bytes }, [bytes.buffer]);
  }
};
