function el(name) {
  const node = {
    nodeType: 1, nodeName: name, tagName: name, attrs: {}, children: [], style: {}, parentNode: null,
    appendChild(c) { c.parentNode = this; this.children.push(c); return c; },
    setAttribute(k, v) { this.attrs[k] = String(v); },
    setAttributeNS(_n, k, v) { this.attrs[k] = String(v); },
    removeAttribute(k) { delete this.attrs[k]; },
    getAttribute(k) { return this.attrs[k]; },
    querySelector() { return null; },
    get childNodes() { return this.children; },
    get lastChild() { return this.children[this.children.length - 1] || null; },
    removeChild(c) { const i = this.children.indexOf(c); if (i >= 0) this.children.splice(i, 1); return c; },
    getContext() { return null; },
  };
  return node;
}
globalThis.document = { createElementNS: (_n, n) => el(n), createElement: (n) => el(n), body: el('body') };
globalThis.window = globalThis;
const Two = (await import('../src/two.js')).default;
function cell(v) { return v === undefined || v === null ? '' : String(v); }
function walk(n, acc) {
  if (!n) return acc;
  if (n.tagName === 'polygon') acc.push(n);
  for (const c of n.children || []) walk(c, acc);
  return acc;
}
function row(name, x, y, w, h, bite) {
  const two = new Two({ width: 300, height: 200 });
  const rect = two.makeRectangle(x, y, w, h);
  if (bite !== undefined) rect.bite = bite;
  rect._update();
  const pre = [cell(rect.biteX1), cell(rect.biteY1), cell(rect.biteX2), cell(rect.biteY2), cell(rect.biteX3), cell(rect.biteY3)];
  two.update();
  const a = rect._renderer.elem.attrs;
  const poly = walk(two.renderer.domElement, [])[0];
  const pa = poly ? poly.attrs : {};
  process.stdout.write([
    name, cell(rect.bite),
    pre[0], pre[1], pre[2], pre[3], pre[4], pre[5],
    cell(pa.points), cell(a.d), cell(a.transform),
  ].join('\t') + '\n');
}
row('bare', 10, 6, 100, 40);
row('bite', 10, 6, 100, 40, 8);
row('deep', 10, 6, 100, 40, 20);
row('zero', 10, 6, 100, 40, 0);
row('chip', 0, 0, 80, 20, 4);
row('slide', 30, 8, 100, 40, 8);
