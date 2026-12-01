# Brochure photos with ChatGPT · 用 ChatGPT 產生型錄照片

Generate each image in ChatGPT, then upload it to `tools/brochure-images/incoming/` on GitHub. **The file name must start with the id** (e.g. `injection-cover.png`). Everything else is automatic: cropping, WebP, attaching to every brochure of that family, and publishing the site.

在 ChatGPT 產生每一張圖，下載後上傳到 GitHub 的 `tools/brochure-images/incoming/` 資料夾。**檔名必須以代號開頭**（例如 `injection-cover.png`）。其餘全部自動：裁切、轉 WebP、套用到該產品系列的所有型錄，並重新發佈網站。

**Tip / 提示：** paste one prompt per message; if ChatGPT adds any text, letters or logo to an image, ask it to regenerate without text. 每則訊息貼一段提示；若圖中出現文字、字母或標誌，請要求 ChatGPT 重新產生且不含文字。

## Standard since 2026-11-30: real jobsite close-ups · 標準：真實工地施工近景

**Benchmark first / 先查標竿：** before any brochure photo is written or generated, look up how the segment's leading manufacturers document the real application — their method statements, application guides and jobsite photos (injection: Sika, Master Builders Solutions, GCP/De Neef, WEBAC, KÖSTER, DESOI; primers and coatings: the membrane makers' own system guides). The prompt then describes the scene from those sources: substrate, tools, parts, sequence and the visible result at real scale, and the sources are recorded in the item's `references` in `prompts.json`. No cutaways, glowing effects or imagined objects. 每次撰寫提示或產圖前，先查該領域領導廠商的施工說明書、施工指南與工地照片，依其描述真實的基材、工具、零件、施工順序與實際可見結果，並把來源記在 `prompts.json` 各項目的 `references`。不可使用剖面、發光效果或想像物件。

