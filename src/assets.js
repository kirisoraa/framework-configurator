// Every file the page needs goes through here. In the normal build it is fetched. In the single-file package it sits in the page as base64 text and is decoded on first use.
// While the page is still being read, an element can exist with only part of its text. It is complete once something follows it.
const holder = async path => {
  const find = () => document.getElementById(`asset:${path}`); let e = find();
  if (!e?.nextSibling && document.documentElement.hasAttribute('data-standalone') && document.readyState === 'loading') { await new Promise(r => document.addEventListener('DOMContentLoaded', r, { once: true })); e = find(); }
  return e;
};
const decode = text => { const s = atob(text.trim()), b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); return b.buffer; };
/** A file as an ArrayBuffer. The path is relative to the page. */
export async function bytes(path) {
  const e = await holder(path); if (e) return decode(e.textContent);
  const r = await fetch(new URL(path, document.baseURI).href); if (!r.ok) throw new Error(`${path}: ${r.status}`); return r.arrayBuffer();
}
/** Source for an inlined classic worker, or null in the normal build. */
export async function workerSource() { const e = await holder('bvh-worker'); return e ? new Blob([decode(e.textContent)], { type: 'text/javascript' }) : null; }
