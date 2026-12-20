/* What colour is really on screen at a point? Used to keep the cursor visible.
 *
 * Looking up one background colour is not enough: panels here are often see-through
 * (white at 5% over a dark page still looks dark), and photos and videos have no
 * background colour at all. So this walks everything under the point from the top
 * down and mixes the layers the way the browser does, until nothing shows through. */

type RGBA = [number, number, number, number]; // 0-255, alpha 0-1

/* A tiny canvas. Pictures are averaged over all of it, so that a thin dark line under
 * the cursor does not count as a dark surface. */
const N = 6;
let ctx: CanvasRenderingContext2D | null = null;
function scratch(): CanvasRenderingContext2D | null {
  if (!ctx) {
    const c = document.createElement("canvas");
    c.width = c.height = N;
    ctx = c.getContext("2d", { willReadFrequently: true });
  }
  return ctx;
}

function read(g: CanvasRenderingContext2D): RGBA {
  const d = g.getImageData(0, 0, N, N).data;
  const sum = [0, 0, 0, 0];
  for (let i = 0; i < d.length; i += 4) {
    for (let k = 0; k < 3; k++) sum[k] += d[i + k] * d[i + 3];
    sum[3] += d[i + 3];
  }
  const a = sum[3] || 1;
  return [sum[0] / a, sum[1] / a, sum[2] / a, sum[3] / (N * N * 255)];
}

/* The browser may report rgb(), oklab(), color() and more. The canvas understands all. */
const known = new Map<string, RGBA>();
function parse(color: string): RGBA {
  const hit = known.get(color);
  if (hit) return hit;
  const g = scratch();
  if (!g) return [0, 0, 0, 0];
  g.clearRect(0, 0, N, N);
  g.fillStyle = "transparent";
  g.fillStyle = color;
  g.fillRect(0, 0, N, N);
  const out = read(g);
  if (known.size > 500) known.clear();
  known.set(color, out);
  return out;
}

/* The average of a gradient's colours. Small repeating ones are patterns, not a surface. */
function gradient(css: CSSStyleDeclaration): RGBA | null {
  if (!css.backgroundImage.includes("gradient") || css.backgroundSize !== "auto") return null;
  const stops = css.backgroundImage.match(/(?:rgba?|oklab|oklch|lab|lch|hsla?|color)\([^()]*\)/g);
  if (!stops) return null;
  const sum: RGBA = [0, 0, 0, 0];
  for (const s of stops) {
    const c = parse(s);
    for (let i = 0; i < 3; i++) sum[i] += c[i] * c[3];
    sum[3] += c[3];
  }
  if (!sum[3]) return null;
  return [sum[0] / sum[3], sum[1] / sum[3], sum[2] / sum[3], sum[3] / stops.length];
}

/* What a photo, video or canvas shows at a point. */
function media(el: Element, x: number, y: number, css: CSSStyleDeclaration): RGBA | null {
  if (el instanceof HTMLImageElement) return el.complete ? sample(el, el.naturalWidth, el.naturalHeight, el, x, y, css) : null;
  if (el instanceof HTMLCanvasElement) return sample(el, el.width, el.height, el, x, y, css);
  if (el instanceof HTMLVideoElement && el.readyState >= 2) return sample(el, el.videoWidth, el.videoHeight, el, x, y, css);
  return null;
}

function sample(src: CanvasImageSource, w: number, h: number, el: Element, x: number, y: number, css: CSSStyleDeclaration): RGBA | null {
  if (!w || !h) return null;
  const g = scratch();
  if (!g) return null;
  const r = el.getBoundingClientRect();
  let sx = r.width / w, sy = r.height / h;
  if (css.objectFit === "cover") sx = sy = Math.max(sx, sy);
  else if (css.objectFit === "contain") sx = sy = Math.min(sx, sy);
  const [px, py] = css.objectPosition.split(" ").map((v) => (v.endsWith("%") ? parseFloat(v) / 100 : 0.5));
  const u = (x - r.left - (r.width - w * sx) * px) / sx;
  const v = (y - r.top - (r.height - h * sy) * (py ?? 0.5)) / sy;
  if (u < 0 || v < 0 || u >= w || v >= h) return null;
  try {
    /* Shrunk so the canvas covers a patch about as big as the cursor. The whole picture
     * is drawn and shifted, not cropped: for responsive pictures the browser crops in
     * different units than the size it reports, which misses the spot. */
    const k = (sx * N) / 14;
    g.imageSmoothingQuality = "medium";
    g.clearRect(0, 0, N, N);
    g.drawImage(src, N / 2 - u * k, N / 2 - v * k, w * k, h * k);
    return read(g);
  } catch {
    return null; // a picture from another site cannot be read
  }
}

function luminance([r, g, b]: RGBA) {
  const f = (c: number) => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

export function isDarkAt(x: number, y: number): boolean {
  const styles = new Map<Element, CSSStyleDeclaration>();
  const styleOf = (el: Element) => {
    let s = styles.get(el);
    if (!s) styles.set(el, (s = getComputedStyle(el)));
    return s;
  };
  const faded = new Map<Element, number>();
  const opacityOf = (el: Element): number => {
    const hit = faded.get(el);
    if (hit !== undefined) return hit;
    const o = +styleOf(el).opacity * (el.parentElement ? opacityOf(el.parentElement) : 1);
    faded.set(el, o);
    return o;
  };

  const mix: RGBA = [0, 0, 0, 0];
  const under = (c: RGBA | null, opacity: number) => {
    if (!c) return;
    const a = c[3] * opacity * (1 - mix[3]);
    for (let i = 0; i < 3; i++) mix[i] += c[i] * a;
    mix[3] += a;
  };

  for (const el of document.elementsFromPoint(x, y)) {
    const css = styleOf(el);
    const opacity = opacityOf(el);
    if (!opacity || css.visibility === "hidden") continue;
    if (el instanceof SVGGeometryElement) {
      if (css.fill !== "none" && !css.fill.startsWith("url") && el.isPointInFill(local(el, x, y))) {
        const c = parse(css.fill);
        under([c[0], c[1], c[2], c[3] * +css.fillOpacity], opacity);
      }
    } else {
      under(media(el, x, y, css), opacity);
      under(gradient(css), opacity);
      under(parse(css.backgroundColor), opacity);
    }
    if (mix[3] > 0.98) break;
  }
  under([241, 240, 236, 1], 1); // the page itself
  /* At this brightness black and white stand out equally well. */
  return luminance(mix) < 0.179;
}

function local(el: SVGGeometryElement, x: number, y: number): DOMPoint {
  const m = el.getScreenCTM();
  return m ? new DOMPoint(x, y).matrixTransform(m.inverse()) : new DOMPoint(x, y);
}
