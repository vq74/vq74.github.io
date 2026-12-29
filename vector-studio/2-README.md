# Vector Studio

Browser-local raster to vector workspace. Static site, no build step, image API, processing CDN or server. Deploy the contents of this folder as-is. Serve over HTTP(S), not file://, so the local tracing worker can load.

Final name: Vector Studio.

## Modes
- Single line / Centerline: alpha-aware binary threshold with dark-border inversion, small-component removal, Zhang-Suen thinning and edge-once graph traversal. Produces unfilled single strokes, not outlines. SVG uses open paths and DXF uses open LWPOLYLINE entities (flag 0), including two-point segments. Junctions split paths and loops may return to their starting point. Best for clean line drawings; colored/shaded artwork can produce unwanted branches or missing details. Minimum area filters original ink components, not branch length. No artistic line reconstruction or path ordering.
- Stickers/logos: limited palette, median noise cleanup, fitted quadratic paths.
- Manufacturing: 1000px working-edge cap, light blur and median filter, quantization, connected-component cleanup by pixel area and thinness, then fitted paths flattened and simplified into closed polygons. Each color has an SVG group and DXF layer.
- Illustration: up to 32 colors and a 1200px working-edge cap, with smaller retained shapes.
- Black/white: adjustable threshold, dark-border inversion and closed filled contours. A manual-tracing reference, NOT a centerline or skeleton extractor.

Minimum area is in working-image pixel², not mm². Processing resolution and elapsed time appear after drawing. SVG can scale without a pixel limit; its initial canvas width is configurable. PNG export allows 16–12000px width, capped at 32 megapixels for browser memory. PDF and DXF use 1–2000mm width with aspect ratio preserved.

SVG contains actual path geometry, not embedded bitmaps. PDF retains vector geometry. DXF is AC1015 with millimeter units and closed LWPOLYLINE entities (open in Centerline mode). Curves are sampled, not native splines. DXF layers are named COLOR_n_hex. SVG color groups are marked as Inkscape layers. Color chips hide a layer from all exports, not just the preview.

Background removal is a border-connected flat-color flood fill with tolerance, not subject segmentation. It preserves enclosed regions even when they match the background color.

## Manufacturing cautions
Review dimensions, layers, holes, small features, intersections and machine import before cutting. Cleanup may delete intended small features. No kerf compensation, minimum material bridge width, toolpath ordering, centerline extraction, or automatic machine safety certification. Different color contours may share boundaries. Do not run every layer at once without reviewing duplicate cuts. Raster tracing does not magically repair poor source geometry.

## Privacy
Image decoding, quantization, tracing and exports run on the user's device. All executable libraries are bundled beside the app. Google Fonts is used only for the interface typography. No images, original filenames or vector results are sent to a server. The interface theme/language/accent are stored in localStorage; images and results are not persisted.

## Dependencies
- ImageTracer.js 1.2.6: Unlicense, https://github.com/jankovicsandras/imagetracerjs
- jsPDF 4.2.1: MIT, https://github.com/parallax/jsPDF
- svg2pdf.js 2.9.0: MIT, https://github.com/yWorks/svg2pdf.js
See THIRD_PARTY_LICENSES.txt for bundled license notices.

## Validation
Desktop and 390px mobile, Arabic RTL/English, dark/light. Four modes tested on a generated logo, the supplied Stitch JPEG, a generated multi-shape landscape illustration, and a generated line sketch. SVG/PDF/DXF/PNG exports tested for each mode. DXF imports audited using ezdxf: zero audit errors; all polylines closed and millimeter units. PDF rendered for pixel inspection. This is software validation, not a test cut on a physical machine.
