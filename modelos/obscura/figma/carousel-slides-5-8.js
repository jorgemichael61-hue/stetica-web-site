// Figma use_figma script — Obscura Instagram carousel, slides 5–8.
// File: "Obscura Skin Lab — cinematic stills" (WvjnOZM6Cep655Crft43ZG)
// Page "Instagram — Obscura" (6:2) and component "HUD / Corners" (6:3) were created
// together with slides 1–4. Run this once the Figma MCP allowance allows it.
await Promise.all([
  figma.loadFontAsync({ family: "Instrument Serif", style: "Regular" }),
  figma.loadFontAsync({ family: "Instrument Serif", style: "Italic" }),
  figma.loadFontAsync({ family: "Instrument Sans", style: "Regular" }),
  figma.loadFontAsync({ family: "IBM Plex Mono", style: "Regular" }),
  figma.loadFontAsync({ family: "IBM Plex Mono", style: "Medium" }),
]);
const page = await figma.getNodeByIdAsync("6:2");
if (!page || page.type !== "PAGE") return { pageNotFound: "6:2" };
await figma.setCurrentPageAsync(page);
const comp = await figma.getNodeByIdAsync("6:3");
if (!comp || comp.type !== "COMPONENT") return { componentNotFound: "6:3" };
for (const n of page.children.filter(c => ["Slide 05", "Slide 06", "Slide 07", "Slide 08"].includes(c.name))) n.remove();

