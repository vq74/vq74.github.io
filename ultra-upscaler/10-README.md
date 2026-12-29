# ULTRA UPSCALER

A static, browser-local image upscaler made for Hassan Mohamed.

## Deploy to Vercel

Upload the contents of this directory to a private GitHub repository, then import it in Vercel.

- Framework preset: **Other**
- Root directory: **./**
- Build command: leave empty
- Output directory: **.** (or leave the default for a static project)
- No environment variables, API keys, server or paid service required.

Use HTTPS for clipboard permissions. You can also paste with Ctrl/Cmd + V or use the file picker.

For local testing, serve this folder with any static HTTP server, for example `python -m http.server 8000`, then open `http://localhost:8000`. A double-clicked file is not the supported path because the model is loaded with fetch.

## Features

- Arabic RTL / English, dark / light, four original accent colors.
- Upload, drag and drop, clipboard button and paste shortcut.
- PNG/JPG/WEBP input and output. PNG preserves alpha. JPG fills transparency white.
- Real neural super-resolution in the browser using UpscalerJS 1.0.0, TensorFlow.js 4.11.0 and ESRGAN Slim 2× / 4×.
- 1K = 1024, 2K = 2048, 4K = 3840 pixels on the longest edge, capped at 4× the original. Small inputs will not be padded with fake detail to reach a marketing resolution. Inputs already above a target are not reduced.
- Tiled inference with padding, progress and cancellation.
- The neural model contributes luminance detail. Original chroma and alpha are reapplied to reduce color drift. Optional light denoise / sharpen is off by default.
- Aligned comparison with a clipped original overlay, pointer/touch drag, keyboard-accessible range slider and split 4× magnifier.
- No upload, analytics, remote image API, payment or hidden fallback.
- Nano Banana API is a clearly disabled **Coming soon** placeholder. It does not accept, save, test or use API keys. It will require additional implementation, not simply entering a key.

## Honest limits

Neural super-resolution estimates missing detail. It cannot promise pixel identity, recover information that was never captured, or guarantee unchanged text / faces. This is stated in the interface. It is not a generative text-to-image service, but the resulting fine texture is still an estimate.

This lightweight local model is not the same quality as larger cloud models. Performance depends heavily on GPU, image size and browser. Large 4K images can take minutes and use substantial memory, especially on phones. Use recent Chrome or Edge and begin with a smaller input. Inputs are limited to 20 MB and 16 megapixels. Images are decoded as browser sRGB; EXIF metadata and embedded color profiles are not preserved in exported files. The image is not uploaded.

All inference libraries and model weights are bundled here. Google Fonts requests are used only for interface typography; they do not receive images. Browser asset caching is not a guaranteed offline installation. There is no service worker.

## Validation

Tested in headless Chrome with WebGL (software-rendered GPU):

- Real flower image: 128 × 128 → 512 × 512, about 18 seconds.
- Public-domain Grace Hopper portrait: 137 × 160 → 548 × 640, about 19 seconds, extra enhancement enabled.
- Actual PNG, JPEG and WEBP exports checked for file format and dimensions.
- Transparent PNG input/output checked for alpha.
- Slider clips at 20% and 80%, both image layers keep the same displayed bounds.
- Magnifier inspected visually after adjustment to 4× display scale.
- Cancellation, unsupported input rejection and invalidating outdated results verified.
- Arabic and English, light and dark, inspected visually. Mobile at 390 px has no horizontal overflow.
- No image upload / paid API request made during processing.

Test timings are not predictions for the user's device. 1024, 2048 and 3840-pixel output widths were additionally verified using a wide cropped photograph; full-frame 4K performance is not yet benchmarked.

## Dependencies and notices

- UpscalerJS 1.0.0, MIT: https://github.com/thekevinscott/UpscalerJS
- ESRGAN Slim 1.0.0, MIT: https://upscalerjs.com/models/available/upscaling/esrgan-slim/
- TensorFlow.js 4.11.0, Apache 2.0: https://github.com/tensorflow/tfjs

Licenses are in `THIRD_PARTY_LICENSES.txt`. No build tools or dependency installation are needed to serve the app. Bundled JS is vendor code. `app.js` and `index.html` are the application source.

MADE BY HASSAN MOHAMED: https://www.behance.net/vq_74