**Look / 畫面語彙：** the premium consumer-tech design vocabulary (Apple, Nothing) applies only to composition and light — one clear subject, a clean uncluttered frame, raking work light with a warm-gold rim (#ECB000), deep controlled shadows, a restrained palette. The scene itself is always real. 高階科技產品的設計語彙只用於構圖與光線，畫面內容一律是真實工地。

**Depiction rule / 施工方式必須正確：** show each product exactly as it is applied, checked against its category in `app/products.js`. Injection resins (e.g. UT-230, a non-expanding 2-component PU injection resin) go through mechanical packers drilled at 45° on alternating sides of the crack, set back by half the wall thickness; resin shows only where it reaches the crack line or the next packer, never painted, poured, dripped or as foam. Primers and coatings (e.g. DT-004) are a surface film applied by roller or spray. 灌注樹脂（如 UT-230 非發泡雙液型 PU 灌注樹脂）經由以 45° 交錯鑽設於裂縫兩側、退縮約半個牆厚的機械式止水針頭注入；樹脂只會在抵達裂縫線或下一支針頭時出現，不可呈現塗佈、澆淋、滴落或發泡。底漆與塗料（如 DT-004）則以滾筒或噴塗形成表面塗膜。

Photos are made a few at a time in the Codex / ChatGPT app on the owner's account and imported with `python3 tools/import-brochure-images.py --source codex` (crops to the slot, enlarges small crops with Real-ESRGAN, saves WebP). A photo the user drops on a brochure slot always wins. 在業主帳號的 Codex / ChatGPT 應用程式中分批少量產生，再以 `--source codex` 匯入；使用者自行放入的照片永遠優先。

Prompt shape / 提示結構（完整提示見 `prompts.json` 的 `styles.jobsite` 與各項目）：

```text
Use your image generation tool to create ONE photorealistic image. Reply with nothing but the image. IMAGE: <portrait 2:3 (1024x1536) | landscape 3:2 (1536x1024), cropped to a 2:1 / 3:1 strip through the middle>, for <page> of an A4 product brochure for <product, from app/products.js>. REFERENCE: show the real jobsite exactly as the leading manufacturers' method statements document it (<benchmarks>); no cutaways, glowing effects or imagined objects. SUBJECT: <substrate, parts, tools, step and visible result, from the references>. <Cover only: LAYOUT RULE: the bottom 35% must fall into deep, almost black shadow; keep the subject in the upper two-thirds.> LOOK: precise and calm like premium consumer-tech product photography: one clear subject, clean uncluttered frame, raking work light with a crisp warm-gold rim accent (#ECB000), deep controlled shadows, restrained palette with amber/gold as the only accent; full-frame camera, short-telephoto macro lens, shallow depth of field, real textures. STRICTLY: no text, letters, numbers, labels, logos or brand marks anywhere (none on tools or parts either), no people, no hands, no faces, no watermark.
```

Page 4 / 第 4 頁：one image for every brochure, the offices on an exact dot-matrix map rendered by `tools/brochure-images/company-map.py` (not generated). 第 4 頁為所有型錄共用的一張圖：以實際地理資料繪製的據點點陣地圖，非 AI 產生。

Product sets / 產品照片：`ut230-cover`, `ut230-p2`, `ut230-p3` (UT-230); `dt004-cover`, `dt004-p2`, `dt004-p3` (DT-004). Shared sets / 共用照片組：`waterproof-*` is shown only by UT-100, UT-100F, UT-501, UT-501G, UT-501U, UT-1006, UT-1006I; `flooring-*` only by EP-3041, EP-3046 (`applies_to` in `prompts.json`). **A shared set may be shown only by products that are themselves applied the way the photos show** — a primer, clear sealer, additive, sealant or lining in the same family needs its own set and keeps the blank slot until then. 共用照片組只套用在施工方式與照片相符的產品（`applies_to`）；同系列的底漆、透明滲透劑、添加劑、填縫材、內襯等須另拍專屬照片，在那之前維持空白版位。 The other family prompts below are the earlier documentary style; each family is rewritten to this standard, benchmark first, before it is next generated. 以下各系列提示為舊版紀實風格，下次產生前會先查標竿並改寫為本標準。

## 1. `injection-cover` — 灌注止漏 · 封面（整頁）

Save as / 存檔名稱：`injection-cover.png`

```text
Create a photograph. Portrait 2:3 (1024×1536). Inside an underground concrete tunnel. A single hairline crack runs diagonally across a damp concrete wall and a thin line of water seeps from it, catching a warm golden rim light from one side. Deep brown shadows, the lower third of the frame dark and calm for text, shallow depth of field. No people. Photorealistic professional architectural and industrial photography, shot on a full-frame camera. Cinematic, low-key, single directional light source. Warm colour grade: gold specular highlights and deep warm-brown shadows. Real materials (concrete, tile, steel, water). Plenty of negative space, one subject leads. Avoid saturated blue or purple tints, avoid bright flat stock-photo lighting, no illustration, no 3D-render look, no filters or texture overlays. Absolutely no text, letters, numbers, signage, logos, brand names or watermarks anywhere in the image. Any person shown wears a hard hat, safety glasses and gloves, is seen from the side or behind, and has no recognisable face.
```

## 2. `injection-p2` — 灌注止漏 · 第 2 頁產品情境（半頁）

Save as / 存檔名稱：`injection-p2.png`

```text
Create a photograph. Landscape 3:2 (1536×1024). Close-up of a row of steel injection packers set into a cracked concrete basement wall, amber polyurethane resin expanding out of the crack and sealing it, wet concrete glistening under a warm directional work light, macro detail, deep brown shadows. Photorealistic professional architectural and industrial photography, shot on a full-frame camera. Cinematic, low-key, single directional light source. Warm colour grade: gold specular highlights and deep warm-brown shadows. Real materials (concrete, tile, steel, water). Plenty of negative space, one subject leads. Avoid saturated blue or purple tints, avoid bright flat stock-photo lighting, no illustration, no 3D-render look, no filters or texture overlays. Absolutely no text, letters, numbers, signage, logos, brand names or watermarks anywhere in the image. Any person shown wears a hard hat, safety glasses and gloves, is seen from the side or behind, and has no recognisable face.
```

## 3. `injection-p3` — 灌注止漏 · 第 3 頁施工應用（寬幅）

Save as / 存檔名稱：`injection-p3.png`

```text
Create a photograph. Landscape 3:2 (1536×1024). Wide documentary view of a construction technician in a hard hat, safety glasses and nitrile gloves injecting resin into a crack in a concrete tunnel lining with a hand-held injection pump, seen from the side at a distance, small in the frame, warm single-source work light, long shadows. Photorealistic professional architectural and industrial photography, shot on a full-frame camera. Cinematic, low-key, single directional light source. Warm colour grade: gold specular highlights and deep warm-brown shadows. Real materials (concrete, tile, steel, water). Plenty of negative space, one subject leads. Avoid saturated blue or purple tints, avoid bright flat stock-photo lighting, no illustration, no 3D-render look, no filters or texture overlays. Absolutely no text, letters, numbers, signage, logos, brand names or watermarks anywhere in the image. Any person shown wears a hard hat, safety glasses and gloves, is seen from the side or behind, and has no recognisable face.
```

## 4. `waterproof-cover` — 防水 · 封面（整頁）

Save as / 存檔名稱：`waterproof-cover.png`

```text
Use your image generation tool to create ONE photorealistic image. Reply with nothing but the image. Portrait 2:3. Cover of the brochure of a liquid-applied roof waterproofing coating. It is a liquid-applied waterproofing coating: it is rolled or brushed on in coats and cures to one seamless, elastic membrane; edges, corners and drains are reinforced with a polyester fleece embedded in the wet coat. No puddles, no drips, no runs. LAYOUT RULE: title text will be overlaid on the bottom third, so the bottom 35% of the frame must fall into deep, almost black shadow with no detail; keep the subject in the upper two-thirds. SUBJECT: close-up of a roof drain outlet at the foot of a concrete upstand on a flat concrete roof: the smooth mid-grey membrane runs seamlessly over the slab, up the upstand and down into the drain; a collar of polyester reinforcement fleece, fully saturated and embedded in the coat, shows its fine fibre texture under the membrane around the outlet; the membrane surface has a soft satin sheen. Real jobsite close-up photograph, exactly as the leading manufacturers' method statements and application guides document this work: true-to-life substrate, tools, parts and application details at real scale, nothing imagined or stylised. Composed with the restraint of premium consumer-tech product photography: one clear subject, clean uncluttered frame, generous negative space, raking directional work light with a crisp warm-gold rim accent (#ECB000), deep controlled shadows, restrained palette (concrete grey, graphite, black, brushed steel) with gold/amber as the only accent. Photorealistic, full-frame camera, short-telephoto or macro lens, shallow depth of field, real textures. Absolutely no text, letters, numbers, labels, logos, brand marks or watermarks anywhere, also none on tools, packers or pumps; no people, faces or hands.
```

## 5. `waterproof-p2` — 防水 · 第 2 頁產品情境（半頁）

Save as / 存檔名稱：`waterproof-p2.png`

```text
Use your image generation tool to create ONE photorealistic image. Reply with nothing but the image. Landscape 3:2, cropped to 2:1 through the middle. It is a liquid-applied waterproofing coating: it is rolled or brushed on in coats and cures to one seamless, elastic membrane; edges, corners and drains are reinforced with a polyester fleece embedded in the wet coat. No puddles, no drips, no runs. SUBJECT: detail work at the internal corner between a concrete roof slab and its upstand: a strip of polyester reinforcement fleece laid along the corner and fully saturated with the wet grey coating, its fibre texture just visible; the field to the left already coated, primed concrete to the right; a brush with a plain wooden handle rests on the rim of an unlabelled pail. Real jobsite close-up photograph, exactly as the leading manufacturers' method statements and application guides document this work: true-to-life substrate, tools, parts and application details at real scale, nothing imagined or stylised. Composed with the restraint of premium consumer-tech product photography: one clear subject, clean uncluttered frame, generous negative space, raking directional work light with a crisp warm-gold rim accent (#ECB000), deep controlled shadows, restrained palette (concrete grey, graphite, black, brushed steel) with gold/amber as the only accent. Photorealistic, full-frame camera, short-telephoto or macro lens, shallow depth of field, real textures. Absolutely no text, letters, numbers, labels, logos, brand marks or watermarks anywhere, also none on tools, packers or pumps; no people, faces or hands.
```

## 6. `waterproof-p3` — 防水 · 第 3 頁施工應用（寬幅）

Save as / 存檔名稱：`waterproof-p3.png`

```text
Use your image generation tool to create ONE photorealistic image. Reply with nothing but the image. Landscape 3:2, cropped to a wide strip through the middle (top and bottom fifths empty). It is a liquid-applied waterproofing coating: it is rolled or brushed on in coats and cures to one seamless, elastic membrane; edges, corners and drains are reinforced with a polyester fleece embedded in the wet coat. No puddles, no drips, no runs. SUBJECT: low wide view across a flat concrete roof during the second coat: the cured first coat in mid-grey, the fresh second coat in a lighter grey advancing across it with a clean wet edge, upstands and a drain already coated; a medium-nap roller on an extension pole rests at the wet edge. Clean roof, no clutter. Real jobsite close-up photograph, exactly as the leading manufacturers' method statements and application guides document this work: true-to-life substrate, tools, parts and application details at real scale, nothing imagined or stylised. Composed with the restraint of premium consumer-tech product photography: one clear subject, clean uncluttered frame, generous negative space, raking directional work light with a crisp warm-gold rim accent (#ECB000), deep controlled shadows, restrained palette (concrete grey, graphite, black, brushed steel) with gold/amber as the only accent. Photorealistic, full-frame camera, short-telephoto or macro lens, shallow depth of field, real textures. Absolutely no text, letters, numbers, labels, logos, brand marks or watermarks anywhere, also none on tools, packers or pumps; no people, faces or hands.
```

## 7. `flooring-cover` — 地坪 · 封面（整頁）

Save as / 存檔名稱：`flooring-cover.png`

```text
Use your image generation tool to create ONE photorealistic image. Reply with nothing but the image. Portrait 2:3. Cover of the brochure of an epoxy floor system. It is a seamless epoxy floor system on concrete: the slab is ground to an open profile and primed, then the epoxy is poured and spread with a notched trowel and spike-rolled to release air, or rolled on as a thin coat; the cured floor is seamless and glossy. No puddles on the primer, no drips, no runs. LAYOUT RULE: title text will be overlaid on the bottom third, so the bottom 35% of the frame must fall into deep, almost black shadow with no detail; keep the subject in the upper two-thirds. SUBJECT: low-angle close-up inside a clean industrial hall: a spiked roller on an extension pole rests on freshly poured, self-levelling light-grey epoxy, its spike tracks still visible in the wet gloss and fading as the surface levels; the glossy floor reflects the hall's work lights; beyond the wet edge, the primed concrete is slightly darker. Real jobsite close-up photograph, exactly as the leading manufacturers' method statements and application guides document this work: true-to-life substrate, tools, parts and application details at real scale, nothing imagined or stylised. Composed with the restraint of premium consumer-tech product photography: one clear subject, clean uncluttered frame, generous negative space, raking directional work light with a crisp warm-gold rim accent (#ECB000), deep controlled shadows, restrained palette (concrete grey, graphite, black, brushed steel) with gold/amber as the only accent. Photorealistic, full-frame camera, short-telephoto or macro lens, shallow depth of field, real textures. Absolutely no text, letters, numbers, labels, logos, brand marks or watermarks anywhere, also none on tools, packers or pumps; no people, faces or hands.
```

## 8. `flooring-p2` — 地坪 · 第 2 頁產品情境（半頁）

Save as / 存檔名稱：`flooring-p2.png`

```text
Use your image generation tool to create ONE photorealistic image. Reply with nothing but the image. Landscape 3:2, cropped to 2:1 through the middle. It is a seamless epoxy floor system on concrete: the slab is ground to an open profile and primed, then the epoxy is poured and spread with a notched trowel and spike-rolled to release air, or rolled on as a thin coat; the cured floor is seamless and glossy. No puddles on the primer, no drips, no runs. SUBJECT: close-up at floor level of freshly poured light-grey self-levelling epoxy being spread on primed concrete: the regular ridges left by a steel notched trowel are flowing together into a smooth glossy surface; the notched trowel lies on the primed concrete at the edge of the fresh epoxy and a plain unlabelled pail stands beside it. Real jobsite close-up photograph, exactly as the leading manufacturers' method statements and application guides document this work: true-to-life substrate, tools, parts and application details at real scale, nothing imagined or stylised. Composed with the restraint of premium consumer-tech product photography: one clear subject, clean uncluttered frame, generous negative space, raking directional work light with a crisp warm-gold rim accent (#ECB000), deep controlled shadows, restrained palette (concrete grey, graphite, black, brushed steel) with gold/amber as the only accent. Photorealistic, full-frame camera, short-telephoto or macro lens, shallow depth of field, real textures. Absolutely no text, letters, numbers, labels, logos, brand marks or watermarks anywhere, also none on tools, packers or pumps; no people, faces or hands.
```

## 9. `flooring-p3` — 地坪 · 第 3 頁施工應用（寬幅）

Save as / 存檔名稱：`flooring-p3.png`

```text
Use your image generation tool to create ONE photorealistic image. Reply with nothing but the image. Landscape 3:2, cropped to a wide strip through the middle (top and bottom fifths empty). It is a seamless epoxy floor system on concrete: the slab is ground to an open profile and primed, then the epoxy is poured and spread with a notched trowel and spike-rolled to release air, or rolled on as a thin coat; the cured floor is seamless and glossy. No puddles on the primer, no drips, no runs. SUBJECT: low wide view across a factory floor bay between concrete columns, showing the real sequence from left to right: concrete ground to an open texture; the primed area, slightly darker with a soft satin sheen; then the finished self-levelled light-grey epoxy, seamless and glossy, reflecting the hall's lights, with a clean taped edge. A spiked roller on its pole and a notched trowel rest at the boundary. Clean hall, no clutter. Real jobsite close-up photograph, exactly as the leading manufacturers' method statements and application guides document this work: true-to-life substrate, tools, parts and application details at real scale, nothing imagined or stylised. Composed with the restraint of premium consumer-tech product photography: one clear subject, clean uncluttered frame, generous negative space, raking directional work light with a crisp warm-gold rim accent (#ECB000), deep controlled shadows, restrained palette (concrete grey, graphite, black, brushed steel) with gold/amber as the only accent. Photorealistic, full-frame camera, short-telephoto or macro lens, shallow depth of field, real textures. Absolutely no text, letters, numbers, labels, logos, brand marks or watermarks anywhere, also none on tools, packers or pumps; no people, faces or hands.
```

## 10. `sport-cover` — 運動場 · 封面（整頁）

Save as / 存檔名稱：`sport-cover.png`

```text
Create a photograph. Portrait 2:3 (1024×1536). An empty outdoor acrylic hard tennis court at dusk, the textured coating in deep green and terracotta with crisp white lines, a low golden sun raking across the surface and casting the long shadow of the net, the lower third calm for text. No people. Photorealistic professional architectural and industrial photography, shot on a full-frame camera. Cinematic, low-key, single directional light source. Warm colour grade: gold specular highlights and deep warm-brown shadows. Real materials (concrete, tile, steel, water). Plenty of negative space, one subject leads. Avoid saturated blue or purple tints, avoid bright flat stock-photo lighting, no illustration, no 3D-render look, no filters or texture overlays. Absolutely no text, letters, numbers, signage, logos, brand names or watermarks anywhere in the image. Any person shown wears a hard hat, safety glasses and gloves, is seen from the side or behind, and has no recognisable face.
```

## 11. `sport-p2` — 運動場 · 第 2 頁產品情境（半頁）

Save as / 存檔名稱：`sport-p2.png`

```text
Create a photograph. Landscape 3:2 (1536×1024). Close-up of a textured acrylic sports-court coating with a sharp white boundary line, fine sand texture visible, warm low-angle light, shallow depth of field. Photorealistic professional architectural and industrial photography, shot on a full-frame camera. Cinematic, low-key, single directional light source. Warm colour grade: gold specular highlights and deep warm-brown shadows. Real materials (concrete, tile, steel, water). Plenty of negative space, one subject leads. Avoid saturated blue or purple tints, avoid bright flat stock-photo lighting, no illustration, no 3D-render look, no filters or texture overlays. Absolutely no text, letters, numbers, signage, logos, brand names or watermarks anywhere in the image. Any person shown wears a hard hat, safety glasses and gloves, is seen from the side or behind, and has no recognisable face.
```

## 12. `sport-p3` — 運動場 · 第 3 頁施工應用（寬幅）

Save as / 存檔名稱：`sport-p3.png`

```text
Create a photograph. Landscape 3:2 (1536×1024). Wide aerial view of several outdoor multi-purpose sports courts with fresh acrylic coating in green and terracotta, golden-hour light, long shadows, two tiny distant players. Photorealistic professional architectural and industrial photography, shot on a full-frame camera. Cinematic, low-key, single directional light source. Warm colour grade: gold specular highlights and deep warm-brown shadows. Real materials (concrete, tile, steel, water). Plenty of negative space, one subject leads. Avoid saturated blue or purple tints, avoid bright flat stock-photo lighting, no illustration, no 3D-render look, no filters or texture overlays. Absolutely no text, letters, numbers, signage, logos, brand names or watermarks anywhere in the image. Any person shown wears a hard hat, safety glasses and gloves, is seen from the side or behind, and has no recognisable face.
```

## 13. `other-cover` — 特殊用途 · 封面（整頁）

Save as / 存檔名稱：`other-cover.png`

```text
Create a photograph. Portrait 2:3 (1024×1536). A raw architectural concrete structure, a column-and-slab junction with fine formwork texture and a subtle satin protective coating, warm golden directional light from one side, deep brown shadows, the lower third calm for text. No people. Photorealistic professional architectural and industrial photography, shot on a full-frame camera. Cinematic, low-key, single directional light source. Warm colour grade: gold specular highlights and deep warm-brown shadows. Real materials (concrete, tile, steel, water). Plenty of negative space, one subject leads. Avoid saturated blue or purple tints, avoid bright flat stock-photo lighting, no illustration, no 3D-render look, no filters or texture overlays. Absolutely no text, letters, numbers, signage, logos, brand names or watermarks anywhere in the image. Any person shown wears a hard hat, safety glasses and gloves, is seen from the side or behind, and has no recognisable face.
```

## 14. `other-p2` — 特殊用途 · 第 2 頁產品情境（半頁）

Save as / 存檔名稱：`other-p2.png`

```text
Create a photograph. Landscape 3:2 (1536×1024). Close-up of a gloved hand brushing a protective coating onto a concrete surface, warm directional light, gold highlights on the wet coating, deep brown shadows. Photorealistic professional architectural and industrial photography, shot on a full-frame camera. Cinematic, low-key, single directional light source. Warm colour grade: gold specular highlights and deep warm-brown shadows. Real materials (concrete, tile, steel, water). Plenty of negative space, one subject leads. Avoid saturated blue or purple tints, avoid bright flat stock-photo lighting, no illustration, no 3D-render look, no filters or texture overlays. Absolutely no text, letters, numbers, signage, logos, brand names or watermarks anywhere in the image. Any person shown wears a hard hat, safety glasses and gloves, is seen from the side or behind, and has no recognisable face.
```

## 15. `other-p3` — 特殊用途 · 第 3 頁施工應用（寬幅）

Save as / 存檔名稱：`other-p3.png`

```text
Create a photograph. Landscape 3:2 (1536×1024). Wide view of a modern concrete building podium and facade nearing completion at golden hour, minimal scaffolding, warm light, deep shadows, no signage. Photorealistic professional architectural and industrial photography, shot on a full-frame camera. Cinematic, low-key, single directional light source. Warm colour grade: gold specular highlights and deep warm-brown shadows. Real materials (concrete, tile, steel, water). Plenty of negative space, one subject leads. Avoid saturated blue or purple tints, avoid bright flat stock-photo lighting, no illustration, no 3D-render look, no filters or texture overlays. Absolutely no text, letters, numbers, signage, logos, brand names or watermarks anywhere in the image. Any person shown wears a hard hat, safety glasses and gloves, is seen from the side or behind, and has no recognisable face.
```

## 16. `company-p4` — 公司（第 4 頁，所有產品共用） · 第 4 頁公司形象（寬幅）

Not generated: one image for every brochure, rendered from real geographic data by `python3 tools/brochure-images/company-map.py` (the four offices on a dot-matrix map of Asia-Pacific). 不以 AI 產生：所有型錄共用一張依實際地理資料繪製的據點地圖，由上述腳本產出。
