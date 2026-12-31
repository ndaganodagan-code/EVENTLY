// Makes the ticket PDF, one page per ticket, without a library. The same ticket always gives the same file.
const qrcode = require("./vendor/qrcode"), logo = require("./logo");
const W = 360, H = 640, PAD = 28;
// Widths of Helvetica and Helvetica Bold for characters 32 to 126, in thousandths of the font size.
const REG = "278 278 355 556 556 889 667 191 333 333 389 584 278 333 278 278 556 556 556 556 556 556 556 556 556 556 278 278 584 584 584 556 1015 667 667 722 722 667 611 778 722 278 500 667 556 833 722 778 667 778 722 667 611 722 667 944 667 667 611 278 278 278 469 556 333 556 556 500 556 556 278 556 556 222 222 500 222 833 556 556 556 556 333 500 278 556 500 722 500 500 500 334 260 334 584".split(" ").map(Number);
const BOLD = "278 333 474 556 556 889 722 238 333 333 389 584 278 333 278 278 556 556 556 556 556 556 556 556 556 556 333 333 584 584 584 611 975 722 722 722 722 667 611 778 722 278 556 722 611 833 722 778 667 778 722 667 611 722 667 944 667 667 611 333 278 333 584 556 333 556 611 556 611 556 333 611 611 278 278 556 278 889 611 611 611 611 389 556 333 611 556 778 556 556 500 389 280 389 584".split(" ").map(Number);
// The built-in PDF fonts only cover Western European letters. Curly punctuation is made plain, accents outside that set are dropped, and the rest shows as "?".
const plain = s => String(s == null ? "" : s).replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, "-").replace(/…/g, "...").replace(/•/g, "·").replace(/\s/g, " ")
  .replace(/[^\x20-\x7e\xa1-\xff]/gu, c => { const d = c.normalize("NFKD").replace(/[^\x20-\x7e]/g, ""); return d || (/\p{Extended_Pictographic}|\p{M}|\p{Cf}/u.test(c) ? "" : "?"); }).replace(/ +/g, " ").trim();
const width = (s, size, bold) => [...s].reduce((n, c) => n + ((bold ? BOLD : REG)[c.charCodeAt(0) - 32] || 600), 0) * size / 1000;
function wrap(s, size, bold, max, lines){
  const out = [""]; let words = plain(s).split(" ");
  words = words.flatMap(w => { const bits = []; while (width(w, size, bold) > max) { let n = w.length; while (width(w.slice(0, n), size, bold) > max) n--; bits.push(w.slice(0, n)); w = w.slice(n); } return [...bits, w]; });
  for (const w of words) { const t = out[out.length - 1] ? out[out.length - 1] + " " + w : w; if (width(t, size, bold) <= max) out[out.length - 1] = t; else out.push(w); }
  if (out.length > lines) { let l = out[lines - 1]; while (width(l + "...", size, bold) > max) l = l.slice(0, -1); out.length = lines; out[lines - 1] = l.trim() + "..."; }
  return out;
}
const lit = s => `(${s.replace(/[\\()]/g, "\\$&")})`, n = x => +x.toFixed(2);

