/* Builds a printable PDF of specs, with no libraries, so printing works from the
 * iPhone home-screen app (where window.print() does nothing). Uses the standard
 * PDF fonts (Helvetica / Times), so nothing has to be embedded. */
(function () {
  const W = 612, H = 792, M = 42;            // US Letter, points
  const GOLD = "0.63 0.55 0.41", GREY = "0.35 0.35 0.35", INK = "0.07 0.07 0.07", RED = "0.55 0.23 0.12";

  // Helvetica / Helvetica-Bold advance widths for ASCII 32..126 (from the AFM files)
  const HV = [278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584];
  const HB = [278,333,474,556,556,889,722,238,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,333,333,584,584,584,611,975,722,722,722,722,667,611,778,722,278,556,722,611,833,722,778,667,778,722,667,611,722,667,944,667,667,611,333,278,333,584,556,333,556,611,556,611,556,333,611,611,278,278,556,278,889,611,611,611,611,389,556,333,611,556,778,556,556,500,389,280,389,584];
  const FRAC = { "¼": 834, "½": 834, "¾": 834 };
  function width(s, bold, size) {
    const t = bold ? HB : HV; let w = 0;
    for (const ch of s) {
      if (FRAC[ch]) { w += FRAC[ch]; continue; }
      const base = ch.normalize("NFD")[0], c = base.charCodeAt(0);
      w += c >= 32 && c <= 126 ? t[c - 32] : 556;
    }
    return w * size / 1000;
  }
  function wrap(s, bold, size, max) {
    const out = []; let line = "";
    for (const word of String(s).split(/\s+/)) {
      const test = line ? line + " " + word : word;
      if (width(test, bold, size) <= max || !line) line = test; else { out.push(line); line = word; }
    }
    if (line) out.push(line);
    return out.length ? out : [""];
  }

  // JS string -> PDF string literal in WinAnsiEncoding
  const WIN = { "€": 128, "‚": 130, "ƒ": 131, "„": 132, "…": 133, "†": 134, "‡": 135, "ˆ": 136, "‰": 137, "Š": 138, "‹": 139, "Œ": 140, "Ž": 142,
    "‘": 145, "’": 146, "“": 147, "”": 148, "•": 149, "–": 150, "—": 151, "˜": 152, "™": 153, "š": 154, "›": 155, "œ": 156, "ž": 158, "Ÿ": 159 };
  function pstr(s) {
    let o = "(";
    for (const ch of s) {
      let c = WIN[ch] || ch.charCodeAt(0);
      if (c > 255) { const b = ch.normalize("NFD")[0].charCodeAt(0); c = b < 256 ? b : 63; }
      const k = String.fromCharCode(c);
      o += k === "(" || k === ")" || k === "\\" ? "\\" + k : k;
    }
    return o + ")";
  }

  function amtText(a, u) {
    if (!/^\d*\.?\d+$/.test(a)) return a;
    const n = parseFloat(a), whole = Math.floor(n), frac = +(n - whole).toFixed(2);
    const f = { 0.25: "¼", 0.5: "½", 0.75: "¾" }[frac] || (frac ? String(frac).replace(/^0/, "") : "");
    return ((whole || "") + f || "0") + (u === "ea" ? "" : " oz");
  }

  window.specPDF = function (list, title, sectName) {
    const pages = []; let ops = [];
    let y = H - M;
    const text = (x, yy, s, font, size, color = INK) => ops.push(`BT ${color} rg /${font} ${size} Tf ${x.toFixed(1)} ${yy.toFixed(1)} Td ${pstr(s)} Tj ET`);
    const rule = (yy, color = "0.8 0.8 0.8", w = 0.5) => ops.push(`${color} RG ${w} w ${M} ${yy.toFixed(1)} m ${W - M} ${yy.toFixed(1)} l S`);
    const newPage = () => { if (ops.length) pages.push(ops.join("\n")); ops = []; y = H - M; };

    // header (first page)
    text(M, y - 16, "CENTRAL  COCKTAIL BIBLE", "F3", 18);
    text(M, y - 32, `${title.toUpperCase()}  ·  ${list.length} SPEC${list.length === 1 ? "" : "S"}`, "F1", 8, GREY);
    y -= 42; rule(y, GOLD, 1.2); y -= 8;

    const colL = M, colR = M + 230, wL = 215, wR = W - M - colR;
    for (const d of list) {
      // lay the block out first so we know its height
      const ing = d.i.map(([a, it, u]) => ({ a: amtText(a, u), lines: wrap(it, false, 9.5, wL - 52) }));
      const steps = d.p.map((s, k) => ({ k: k + 1, lines: wrap(s, false, 9.5, wR - 14) }));
      const gar = wrap("Garnish: " + d.gar, false, 9.5, wR);
      const meta = [d.g, d.m].filter(Boolean).join("  ·  ");
      const hL = ing.reduce((h, r) => h + r.lines.length * 12 + 3, 0);
      const hR = steps.reduce((h, r) => h + r.lines.length * 12 + 2, 0) + 4 + gar.length * 12;
      const block = 22 + 14 + Math.max(hL, hR) + 14;
      if (y - block < M) newPage();

      y -= 20;
      text(M, y, d.n, "F3", 15);
      const sec = sectName(d).toUpperCase();
      text(W - M - width(sec, false, 7.5) * 1.15, y + 2, sec, "F1", 7.5, GOLD);
      y -= 13;
      text(M, y, meta, "F1", 8.5, GREY);
      if (d.alg && d.alg.length) text(M + width(meta, false, 8.5) + 10, y, "Contains " + d.alg.join(", "), "F2", 8.5, RED);
      y -= 16;

      let yl = y;
      for (const r of ing) {
        text(colL, yl, r.a, "F2", 9.5);
        r.lines.forEach((ln, k) => text(colL + 52, yl - k * 12, ln, "F1", 9.5));
        yl -= r.lines.length * 12 + 3;
      }
      let yr = y;
      for (const s of steps) {
        text(colR, yr, s.k + ".", "F1", 9.5, GREY);
        s.lines.forEach((ln, k) => text(colR + 14, yr - k * 12, ln, "F1", 9.5));
        yr -= s.lines.length * 12 + 2;
      }
      yr -= 4;
      gar.forEach((ln, k) => {
        if (k === 0) { text(colR, yr, "Garnish:", "F4", 9.5, GREY); text(colR + width("Garnish: ", false, 9.5), yr, ln.replace(/^Garnish: /, ""), "F1", 9.5); }
        else text(colR, yr, ln, "F1", 9.5);
        yr -= 12;
      });
      y = Math.min(yl, yr) - 4;
      rule(y);
    }
    newPage();

    // assemble the file
    const objs = [];
    const add = s => (objs.push(s), objs.length);
    const catalog = add(""), pagesObj = add("");
    const fonts = [["F1", "Helvetica"], ["F2", "Helvetica-Bold"], ["F3", "Times-Bold"], ["F4", "Helvetica-Oblique"]]
      .map(([k, f]) => [k, add(`<< /Type /Font /Subtype /Type1 /BaseFont /${f} /Encoding /WinAnsiEncoding >>`)]);
    const res = `<< /Font << ${fonts.map(([k, n]) => `/${k} ${n} 0 R`).join(" ")} >> >>`;
    const kids = pages.map((content, i) => {
      const foot = `BT ${GREY} rg /F1 7.5 Tf ${W / 2 - 12} 24 Td ${pstr(`${i + 1} / ${pages.length}`)} Tj ET`;
      const body = content + "\n" + foot;
      const c = add(`<< /Length ${body.length} >>\nstream\n${body}\nendstream`);
      return add(`<< /Type /Page /Parent ${pagesObj} 0 R /MediaBox [0 0 ${W} ${H}] /Resources ${res} /Contents ${c} 0 R >>`);
    });
    objs[catalog - 1] = `<< /Type /Catalog /Pages ${pagesObj} 0 R >>`;
    objs[pagesObj - 1] = `<< /Type /Pages /Kids [${kids.map(k => k + " 0 R").join(" ")}] /Count ${kids.length} >>`;

    let out = "%PDF-1.4\n%\xE2\xE3\xCF\xD3\n"; const offs = [];
    objs.forEach((o, i) => { offs.push(out.length); out += `${i + 1} 0 obj\n${o}\nendobj\n`; });
    const xref = out.length;
    out += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n` + offs.map(o => String(o).padStart(10, "0") + " 00000 n \n").join("");
    out += `trailer\n<< /Size ${objs.length + 1} /Root ${catalog} 0 R >>\nstartxref\n${xref}\n%%EOF`;
    const bytes = new Uint8Array(out.length);
    for (let i = 0; i < out.length; i++) bytes[i] = out.charCodeAt(i) & 255;
    return new Blob([bytes], { type: "application/pdf" });
  };
})();