const C = (h) => { const n = parseInt(h.slice(1), 16); return { r: ((n >> 16) & 255) / 255, g: ((n >> 8) & 255) / 255, b: (n & 255) / 255 }; };
const VOID = C("#070605"), BONE = C("#EFE6DA"), DIM = C("#A0928A"), EMBER = C("#FF9A4D");
function text(str, family, style, size, color, o = {}) {
  const t = figma.createText(); t.fontName = { family, style }; t.characters = str; t.fontSize = size;
  t.fills = [{ type: "SOLID", color }];
  if (o.ls != null) t.letterSpacing = { unit: "PERCENT", value: o.ls };
  if (o.lh != null) t.lineHeight = { unit: "PERCENT", value: o.lh };
  if (o.upper) t.textCase = "UPPER";
  return t;
}
function slide(i, total, hash, label, titleParts, body, ex = {}) {
  const s = figma.createFrame(); s.name = `Slide ${String(i).padStart(2, "0")}`; s.resize(1080, 1350);
  s.fills = [{ type: "SOLID", color: VOID }]; s.clipsContent = true; s.x = (i - 1) * 1160; s.y = 0;
  s.exportSettings = [{ format: "PNG", constraint: { type: "SCALE", value: 1 } }];
  const img = figma.createRectangle(); img.name = "Photo"; img.resize(1080, 1350);
  img.fills = [{ type: "IMAGE", imageHash: hash, scaleMode: "FILL" }]; s.appendChild(img);
  const shade = figma.createRectangle(); shade.name = "Shade"; shade.resize(1080, 1350);
  shade.fills = [{ type: "GRADIENT_LINEAR", gradientTransform: [[0, 1, 0], [-1, 0, 1]], gradientStops: [
    { position: 0, color: { ...VOID, a: 0.55 } }, { position: 0.32, color: { ...VOID, a: 0.05 } },
    { position: 0.55, color: { ...VOID, a: 0.35 } }, { position: 0.78, color: { ...VOID, a: 0.92 } }, { position: 1, color: { ...VOID, a: 1 } }] }];
  s.appendChild(shade);
  for (const top of [true, false]) { const b = figma.createRectangle(); b.resize(1080, 18); b.y = top ? 0 : 1332; b.fills = [{ type: "SOLID", color: { r: 0, g: 0, b: 0 } }]; s.appendChild(b); }
  s.appendChild(comp.createInstance());
  const brand = text("Orbital Estúdio", "IBM Plex Mono", "Medium", 22, BONE, { ls: 12, upper: true }); brand.x = 80; brand.y = 84; s.appendChild(brand);
  const count = text(`${String(i).padStart(2, "0")} / ${String(total).padStart(2, "0")}`, "IBM Plex Mono", "Regular", 22, EMBER, { ls: 8 }); s.appendChild(count); count.x = 1000 - count.width; count.y = 84;
  if (ex.roman) { const r = text(ex.roman, "Instrument Serif", "Regular", 360, BONE); r.fills = []; r.strokes = [{ type: "SOLID", color: EMBER, opacity: 0.8 }]; r.strokeWeight = 2; s.appendChild(r); r.x = 1000 - r.width; r.y = 170; }
  const block = figma.createAutoLayout("VERTICAL", { name: "Copy", itemSpacing: 28 }); block.fills = []; s.appendChild(block);
  block.appendChild(text(label, "IBM Plex Mono", "Medium", 24, EMBER, { ls: 10, upper: true }));
  const title = text(titleParts.map(p => p[0]).join(""), "Instrument Serif", "Regular", 104, BONE, { lh: 92, ls: -1 });
  title.textAutoResize = "HEIGHT"; title.resize(920, title.height);
  let pos = 0;
  for (const [str, it] of titleParts) { if (it) { title.setRangeFontName(pos, pos + str.length, { family: "Instrument Serif", style: "Italic" }); title.setRangeFills(pos, pos + str.length, [{ type: "SOLID", color: EMBER }]); } pos += str.length; }
  block.appendChild(title);
  if (ex.data) {
    const grid = figma.createAutoLayout("VERTICAL", { name: "Data", itemSpacing: 0 }); grid.fills = []; block.appendChild(grid);
    for (let r = 0; r < 2; r++) {
      const row = figma.createAutoLayout("HORIZONTAL", { name: "Row", itemSpacing: 0 }); row.fills = []; grid.appendChild(row);
      for (let c = 0; c < 2; c++) {
        const [v, k] = ex.data[r * 2 + c];
        const cell = figma.createAutoLayout("VERTICAL", { name: "Cell", itemSpacing: 6, paddingTop: 18, paddingBottom: 18, paddingLeft: c ? 24 : 0, paddingRight: 16 });
        cell.fills = []; cell.strokes = [{ type: "SOLID", color: BONE, opacity: 0.18 }];
        cell.strokeTopWeight = r === 0 ? 1 : 0; cell.strokeLeftWeight = c ? 1 : 0; cell.strokeRightWeight = 0; cell.strokeBottomWeight = 1;
        row.appendChild(cell); cell.resize(460, 100); cell.layoutSizingHorizontal = "FIXED"; cell.layoutSizingVertical = "HUG";
        cell.appendChild(text(v, "Instrument Serif", "Regular", 56, EMBER, { lh: 100 }));
        cell.appendChild(text(k, "IBM Plex Mono", "Regular", 20, DIM, { ls: 8, upper: true }));
      }
    }
  }
  if (body) { const b = text(body, "Instrument Sans", "Regular", 34, BONE, { lh: 140 }); b.opacity = 0.86; b.textAutoResize = "HEIGHT"; b.resize(820, b.height); block.appendChild(b); }
  if (ex.note) { const n = text(ex.note, "IBM Plex Mono", "Regular", 18, DIM, { ls: 4, lh: 150 }); n.textAutoResize = "HEIGHT"; n.resize(880, n.height); block.appendChild(n); }
  block.x = 80; block.y = 1350 - 180 - block.height;
  const track = figma.createRectangle(); track.resize(920, 2); track.x = 80; track.y = 1236; track.fills = [{ type: "SOLID", color: BONE, opacity: 0.25 }]; s.appendChild(track);
  const fill = figma.createRectangle(); fill.resize(Math.round(920 * i / total), 2); fill.x = 80; fill.y = 1236; fill.fills = [{ type: "SOLID", color: EMBER }]; s.appendChild(fill);
  const hint = text(i < total ? "Desliza" : "Envia mensagem", "IBM Plex Mono", "Regular", 20, DIM, { ls: 10, upper: true }); s.appendChild(hint); hint.x = 1000 - hint.width; hint.y = 1258;
  const tc = text(`00:${String((i - 1) * 12).padStart(2, "0")}:00`, "IBM Plex Mono", "Regular", 20, DIM, { ls: 6 }); s.appendChild(tc); tc.x = 80; tc.y = 1258;
  return s;
}
const T = 8;
const H = { lab: "c4ab9c22957fc4c4093f6bfcb19ae28fc5da559c", stones: "f38bc0011df58c7238e86534f01b2b8543a794e7", studio: "41f19db470536ef36131081e88c94b8ba1f1a897", door: "6201c9fccaf2681bf2297c3397839ec18dea02af" };
const s5 = slide(5, T, H.lab, "// 04. Números reais", [["Dados técnicos, ", false], ["como num instrumento.", true]], null,
  { data: [["633 nm", "Luz LED vermelha"], ["pH 2,8–3,5", "Peeling"], ["15 min", "Consulta"], ["SPF 30", "Proteção mínima"]] });
const s6 = slide(6, T, H.stones, "// 05. Tratamentos", [["Um tratamento ", false], ["de cada vez.", true]], "Reel em ecrã inteiro: nome gigante, preço, duração e lista clicável.", { roman: "VII" });
const s7 = slide(7, T, H.studio, "// 06. Marcação", [["Marcar em ", false], ["menos de um minuto.", true]], "Formulário com validação e confirmação na própria página. Pensado primeiro para o telemóvel.");
const s8 = slide(8, T, H.door, "// 07. O teu negócio", [["Queres um site ", false], ["assim?", true]], "Envia-nos mensagem e mostramos-te como ficaria com a tua marca.",
  { note: "Obscura Skin Lab é uma marca fictícia, criada como demonstração. Imagens geradas com IA." });
await s1Screenshot();
async function s1Screenshot() { return null; }
return { createdNodeIds: [s5.id, s6.id, s7.id, s8.id] };