// t: {title, when, venue, type, name, code, number, of, link, test}
function page(t){
  const c = [], text = (s, x, y, size, bold, rgb = ".07 .06 .06") => c.push(`BT /${bold ? "B" : "R"} ${size} Tf ${rgb} rg ${n(x)} ${n(y)} Td ${lit(s)} Tj ET`);
  const mid = (s, y, size, bold, rgb) => text(s, (W - width(s, size, bold))/2, y, size, bold, rgb);
  const lw = 104, lh = lw*logo.height/logo.width;
  c.push(`.067 .063 .063 rg 0 ${H - 62} ${W} 62 re f`, `.976 .451 .086 rg 0 ${H - 65} ${W} 3 re f`, `q ${lw} 0 0 ${n(lh)} ${PAD} ${n(H - 31 - lh/2)} cm /L Do Q`);
  const no = `Ticket ${t.number} of ${t.of}`; text(no, W - PAD - width(no, 11, true), H - 35, 11, true, "1 1 1");
  let y = H - 96;
  for (const l of wrap(t.title, 20, true, W - 2*PAD, 3)) { text(l, PAD, y, 20, true); y -= 24; }
  y -= 2; for (const [s, k] of [[t.when, 2], [t.venue, 2]]) for (const l of wrap(s, 12, false, W - 2*PAD, k)) { text(l, PAD, y, 12, false, ".3 .28 .27"); y -= 16; }
  const top = y - 6, col = (W - 2*PAD - 16)/2;
  c.push(`.88 .85 .82 RG 1 w ${PAD} ${n(top)} m ${W - PAD} ${n(top)} l S`);
  [["TICKET", t.type, PAD], ["NAME", t.name, PAD + col + 16]].forEach(([h, v, x]) => { text(h, x, top - 18, 8, true, ".45 .42 .4"); wrap(v, 13, true, col, 2).forEach((l, i) => text(l, x, top - 34 - i*15, 13, true)); });
  // Black squares on white, with the empty edge that scanners need.
  const q = qrcode(0, "M"); q.addData(t.link); q.make(); const size = q.getModuleCount(), m = 212/size, qx = (W - 212)/2, qy = 92;
  c.push("0 0 0 rg"); for (let r = 0; r < size; r++) for (let k = 0; k < size; k++) if (q.isDark(r, k)) { let e = k; while (e + 1 < size && q.isDark(r, e + 1)) e++; c.push(`${n(qx + k*m)} ${n(qy + (size - 1 - r)*m)} ${n((e - k + 1)*m)} ${n(m + .1)} re f`); k = e; }
  mid(t.code, 60, 19, true);
  mid(t.test ? "TEST TICKET. NOT VALID FOR ENTRY." : "Show this code at the entrance. It works once, so don't share it.", 38, 9.5, t.test, t.test ? ".8 .1 .1" : ".3 .28 .27");
  mid("eventlyug.online", 22, 9, false, ".45 .42 .4");
  return c.join("\n");
}
function ticketPDF(tickets){
  const objs = [], add = (head, body) => objs.push(body === undefined ? Buffer.from(head, "latin1") : Buffer.concat([Buffer.from(`<<${head}/Length ${body.length}>>\nstream\n`, "latin1"), body, Buffer.from("\nendstream")]));
  const first = 6, font = b => `<</Type/Font/Subtype/Type1/BaseFont/${b}/Encoding/WinAnsiEncoding>>`;
  add("<</Type/Catalog/Pages 2 0 R>>"); add(`<</Type/Pages/Count ${tickets.length}/Kids[${tickets.map((_, i) => `${first + i*2} 0 R`).join(" ")}]>>`); add(font("Helvetica")); add(font("Helvetica-Bold"));
  add(`/Type/XObject/Subtype/Image/Width ${logo.width}/Height ${logo.height}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode`, logo.data);
  tickets.forEach((t, i) => { add(`<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${W} ${H}]/Resources<</Font<</R 3 0 R/B 4 0 R>>/XObject<</L 5 0 R>>>>/Contents ${first + i*2 + 1} 0 R>>`); add("", Buffer.from(page(t), "latin1")); });
  const parts = [Buffer.from("%PDF-1.4\n%\xe2\xe3\xcf\xd3\n", "latin1")], at = []; let pos = parts[0].length;
  const put = b => { parts.push(b); pos += b.length; };
  objs.forEach((o, i) => { at.push(pos); put(Buffer.concat([Buffer.from(`${i + 1} 0 obj\n`), o, Buffer.from("\nendobj\n")])); });
  const xref = pos; put(Buffer.from(`xref\n0 ${objs.length + 1}\n0000000000 65535 f \n${at.map(a => String(a).padStart(10, "0") + " 00000 n \n").join("")}trailer\n<</Size ${objs.length + 1}/Root 1 0 R>>\nstartxref\n${xref}\n%%EOF\n`));
  return Buffer.concat(parts);
}
module.exports = {ticketPDF};
