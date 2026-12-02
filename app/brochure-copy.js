/* Touchstone — brochure copy for decision makers (owners, specifiers, contractors).
   Neutral, data-sheet-based wording for every product brochure, per language:
     lede     page 2: neutral product description where the data sheet's reads as promotional
     spine_subject  cover subtitle and page spine, where the family line would mislead
   pillars  page 2: three advantages, each a short title and one sentence
     value    page 3: what the product means for the asset and the project
     keys     page 3: rows of the product's own data-sheet specs shown as key data
   Rules (owner's request, 2026-12-02): describe, don't oversell; every figure
   comes from the product's technical data sheet (app/products.js); no
   superlatives, no claims the data sheet does not support; competitors are
   never named. Static, reviewed text: no runtime machine translation.
   Merged into window.TS_BROCHURE by app/brochure.data.js's resolver. */
(function () {
  window.TS_BROCHURE_COPY = {
 "labels": {
  "en": {
   "value_eyebrow": "Value for owners and specifiers",
   "keydata_caption": "Key data · from the technical data sheet"
  },
  "zh": {
   "value_eyebrow": "對業主與設計單位的價值",
   "keydata_caption": "主要技術數據 · 依技術資料表"
  },
  "ja": {
   "value_eyebrow": "発注者・設計者にとっての価値",
   "keydata_caption": "主要データ · 技術資料より"
  },
  "vi": {
   "value_eyebrow": "Giá trị cho chủ đầu tư và đơn vị thiết kế",
   "keydata_caption": "Thông số chính · theo tài liệu kỹ thuật"
  },
  "ms": {
   "value_eyebrow": "Nilai untuk pemilik dan penentu spesifikasi",
   "keydata_caption": "Data utama · daripada lembaran data teknikal"
  }
 },
 "products": {
  "en": {
   "DT-003A": {
    "pillars": [
     {
      "title": "Colour-stable finish",
      "desc": "Non-yellowing polyurethane that keeps its gloss and colour in outdoor exposure."
     },
     {
      "title": "Protects the system",
      "desc": "A hard, seamless film that shields PU and polyurea membranes and sport-court layers from wear, impact and chemicals."
     },
     {
      "title": "Simple to apply",
      "desc": "1 : 1 mix by weight; spray, brush or roller at 0.15–0.25 kg/m² per coat, usually two coats."
     }
    ],
    "value": "As the final coat, DT-003A takes UV, wear and cleaning loads off the membrane below, which extends the service life of exposed waterproofing and sport-court systems. It is touch-dry in 3–4 h at 25 °C, so recoat sequences stay predictable on site.",
    "lede": "DT-003A is a two-component, isocyanate-cured polyurethane topcoat. It is non-yellowing, keeps its gloss and colour, and resists chemicals, abrasion and impact. It is used as the protective top layer over approved primers and membranes on concrete and metal exposed to the weather."
   },
   "DT-004": {
    "pillars": [
     {
      "title": "Bond for PU systems",
      "desc": "Low-viscosity primer (32–38 cP) that soaks into porous concrete, masonry, steel and wood to anchor PU and polyurea coats."
     },
     {
      "title": "Quick to overcoat",
      "desc": "Touch-dry in 30–60 min and fully cured in about 2 h at 25 °C, so the membrane can follow the same day."
     },
     {
      "title": "Ready to use",
      "desc": "Single component, no thinning; brush, roller or spray at 0.2–0.4 kg/m² depending on porosity."
     }
    ],
    "value": "A membrane performs only as well as its bond to the substrate. DT-004 gives PU and polyurea membranes a consistent, well-anchored base (adhesion to concrete above 20 kgf/cm²), which lowers the risk of blistering and delamination over the life of the roof or wet area.",
    "lede": "DT-004 is a single-component, low-viscosity, ready-to-use primer that bonds polyurethane sealants and coatings to porous substrates such as concrete, steel, masonry and wood."
   },
   "EP-700": {
    "pillars": [
     {
      "title": "Penetrates and seals",
      "desc": "Low-viscosity epoxy that soaks into concrete, binds surface dust and closes pores before the floor coating."
     },
     {
      "title": "One primer for the range",
      "desc": "Compatible with Touchstone epoxy and PU floor systems, epoxy mortars and self-levelling layers."
     },
     {
      "title": "Simple 1 : 1 mix",
      "desc": "Roller, brush or air spray at 0.3–0.5 kg/m² for two coats; pot life about 30 min at 28 °C."
     }
    ],
    "value": "A sealed, well-bonded primer is what keeps a resin floor from peeling or blistering. EP-700 also forms part of anti-carbonation and chemical-protection systems; where substrate moisture exceeds 5 %, the data sheet pairs it with EP-703 as a moisture barrier.",
    "lede": "TOUCHSTONE EPO PRIMER EP-700 is a two-component, solvent-based epoxy primer that penetrates and seals concrete. It provides a sound base for epoxy and PU floor coatings and forms part of anti-carbonation and chemical-protection systems."
   },
   "EP-700NS": {
    "pillars": [
     {
      "title": "Green Label, solvent-free",
      "desc": "Solvent-free epoxy primer with Green Label certification, suited to occupied buildings and enclosed spaces."
     },
     {
      "title": "Deep penetration",
      "desc": "Low viscosity lets it soak into concrete and seal the surface as a bonding primer for epoxy and PU floors."
     },
     {
      "title": "Long working time",
      "desc": "A 3 : 1 mix with a pot life of 8 h or more gives crews time on large areas; 0.2–0.3 kg/m²."
     }
    ],
    "value": "EP-700NS lets projects with indoor-air or green-building requirements keep the same primer step as conventional floors, without solvent odour on site. Its acid and alkali resistance suits food, healthcare and light industrial floors."
   },
   "EP-703": {
    "pillars": [
     {
      "title": "High compressive strength",
      "desc": "≥ 700 kgf/cm² (ASTM D695) as a quartz-filled mortar for machine bases, column bases and heavy-wear floors."
     },
     {
      "title": "Bonds old to new",
      "desc": "Used neat as a bonding agent between existing and new concrete at 0.3–0.4 kg/m²."
     },
     {
      "title": "Green Label, solvent-free",
      "desc": "Mixed with silica sand from 1 : 4 to 1 : 10 for levelling, anchoring and damp-proof layers."
     }
    ],
    "value": "One resin covers several repair and preparation tasks — anchoring, levelling, damp-proofing and edge repair — which simplifies procurement and site logistics. Documented strength values (compressive ≥ 700, flexural ≥ 800 kgf/cm²) give engineers a clear basis for design.",
    "lede": "TOUCHSTONE EPO GROUT EP-703 is a Green Label epoxy grout that is mixed with silica sand to make a quartz-reinforced mortar. It is also used as a damp-proof layer and as a bonding agent between old and new concrete."
   },
   "EP-703-8": {
    "pillars": [
     {
      "title": "Self-levelling mortar",
      "desc": "Quartz-filled epoxy that flows to an even surface; 2.0 kg/m² gives about 2 mm thickness."
     },
     {
      "title": "Damp-proof underlayment",
      "desc": "Forms a dense resin layer under floor finishes and levels worn or chemically attacked floors."
     },
     {
      "title": "Easy to place",
      "desc": "2 : 1 mix with silica sand 1 : 1.5, spread by notched trowel and finished with a spiked roller."
     }
    ],
    "value": "EP-703-8 restores a flat, sound base before a new floor coating, so the finish performs as specified instead of showing old damage through. It also fills honeycombed concrete and repairs joint edges, reducing the number of products needed on site."
   },
   "EP-706H": {
    "pillars": [
     {
      "title": "No heavy metals",
      "desc": "Formulated without heavy metals for drinking-water reservoirs and food-contact tanks."
     },
     {
      "title": "Solvent-free, clear",
      "desc": "100 % solids epoxy that cures to a clear, durable film with no solvent released in confined tanks."
     },
     {
      "title": "Reinforced lining",
      "desc": "Laid with fibreglass mat over concrete or steel; 2 : 1 mix, pot life 30 min per 100 g at 25 °C."
     }
    ],
    "value": "For water utilities, hospitals and food plants, EP-706H provides a lining built for potable-water service and for acid, alkali and abrasion exposure. The data sheet requires full cure before filling; potable-water approval should be confirmed for each project's jurisdiction.",
    "lede": "EP-706H is a transparent, solvent-free epoxy coating that contains no heavy metals. It is designed for drinking-water reservoirs and food-contact tanks, and resists water, acids and alkalis."
   },
   "EP-708": {
    "pillars": [
     {
      "title": "High strength",
      "desc": "Compressive ≥ 45 MPa, flexural ≥ 20 MPa and tensile ≥ 8 MPa once cured."
     },
     {
      "title": "Vertical and overhead",
      "desc": "Paste consistency stays in place on walls, edges and soffits without sagging."
     },
     {
      "title": "Several substrates",
      "desc": "Repairs and bonds concrete, steel and wood; applied by trowel or putty knife over EP-700 primer."
     }
    ],
    "value": "EP-708 lets maintenance teams repair spalled edges, joints, column bases and cracks with one material and return areas to service without formwork. Controlled shrinkage keeps full contact with the substrate, which matters for repairs that carry load."
   },
   "EP-3041": {
    "pillars": [
     {
      "title": "Seamless and easy to clean",
      "desc": "Self-levelling epoxy at about 1.2 kg/m² per mm forms a joint-free, glossy floor that is quick to wash down."
     },
     {
      "title": "Resists oil and chemicals",
      "desc": "Withstands water, oil and splashes of common chemicals in plants, kitchens and workshops."
     },
     {
      "title": "Hard-wearing",
      "desc": "High-build, hard film with solids above 70 % for light industrial traffic."
     }
    ],
    "value": "For production and food areas, EP-3041 gives a dust-free, hygienic floor that supports cleaning routines and reduces maintenance between refurbishments. It is installed over EP-700 primer in one pour, spread and back-roll sequence."
   },
   "EP-3046": {
    "pillars": [
     {
      "title": "Solvent-free, low odour",
      "desc": "Green-building compliant epoxy for hospitals, schools and food sites where solvent odour is not acceptable."
     },
     {
      "title": "Seamless, hygienic surface",
      "desc": "Flows out to a smooth, high-gloss floor with no joints where dirt or water can collect."
     },
     {
      "title": "Resists spills",
      "desc": "Withstands oil, water and splashes of common chemicals; about 1.2 kg/m² per mm of thickness."
     }
    ],
    "value": "EP-3046 is specified where floor hygiene and indoor air quality both count, such as clean rooms, kitchens and wards. The 6 : 1 kit and the pour-and-roll method keep installation straightforward for contractors.",
    "lede": "TOUCHSTONE EPO-COAT EP-3046 is a two-component, solvent-free epoxy floor coating that complies with green-building standards. It forms a smooth, seamless, chemical-resistant floor."
   },
   "EP-6100": {
    "pillars": [
     {
      "title": "Thin-film protection",
      "desc": "High-solids epoxy by brush or roller at 0.3–0.5 kg/m² per coat for a seamless, glossy finish."
     },
     {
      "title": "Good hiding power",
      "desc": "Covers the substrate evenly — useful when renewing worn or patched floors."
     },
     {
      "title": "Chemical resistance",
      "desc": "Resists common chemicals and stays easy to clean in kitchens, plants and corridors."
     }
    ],
    "value": "EP-6100 is a cost-effective way to protect and refresh concrete floors where a thick self-levelling layer is not needed. The 6 : 1 kit with a pot life of about 40 min suits small crews working area by area."
   },
   "KD-802": {
    "pillars": [
     {
      "title": "UV-stable colour",
      "desc": "Water-based acrylic that keeps its colour under sun exposure on outdoor courts."
     },
     {
      "title": "Elastic and wear-resistant",
      "desc": "Elongation 85 % and tensile strength 76 kgf/cm² (ASTM D412) resist cracking and wear."
     },
     {
      "title": "Single component",
      "desc": "Stir and roll two coats at about 0.2–0.4 kg/m² each; surface-dry in 30 min."
     }
    ],
    "value": "As the playing surface of the KD sport-court system, KD-802 sets the colour, wear and appearance of the court. Water-based and non-toxic, it suits schools, community courts and playgrounds, and recoating is simple when the surface is refreshed."
   },
   "KD-803": {
    "pillars": [
     {
      "title": "Cushion layer",
      "desc": "Single-component, water-based intermediate coat that builds the body of the sport-court system."
     },
     {
      "title": "Bonds the system",
      "desc": "Adheres to the KD-805 levelling coat and forms the base for the KD-802 topcoat."
     },
     {
      "title": "Trowel or squeegee",
      "desc": "About 0.4–0.6 kg/m² per coat; surface-dry in 30 min."
     }
    ],
    "value": "KD-803 determines how even and comfortable the court feels underfoot. Used within the complete KD system — primer, levelling, middle and top coats — it gives owners a single supplier for the whole build-up.",
    "lede": "TOUCHSTONE MIDDLE KOTE KD-803 is a single-component, water-based coating used as the intermediate (cushion) layer of sport-court systems. It is weather-resistant and bonds well to the levelling coat."
   },
   "SP-168": {
    "pillars": [
     {
      "title": "Invisible water repellency",
      "desc": "Potassium methyl silicate penetrates the substrate and makes water bead off without forming a film."
     },
     {
      "title": "Substrate stays breathable",
      "desc": "Moisture vapour can still escape, which helps prevent mould growth."
     },
     {
      "title": "Low dosage",
      "desc": "Diluted with water; one 18 kg pail treats 22–120 m² depending on porosity, or 0.1–0.2 % as a paint additive."
     }
    ],
    "value": "SP-168 is a low-cost treatment for roof tiles, concrete, gypsum and cementitious surfaces that reduces water uptake, dust pick-up and cleaning frequency. As an additive, it also improves the water resistance of low-VOC interior paints.",
    "lede": "SP-168 is a water-based penetrating solution that forms an invisible water-repellent layer within the substrate, reducing weathering and mould growth. It can also replace conventional pH adjusters in water-based paints."
   },
   "UT-100": {
    "pillars": [
     {
      "title": "Bridges hairline cracks",
      "desc": "Elongation ≥ 250 % lets the film move with the substrate under tiles, screeds and finishes."
     },
     {
      "title": "Breathable, water-based",
      "desc": "Acrylic membrane that lets moisture vapour escape from the concrete; odourless during application."
     },
     {
      "title": "Simple two-coat system",
      "desc": "Single component over UT-202 primer; two coats of about 0.8 kg/m² each by roller or brush."
     }
    ],
    "value": "UT-100 is a practical choice for waterproofing bathrooms, kitchens, laundry rooms and other interior or covered concrete areas before they are tiled or finished. It is water-based and odourless during application, so occupied buildings can be treated with little disruption. It is not intended for surfaces left exposed to sun and rain.",
    "spine_subject": "Interior wet rooms and covered areas, under tiles"
   },
   "UT-100F": {
    "pillars": [
     {
      "title": "Under tiles and finishes",
      "desc": "Silver-grey elastic intermediate coat for bathrooms, wet areas, indoor planters and floor cold joints."
     },
     {
      "title": "High build",
      "desc": "Paste-like consistency allows a thick coat in a single pass by brush or roller."
     },
     {
      "title": "Water-based",
      "desc": "Single component, non-toxic and odourless; applied over one or two coats of water-based primer."
     }
    ],
    "value": "Wet-area leaks are costly to repair once tiles are laid. UT-100F places a continuous elastic layer under the finish, including at joints and drains, and its water-based formula suits work in occupied apartments. It is used indoors or under a protective finish, not on surfaces exposed to the weather.",
    "lede": "UT-100F is a single-component elastic intermediate coat made from acrylic polymer, powders and additives. It combines elasticity, adhesion and waterproofing for concrete in wet areas and under finishes.",
    "spine_subject": "Bathrooms and wet areas, under tiles and finishes"
   },
   "UT-202": {
    "pillars": [
     {
      "title": "Better bond",
      "desc": "Modified emulsion that improves the adhesion of cement mortars, plasters and screeds."
     },
     {
      "title": "Less shrinkage cracking",
      "desc": "Added to the mix, it reduces shrinkage and raises tensile strength and water resistance."
     },
     {
      "title": "Primer for systems",
      "desc": "Also the primer under UT-100, UT-1006 and the KD sport-court system."
     }
    ],
    "value": "A small addition of UT-202 improves the durability of cement-based repairs and renders, reducing callbacks for hollow or cracked plaster. Being water-based, it is easy to handle and store on site."
   },
   "UT-202M": {
    "pillars": [
     {
      "title": "Penetrating primer",
      "desc": "Water-based primer that soaks into concrete, plaster and fibre-cement to consolidate the surface."
     },
     {
      "title": "Improves adhesion",
      "desc": "Gives waterproofing and decorative coatings a consistent base on porous mineral substrates."
     },
     {
      "title": "Low odour, quick drying",
      "desc": "Dries in 1–2 h at 25 °C; 0.1–0.2 kg/m² per coat by roller, brush or spray."
     }
    ],
    "value": "A matched primer reduces peeling and patchy finishes on porous substrates. Low VOC and low odour make UT-202M suitable for interiors and occupied buildings."
   },
   "UT-204": {
    "pillars": [
     {
      "title": "Water and oil repellent",
      "desc": "Penetrating silane–siloxane treatment that reduces water absorption and oil staining on mineral surfaces."
     },
     {
      "title": "Natural appearance",
      "desc": "Non-film-forming and vapour-permeable, so façades keep their look and can breathe."
     },
     {
      "title": "Concentrated",
      "desc": "Diluted about 1 : 10–16 with water; full performance after 7 days. ADR-free transport."
     }
    ],
    "value": "UT-204 helps owners keep façades, stone and brick clean for longer by reducing algae, dark streaking and the ingress of chlorides into concrete. Concentrated supply lowers freight volume, and brush, roller or HVLP spray suit both new work and maintenance.",
    "lede": "UT-204 is a water- and oil-repellent treatment for porous mineral substrates. It penetrates the surface capillaries to form a vapour-permeable network that reduces water absorption, soiling and biological growth without changing the substrate's appearance."
   },
   "UT-211SF": {
    "pillars": [
     {
      "title": "Stops active leaks",
      "desc": "Starts reacting with water in about 20 s and finishes in about 2 min, closing water-bearing cracks and voids."
     },
     {
      "title": "Single component",
      "desc": "No mixing; stays processable while dry, and can be accelerated with up to about 5 % catalyst."
     },
     {
      "title": "Safer to handle",
      "desc": "Solvent-free, phthalate-free, non-flammable and ADR-free for transport."
     }
    ],
    "value": "UT-211SF gives maintenance teams a fast first response to running water in basements, tunnels and pits. As the data sheet notes, it is typically used to pre-seal before a long-term sealing resin such as UT-230, so the permanent repair can be completed in dry conditions."
   },
   "UT-233": {
    "pillars": [
     {
      "title": "Keeps the original look",
      "desc": "Transparent, non-yellowing film that protects tile, stone and decorative concrete without changing their appearance."
     },
     {
      "title": "Water-based",
      "desc": "Low VOC and non-toxic; dries in about 1 h at 25 °C."
     },
     {
      "title": "Efficient coverage",
      "desc": "0.15–0.2 kg/m² per coat by roller or spray; one 18 kg pail covers 90–120 m²."
     }
    ],
    "value": "UT-233 lets owners protect façades and tiled surfaces against water without removing finishes or altering the design, avoiding the cost and disruption of re-tiling."
   },
   "UT-302": {
    "pillars": [
     {
      "title": "High elongation",
      "desc": "≥ 800 % (ASTM D412) lets the membrane follow substrate movement and bridge cracks."
     },
     {
      "title": "Fully bonded",
      "desc": "Adheres directly to concrete, which limits water travelling underneath the membrane."
     },
     {
      "title": "Cold-applied",
      "desc": "No torch or heating; brush, roller or trowel in two coats at about 1.0–1.5 kg/m²."
     }
    ],
    "value": "UT-302 suits roof decks, planters, podium slabs and below-grade walls where a tough, elastic bitumen membrane is preferred. Cold application avoids hot work and its fire risk on site."
   },
   "UT-501": {
    "pillars": [
     {
      "title": "Crack-bridging elasticity",
      "desc": "Elongation ≥ 300 % and tensile strength ≥ 12 kgf/cm² (ASTM D412) let the membrane move with the structure."
     },
     {
      "title": "Seamless, solvent-free",
      "desc": "Cold-applied and 100 % solids; levels to a continuous film without laps or seams that resists ponding water."
     },
     {
      "title": "System-matched",
      "desc": "Over DT-004 primer and, where exposed, under DT-003A topcoat; four colours available."
     }
    ],
    "value": "UT-501 covers roofs, wet areas, balconies, planters and basements, so one product and one crew can handle most of a building's waterproofing. A pot life of at least 1 h gives time for careful detailing at drains, upstands and penetrations."
   },
   "UT-501-15": {
    "pillars": [
     {
      "title": "Resilient base layer",
      "desc": "Elastic PU intermediate coat (Shore A 64) that gives sport courts and tracks a consistent feel underfoot."
     },
     {
      "title": "Strong and elastic",
      "desc": "Tensile 41 kgf/cm², tear 20 kgf/cm and elongation above 300 % (ASTM D412 / D624)."
     },
     {
      "title": "Low-VOC, solvent-free",
      "desc": "Odourless during application; suited to schools, kindergartens and indoor gyms."
     }
    ],
    "value": "UT-501-15 combines waterproofing and cushioning in one layer, protecting the slab beneath the court while giving players an even surface. It is laid by trowel over DT-004 primer and finished with DT-003A."
   },
   "UT-501G": {
    "pillars": [
     {
      "title": "Green Label certified",
      "desc": "Eco-friendly, solvent-free PU membrane for projects with green-building requirements."
     },
     {
      "title": "Thick, elastic film",
      "desc": "Elongation ≥ 200 % (ASTM D412); its high viscosity allows a thick coat in one pass."
     },
     {
      "title": "Seamless, cold-applied",
      "desc": "Forms one continuous membrane over DT-004 primer that resists ponding water."
     }
    ],
    "value": "UT-501G keeps the familiar PU application method while supporting green-building targets, so specifiers can work toward certification requirements without changing details or crews. It suits balconies, bathrooms, planters and roofs."
   },
   "UT-501U": {
    "pillars": [
     {
      "title": "Exposable without topcoat",
      "desc": "Aliphatic chemistry resists yellowing in sunlight, so the membrane can stay exposed."
     },
     {
      "title": "Elastic and seamless",
      "desc": "Elongation ≥ 300 % (ASTM D412) bridges cracks; cold-applied and solvent-free."
     },
     {
      "title": "Fewer site steps",
      "desc": "Primer plus membrane only, with no separate protective topcoat; pot life ≥ 45 min."
     }
    ],
    "value": "By removing the topcoat step, UT-501U shortens the programme for exposed roofs, terraces and podium decks and leaves one less layer to maintain. Grey, green and white are available for walkways and visible roof areas."
   },
   "UT-511": {
    "pillars": [
     {
      "title": "Fast return to service",
      "desc": "Gel time ≤ 15 s; foot traffic after about 15 min, light traffic after 30 min, industrial traffic after 4 h."
     },
     {
      "title": "Tough and elastic",
      "desc": "Tensile ≥ 170 kgf/cm², elongation ≥ 350 % and tear ≥ 70 kgf/cm (ASTM D412 / D624)."
     },
     {
      "title": "100 % solids, VOC-free",
      "desc": "Spray-applied in 2–3 mm layers and tolerant of humidity during cure."
     }
    ],
    "value": "UT-511 is used where linings must take abrasion, impact and chemical exposure — tanks, channels, containment areas, decks and heavy-traffic floors. Its fast cure shortens shutdowns; application requires plural-component spray equipment and trained crews.",
    "lede": "Touchstone UT-511 is a two-component, 100 % solids, VOC-free aromatic polyurea elastomer. It sets fast, tolerates humidity during cure, and offers high mechanical strength, chemical resistance, watertightness and thermal stability."
   },
   "UT-1006": {
    "pillars": [
     {
      "title": "High elongation",
      "desc": "≥ 400 % with tensile strength 6.5 MPa (ASTM D412), so the film bridges cracks in walls and roofs."
     },
     {
      "title": "Weather-resistant",
      "desc": "Resists blistering, cracking and peeling outdoors, and slows the carbonation of concrete."
     },
     {
      "title": "Easy to apply",
      "desc": "Single component; two undiluted coats over UT-202 primer at 0.5–0.7 kg/m² in total."
     }
    ],
    "value": "UT-1006 protects RC walls, retaining structures and roofs — including metal and fibre-cement sheets — with one water-based product. Its anti-carbonation effect helps protect concrete against spalling, supporting the long-term durability of façades."
   },
   "UT-1006I": {
    "pillars": [
     {
      "title": "Reflects solar heat",
      "desc": "Reflective acrylic coating that lowers roof surface temperature and the cooling load below."
     },
     {
      "title": "Waterproof in the same coat",
      "desc": "Elastic film (elongation ≥ 250 %) seals the roof against water while it reflects heat."
     },
     {
      "title": "Works on many roofs",
      "desc": "Concrete, coloured metal sheet and asbestos-cement roofing; 2–3 coats at about 0.8 kg/m² each."
     }
    ],
    "value": "UT-1006I combines waterproofing and solar-heat reflection, so one maintenance project can address both leaks and indoor heat on factory and warehouse roofs. The actual temperature reduction depends on colour, exposure and the roof build-up."
   },
   "UT-1022M": {
    "pillars": [
     {
      "title": "Stops high-pressure water",
      "desc": "Hydrophobic MDI-based resin that foams to 20–26 times its volume on contact with water."
     },
     {
      "title": "No shrinkage",
      "desc": "100 % solids and solvent-free; the cured foam does not shrink when the structure dries."
     },
     {
      "title": "Works from inside",
      "desc": "Injected through packers from the negative side, including under water."
     }
    ],
    "value": "UT-1022M lets owners stop water ingress in basements, tunnels and retaining walls without excavating the outside face. An initial reaction of 30–45 s and full expansion in 3–5 min give crews control during injection."
   },
   "UT-1022T": {
    "pillars": [
     {
      "title": "Seals damp and wet cracks",
      "desc": "Hydrophilic PU resin that reacts with water and cures to a tough, flexible rubber."
     },
     {
      "title": "Penetrates fine cracks",
      "desc": "Viscosity of 150–400 cP for good penetration into narrow cracks."
     },
     {
      "title": "Controlled swelling",
      "desc": "Swells 1–3 times, filling the crack without creating new cracking."
     }
    ],
    "value": "UT-1022T seals dry, damp or water-bearing cracks in concrete and can be injected from the negative side. Its limited swell suits locations where a dense, flexible seal is preferred to a high-expansion foam."
   },
   "UT-1124": {
    "pillars": [
     {
      "title": "Invisible protection",
      "desc": "Transparent gel that leaves existing tiles and grout looking unchanged."
     },
     {
      "title": "Seals grout joints",
      "desc": "Penetrates grout lines, the usual leak path in tiled wet areas."
     },
     {
      "title": "Self-priming",
      "desc": "Single component, water-based and low odour; brush or roller without a primer."
     }
    ],
    "value": "UT-1124 lets owners treat leaking bathrooms and kitchens without removing tiles, avoiding demolition, waste and downtime. It suits apartments, hotels and occupied buildings where work must be quick and quiet."
   },
   "UT-1490": {
    "pillars": [
     {
      "title": "Reduces slip risk",
      "desc": "Raises the dynamic coefficient of friction of wet tiles and stone."
     },
     {
      "title": "Clear finish",
      "desc": "Transparent treatment that keeps the colour and pattern of the floor."
     },
     {
      "title": "Easier cleaning",
      "desc": "Anti-fouling effect; reapplied every 1–2 years as part of maintenance."
     }
    ],
    "value": "For hotels, hospitals, pools and kitchens, UT-1490 is a low-disruption way to lower slip risk on existing floors, with a cure time of 30–60 min and no re-tiling. Slip resistance should be verified on site against the locally required standard."
   },
   "UT-3051": {
    "pillars": [
     {
      "title": "Clear over tiles",
      "desc": "Transparent polyurea topcoat that waterproofs tiles and stone while keeping their finish."
     },
     {
      "title": "Tough and elastic",
      "desc": "Impact resistance and elongation help the film tolerate movement and daily use."
     },
     {
      "title": "Fast drying",
      "desc": "Touch-dry in minutes, with low odour for occupied kitchens and bathrooms."
     }
    ],
    "value": "UT-3051 gives property managers a fast, non-destructive way to stop leaks through tiled surfaces, so kitchens and bathrooms stay in use with minimal downtime.",
    "lede": "Touchstone UT-3051 is a transparent polyurea waterproof topcoat for tiles and stone in kitchens and bathrooms. It resists weathering and abrasion and bonds well to tiles."
   },
   "WP-714": {
    "pillars": [
     {
      "title": "Shows the grain",
      "desc": "Translucent metal-oxide pigments add colour while keeping the natural grain visible."
     },
     {
      "title": "Weather-tested",
      "desc": "No abnormality after accelerated (60 h) and outdoor (200 h) weathering to CNS 11607."
     },
     {
      "title": "Clean formulation",
      "desc": "Water-based; formaldehyde, the 8 heavy metals, PAHs and Cr(VI) not detected."
     }
    ],
    "value": "WP-714 protects villas, decks, railings and shelters against water, UV and cracking with a water-based system that is easy to apply and recoat. Its test results give owners and designers documented health and durability data."
   },
   "UT-230": {
    "marketing_title": "Flexible resin for permanent crack sealing",
    "pillars": [
     {
      "title": "100 % solids",
      "desc": "No solvent or water to evaporate, so the cured resin stays dense with no shrinkage."
     },
     {
      "title": "Low viscosity",
      "desc": "260 / 150 cP (A / B) lets the resin travel into fine cracks at low pumping pressure."
     },
     {
      "title": "Flexible after cure",
      "desc": "Elongation ≥ 70 % and watertightness ≥ 2 bar let the seal follow crack movement."
     }
    ],
    "value": "UT-230 is used as the long-term seal in concrete and masonry repairs, often after an active leak has been stopped. The 1 : 1 mix by volume works with one- or two-component pumps, and the material ships ADR-free, which simplifies transport and storage."
   }
  },
  "zh": {
   "DT-003A": {
    "pillars": [
     {
      "title": "色澤穩定的面層",
      "desc": "不黃變聚氨酯面漆，戶外曝曬下仍能維持光澤與色彩。"
     },
     {
      "title": "保護下層系統",
      "desc": "堅硬、無接縫的塗膜，保護 PU、聚脲防水層及運動場地層免受磨耗、衝擊與化學品侵蝕。"
     },
     {
      "title": "施工簡便",
      "desc": "重量比 1 : 1 混合；噴塗、刷塗或滾塗，每道 0.15–0.25 kg/m²，一般施作兩道。"
     }
    ],
    "value": "DT-003A 作為最後一道面層，承擔紫外線、磨耗與清潔帶來的負荷，可延長外露防水系統與運動場地系統的使用壽命。25 °C 下 3–4 小時即可指觸乾燥，現場的覆塗排程容易掌握。",
    "lede": "DT-003A 為雙液型、異氰酸酯硬化的聚氨酯面漆，不黃變，可維持光澤與色彩，並具耐化學、耐磨與耐衝擊性。用於混凝土與金屬等戶外曝露部位，作為認可底漆與防水膜上的保護面層。"
   },
   "DT-004": {
    "pillars": [
     {
      "title": "PU 系統的黏結基礎",
      "desc": "低黏度底漆（32–38 cP），可滲入多孔的混凝土、砌體、鋼材與木材，牢固錨定 PU 與聚脲塗層。"
     },
     {
      "title": "可快速覆塗",
      "desc": "25 °C 下 30–60 分鐘指觸乾燥、約 2 小時完全硬化，防水膜可於同日接續施工。"
     },
     {
      "title": "開罐即用",
      "desc": "單液型，無需稀釋；依基材吸水性以刷、滾或噴塗施作 0.2–0.4 kg/m²。"
     }
    ],
    "value": "防水膜的表現取決於與基材的黏結。DT-004 為 PU 與聚脲防水膜提供一致且牢固的基層（對混凝土附著力大於 20 kgf/cm²），可降低屋頂或濕區在使用年限內起泡、剝離的風險。",
    "lede": "DT-004 為單液型、低黏度、開罐即用的底漆，可使聚氨酯密封膠與塗料牢固附著於混凝土、鋼材、砌體與木材等多孔基材。"
   },
   "EP-700": {
    "pillars": [
     {
      "title": "滲透並封閉",
      "desc": "低黏度環氧樹脂滲入混凝土，固結表面粉塵並封閉毛細孔，為地坪塗層打底。"
     },
     {
      "title": "全系列共用底漆",
      "desc": "適用於 Touchstone 環氧與 PU 地坪系統、環氧砂漿及自流平層。"
     },
     {
      "title": "1 : 1 簡易混合",
      "desc": "滾塗、刷塗或氣噴，兩道 0.3–0.5 kg/m²；28 °C 可使用時間約 30 分鐘。"
     }
    ],
    "value": "底漆封閉良好、黏結確實，樹脂地坪才不會剝落或起泡。EP-700 也是抗中性化與耐化學防護系統的一部分；基材含水率超過 5 % 時，技術資料表建議先以 EP-703 作為防潮層。",
    "lede": "TOUCHSTONE EPO PRIMER EP-700 為雙液型溶劑系環氧底漆，可滲透並封閉混凝土，為環氧與 PU 地坪塗層提供健全基層，也是抗中性化與耐化學防護系統的一部分。"
   },
   "EP-700NS": {
    "pillars": [
     {
      "title": "綠建材標章、無溶劑",
      "desc": "取得綠建材標章的無溶劑環氧底漆，適用於使用中的建築與密閉空間。"
     },
     {
      "title": "深層滲透",
      "desc": "低黏度可滲入混凝土並封閉表面，作為環氧與 PU 地坪的黏結底漆。"
     },
     {
      "title": "可使用時間長",
      "desc": "主劑與硬化劑 3 : 1，可使用時間 8 小時以上，大面積施工從容；0.2–0.3 kg/m²。"
     }
    ],
    "value": "有室內空氣品質或綠建築要求的工程，可沿用與一般地坪相同的打底工序，現場也沒有溶劑氣味。耐酸鹼性能適合食品、醫療與輕工業地坪。"
   },
   "EP-703": {
    "pillars": [
     {
      "title": "高抗壓強度",
      "desc": "作為石英補強砂漿時 ≥ 700 kgf/cm²（ASTM D695），適用於機台基座、柱腳與高磨耗地坪。"
     },
     {
      "title": "新舊混凝土黏結",
      "desc": "不加砂直接使用，可作為新舊混凝土之間的黏結劑，用量 0.3–0.4 kg/m²。"
     },
     {
      "title": "綠建材標章、無溶劑",
      "desc": "與矽砂以 1 : 4 至 1 : 10 調配，用於整平、錨定與防潮層。"
     }
    ],
    "value": "同一種樹脂即可完成錨定、整平、防潮與邊角修補等多項工作，簡化採購與現場管理。明確的強度數據（抗壓 ≥ 700、抗彎 ≥ 800 kgf/cm²）可作為工程設計的依據。",
    "lede": "TOUCHSTONE EPO GROUT EP-703 為取得綠建材標章的環氧灌漿材，與矽砂調配成石英補強砂漿；亦可作為防潮層，以及新舊混凝土之間的黏結劑。"
   },
   "EP-703-8": {
    "pillars": [
     {
      "title": "自流平砂漿",
      "desc": "石英補強環氧樹脂可流平成均勻表面；2.0 kg/m² 約可達 2 mm 厚度。"
     },
     {
      "title": "防潮底層",
      "desc": "於地坪面層下形成緻密樹脂層，並可整平磨損或遭化學侵蝕的地面。"
     },
     {
      "title": "施工容易",
      "desc": "主劑與硬化劑 2 : 1，再以 1 : 1.5 加入矽砂，以鋸齒鏝刀攤平、針刺滾筒消泡。"
     }
    ],
    "value": "EP-703-8 在新地坪施作前恢復平整、健全的基層，讓面層發揮應有性能，而不會反映出舊有損傷。也可用於填補蜂窩混凝土與修補伸縮縫邊緣，減少現場所需的產品種類。"
   },
   "EP-706H": {
    "pillars": [
     {
      "title": "不含重金屬",
      "desc": "配方不含重金屬，專為飲用水蓄水池與接觸食品的槽體設計。"
     },
     {
      "title": "無溶劑、透明",
      "desc": "100 % 固含量環氧樹脂，硬化後形成透明耐久塗膜，密閉槽體內不釋放溶劑。"
     },
     {
      "title": "補強襯裡",
      "desc": "搭配玻璃纖維蓆施作於混凝土或鋼材；主劑與硬化劑 2 : 1，25 °C 每 100 g 可使用時間 30 分鐘。"
     }
    ],
    "value": "對自來水事業、醫院與食品廠而言，EP-706H 提供適用於飲用水的槽體襯裡，並具耐酸鹼與耐磨性能。技術資料表要求完全硬化後方可注水；各工程仍應確認當地飲用水相關法規之認可。",
    "lede": "EP-706H 為透明、無溶劑、不含重金屬的環氧塗料，專為飲用水蓄水池與接觸食品的槽體設計，具耐水、耐酸鹼性能。"
   },
   "EP-708": {
    "pillars": [
     {
      "title": "高強度",
      "desc": "硬化後抗壓 ≥ 45 MPa、抗彎 ≥ 20 MPa、抗拉 ≥ 8 MPa。"
     },
     {
      "title": "可立面與仰面施工",
      "desc": "膏狀稠度，於牆面、邊角與樓板底面不易流垂。"
     },
     {
      "title": "適用多種基材",
      "desc": "可修補並黏結混凝土、鋼材與木材；於 EP-700 底漆上以鏝刀或批土刀施作。"
     }
    ],
    "value": "維修人員可用同一種材料修補剝落的邊角、接縫、柱腳與裂縫，不需模板即可恢復使用。收縮受到控制，與基材保持完整接觸，這對需承載的修補部位尤其重要。"
   },
   "EP-3041": {
    "pillars": [
     {
      "title": "無接縫、易清潔",
      "desc": "自流平環氧樹脂，每 mm 約 1.2 kg/m²，形成無接縫的光亮地面，沖洗清潔快速。"
     },
     {
      "title": "耐油與化學品",
      "desc": "可耐水、油及工廠、廚房與工作坊常見化學品的潑濺。"
     },
     {
      "title": "耐磨耐用",
      "desc": "厚膜、硬質，固含量大於 70 %，適合輕工業的通行負荷。"
     }
    ],
    "value": "EP-3041 為生產與食品區提供無塵、衛生的地面，配合日常清潔作業，並減少翻修之間的維護工作。於 EP-700 底漆上以澆置、攤平、滾壓消泡一次完成。"
   },
   "EP-3046": {
    "pillars": [
     {
      "title": "無溶劑、低氣味",
      "desc": "符合綠建築標準的環氧地坪，適用於不容許溶劑氣味的醫院、學校與食品場所。"
     },
     {
      "title": "無接縫、衛生",
      "desc": "流平成平滑高光澤地面，沒有可積存污垢或水分的接縫。"
     },
     {
      "title": "耐潑濺",
      "desc": "可耐油、水及常見化學品潑濺；每 mm 厚度約 1.2 kg/m²。"
     }
    ],
    "value": "在地面衛生與室內空氣品質同樣重要的場所，如無塵室、廚房與病房，EP-3046 是常見的規格選擇。6 : 1 包裝與澆置後滾壓的工法，讓承包商施工單純。",
    "lede": "TOUCHSTONE EPO-COAT EP-3046 為雙液型無溶劑環氧地坪塗料，符合綠建築標準，可形成平滑、無接縫且耐化學的地面。"
   },
   "EP-6100": {
    "pillars": [
     {
      "title": "薄塗保護",
      "desc": "高固含環氧樹脂，以刷或滾塗每道 0.3–0.5 kg/m²，形成無接縫的光亮面層。"
     },
     {
      "title": "遮蓋力佳",
      "desc": "均勻覆蓋基材，適合翻新磨損或修補過的地面。"
     },
     {
      "title": "耐化學性",
      "desc": "可耐常見化學品，廚房、工廠與走廊皆易於清潔。"
     }
    ],
    "value": "不需厚層自流平時，EP-6100 是保護與翻新混凝土地面的經濟選擇。6 : 1 包裝、可使用時間約 40 分鐘，適合小組分區施工。"
   },
   "KD-802": {
    "pillars": [
     {
      "title": "色彩耐候",
      "desc": "水性壓克力面漆，戶外球場長時間日曬仍能維持色彩。"
     },
     {
      "title": "彈性與耐磨",
      "desc": "伸長率 85 %、抗拉強度 76 kgf/cm²（ASTM D412），抗龜裂、耐磨耗。"
     },
     {
      "title": "單液型",
      "desc": "攪拌後滾塗兩道，每道約 0.2–0.4 kg/m²；30 分鐘表乾。"
     }
    ],
    "value": "KD-802 是 KD 運動場地系統的打球面層，決定球場的色彩、耐磨與外觀。水性、無毒，適用於學校、社區球場與遊戲場，日後翻新重塗也很簡單。"
   },
   "KD-803": {
    "pillars": [
     {
      "title": "緩衝層",
      "desc": "單液型水性中塗層，構成運動場地系統的主體厚度。"
     },
     {
      "title": "串連整個系統",
      "desc": "與 KD-805 整平層緊密附著，並作為 KD-802 面漆的基層。"
     },
     {
      "title": "鏝刀或刮板施工",
      "desc": "每道約 0.4–0.6 kg/m²；30 分鐘表乾。"
     }
    ],
    "value": "KD-803 決定球場腳感的平整與舒適。搭配完整的 KD 系統（底漆、整平層、中塗、面漆），業主可由單一供應商取得整套構造。",
    "lede": "TOUCHSTONE MIDDLE KOTE KD-803 為單液型水性塗料，作為運動場地系統的中間（緩衝）層，具耐候性，並與整平層良好附著。"
   },
   "SP-168": {
    "pillars": [
     {
      "title": "無形撥水",
      "desc": "甲基矽酸鉀滲入基材，使水珠滾落而不形成塗膜。"
     },
     {
      "title": "基材保持透氣",
      "desc": "水氣仍可排出，有助於防止發霉。"
     },
     {
      "title": "用量低",
      "desc": "加水稀釋；每桶 18 kg 依基材吸水性可處理 22–120 m²，作為塗料添加劑則用 0.1–0.2 %。"
     }
    ],
    "value": "SP-168 是屋瓦、混凝土、石膏與水泥質表面的低成本處理方式，可降低吸水、減少沾塵並降低清潔頻率。作為添加劑時，也能提升低 VOC 內牆塗料的耐水性。",
    "lede": "SP-168 為水性滲透型防水劑，可在基材內形成看不見的撥水層，減少風化與發霉；亦可取代傳統 pH 調整劑用於水性塗料。"
   },
   "UT-100": {
    "pillars": [
     {
      "title": "橋接細微裂縫",
      "desc": "伸長率 ≥ 250 %，塗膜可隨磁磚、粉光層或面材下方的基材變形而伸縮。"
     },
     {
      "title": "透氣、水性",
      "desc": "壓克力塗膜可讓混凝土中的水氣排出；施工時無氣味。"
     },
     {
      "title": "兩道即完成",
      "desc": "單液型，先上 UT-202 底漆，再以滾筒或刷子施作兩道，每道約 0.8 kg/m²。"
     }
    ],
    "value": "UT-100 適用於浴室、廚房、洗衣間等室內或有覆蓋的混凝土部位，在鋪磚或完成面施工前形成防水層。水性、施工時無氣味，使用中的建築也能在少干擾下施工。本品不適用於長期曝露於日曬雨淋的表面。",
    "spine_subject": "室內濕區與有覆蓋部位，用於磁磚及面材之下"
   },
   "UT-100F": {
    "pillars": [
     {
      "title": "用於磁磚與面材之下",
      "desc": "銀灰色彈性中塗層，適用於浴室、濕區、室內花臺與樓板冷縫。"
     },
     {
      "title": "可厚塗",
      "desc": "膏狀稠度，刷或滾一次即可達到較厚塗膜。"
     },
     {
      "title": "水性",
      "desc": "單液型、無毒、無氣味；施作於一至兩道水性底漆之上。"
     }
    ],
    "value": "磁磚鋪設後才發現濕區漏水，修繕成本很高。UT-100F 在面材下形成連續的彈性層，接縫與落水頭處也一併包覆；水性配方適合在有住戶的公寓中施工。本品用於室內或有面材保護的部位，不適用於曝露於日曬雨淋的表面。",
    "lede": "UT-100F 為單液型彈性中塗層，由壓克力聚合物、粉料與添加劑組成，兼具彈性、附著力與防水性，適用於濕區混凝土及面材下方。",
    "spine_subject": "浴室與濕區，用於磁磚及面材之下"
   },
   "UT-202": {
    "pillars": [
     {
      "title": "提升黏結",
      "desc": "改質乳液，提升水泥砂漿、粉刷層與整體粉光層的附著力。"
     },
     {
      "title": "減少收縮裂縫",
      "desc": "加入拌合料中可減少收縮，並提高抗拉強度與耐水性。"
     },
     {
      "title": "系統用底漆",
      "desc": "亦作為 UT-100、UT-1006 及 KD 運動場地系統的底漆。"
     }
    ],
    "value": "少量添加 UT-202 即可提升水泥質修補與粉刷層的耐久性，減少空心或龜裂造成的返修。水性配方，現場搬運與存放都很方便。"
   },
   "UT-202M": {
    "pillars": [
     {
      "title": "滲透型底漆",
      "desc": "水性底漆滲入混凝土、粉刷層與纖維水泥板，固結表面。"
     },
     {
      "title": "提升附著力",
      "desc": "為多孔礦物基材上的防水與裝飾塗料提供一致的基層。"
     },
     {
      "title": "低氣味、乾燥快",
      "desc": "25 °C 下 1–2 小時乾燥；滾、刷或噴塗，每道 0.1–0.2 kg/m²。"
     }
    ],
    "value": "使用相匹配的底漆，可減少多孔基材上的剝落與色澤不均。低 VOC、低氣味，適用於室內與使用中的建築。"
   },
   "UT-204": {
    "pillars": [
     {
      "title": "撥水撥油",
      "desc": "滲透型矽烷–矽氧烷處理劑，降低礦物表面的吸水率與油污滲染。"
     },
     {
      "title": "保持原貌",
      "desc": "不成膜且透氣，立面外觀不變，基材仍可呼吸。"
     },
     {
      "title": "濃縮型",
      "desc": "約以 1 : 10–16 加水稀釋；7 天後達完整性能。非 ADR 危險品運輸。"
     }
    ],
    "value": "UT-204 可減少藻類、黑色流痕及氯離子滲入混凝土，幫助業主讓立面、石材與磚牆保持更久的潔淨。濃縮供貨可降低運輸體積；刷、滾或 HVLP 噴塗皆可，新建與維護工程都適用。",
    "lede": "UT-204 為多孔礦物基材用的撥水撥油處理劑，滲入表面毛細孔形成透氣網絡，可降低吸水、污染與生物附著，且不改變基材外觀。"
   },
   "UT-211SF": {
    "pillars": [
     {
      "title": "止住活水滲漏",
      "desc": "遇水約 20 秒開始反應、約 2 分鐘反應完成，封堵含水的裂縫與空隙。"
     },
     {
      "title": "單液型",
      "desc": "無需混合；保持乾燥時可持續施工，並可加入最多約 5 % 的促進劑加速反應。"
     },
     {
      "title": "較安全的處理",
      "desc": "無溶劑、不含鄰苯二甲酸酯、不燃，運輸屬非 ADR 危險品。"
     }
    ],
    "value": "UT-211SF 讓維修團隊能對地下室、隧道與基坑的湧水迅速做出第一時間處置。如技術資料表所述，通常先以其預先止水，再以 UT-230 等長效密封樹脂於乾燥條件下完成永久修補。"
   },
   "UT-233": {
    "pillars": [
     {
      "title": "保留原有外觀",
      "desc": "透明、不黃變的塗膜，保護磁磚、石材與裝飾混凝土而不改變外觀。"
     },
     {
      "title": "水性",
      "desc": "低 VOC、無毒；25 °C 約 1 小時乾燥。"
     },
     {
      "title": "塗佈效率高",
      "desc": "滾塗或噴塗每道 0.15–0.2 kg/m²；每桶 18 kg 可施作 90–120 m²。"
     }
    ],
    "value": "UT-233 讓業主無需拆除面材或改變設計，即可為立面與磁磚表面提供防水保護，省去重新貼磚的費用與干擾。"
   },
   "UT-302": {
    "pillars": [
     {
      "title": "高伸長率",
      "desc": "≥ 800 %（ASTM D412），防水膜可隨基材位移並橋接裂縫。"
     },
     {
      "title": "全面黏結",
      "desc": "直接黏著於混凝土，限制水分在防水膜下方竄流。"
     },
     {
      "title": "冷施工",
      "desc": "無需噴燈或加熱；以刷、滾或鏝刀施作兩道，約 1.0–1.5 kg/m²。"
     }
    ],
    "value": "UT-302 適用於屋頂、花臺、裙樓樓板與地下外牆等需要強韌彈性瀝青防水膜的部位。冷施工可避免動火作業及其火災風險。"
   },
   "UT-501": {
    "pillars": [
     {
      "title": "可橋接裂縫的彈性",
      "desc": "伸長率 ≥ 300 %、抗拉強度 ≥ 12 kgf/cm²（ASTM D412），防水膜可隨結構伸縮。"
     },
     {
      "title": "無接縫、無溶劑",
      "desc": "冷施工、100 % 固含量；流平成連續塗膜，沒有搭接與接縫，可耐積水。"
     },
     {
      "title": "系統搭配",
      "desc": "以 DT-004 打底，外露時以 DT-003A 為面漆；提供四種顏色。"
     }
    ],
    "value": "UT-501 涵蓋屋頂、濕區、陽臺、花臺與地下室，一種產品、一組班底即可處理建築大部分的防水工程。可使用時間至少 1 小時，有充足時間仔細處理落水頭、立面收邊與穿管等細部。"
   },
   "UT-501-15": {
    "pillars": [
     {
      "title": "具彈性的基層",
      "desc": "彈性 PU 中塗層（Shore A 64），讓球場與跑道有一致的腳感。"
     },
     {
      "title": "強韌而有彈性",
      "desc": "抗拉 41 kgf/cm²、抗撕裂 20 kgf/cm、伸長率大於 300 %（ASTM D412 / D624）。"
     },
     {
      "title": "低 VOC、無溶劑",
      "desc": "施工時無氣味，適用於學校、幼兒園與室內體育館。"
     }
    ],
    "value": "UT-501-15 一層兼具防水與緩衝，保護球場下方的樓板，同時提供平整的運動表面。以鏝刀施作於 DT-004 底漆上，並以 DT-003A 作為面層。"
   },
   "UT-501G": {
    "pillars": [
     {
      "title": "綠建材標章",
      "desc": "環保無溶劑 PU 防水膜，適用於有綠建築要求的工程。"
     },
     {
      "title": "厚實的彈性塗膜",
      "desc": "伸長率 ≥ 200 %（ASTM D412）；高黏度，一次即可塗出厚膜。"
     },
     {
      "title": "無接縫、冷施工",
      "desc": "於 DT-004 底漆上形成可耐積水的連續防水膜。"
     }
    ],
    "value": "UT-501G 保留熟悉的 PU 施工方式，同時支援綠建築目標，設計單位不必更改細部或工班，即有助於符合認證要求。適用於陽臺、浴室、花臺與屋頂。"
   },
   "UT-501U": {
    "pillars": [
     {
      "title": "免面漆可外露",
      "desc": "脂肪族化學結構，日照下不易黃變，防水膜可直接外露。"
     },
     {
      "title": "彈性、無接縫",
      "desc": "伸長率 ≥ 300 %（ASTM D412），可橋接裂縫；冷施工、無溶劑。"
     },
     {
      "title": "減少施工工序",
      "desc": "只需底漆與防水膜，不必另上保護面漆；可使用時間 ≥ 45 分鐘。"
     }
    ],
    "value": "省去面漆工序，UT-501U 可縮短外露屋頂、露臺與裙樓平臺的工期，也少一層需要維護的塗層。提供灰、綠、白三色，適用於走道與顯眼的屋頂區域。"
   },
   "UT-511": {
    "pillars": [
     {
      "title": "快速恢復使用",
      "desc": "膠化時間 ≤ 15 秒；約 15 分鐘可步行，30 分鐘可輕度通行，4 小時後可承受工業通行。"
     },
     {
      "title": "強韌而有彈性",
      "desc": "抗拉 ≥ 170 kgf/cm²、伸長率 ≥ 350 %、抗撕裂 ≥ 70 kgf/cm（ASTM D412 / D624）。"
     },
     {
      "title": "100 % 固含量、零 VOC",
      "desc": "以噴塗施作，每層 2–3 mm，硬化過程不受濕度影響。"
     }
    ],
    "value": "UT-511 用於必須承受磨耗、衝擊與化學品的襯裡，例如水槽、渠道、二次圍阻區、甲板與重載地面。快速硬化可縮短停機時間；施工需雙液噴塗設備與受過訓練的施工人員。",
    "lede": "Touchstone UT-511 為雙液型、100 % 固含量、零 VOC 的芳香族聚脲彈性體，硬化快速，硬化時不受濕度影響，具高機械強度、耐化學性、水密性與熱穩定性。"
   },
   "UT-1006": {
    "pillars": [
     {
      "title": "高伸長率",
      "desc": "≥ 400 %，抗拉強度 6.5 MPa（ASTM D412），塗膜可橋接牆面與屋頂裂縫。"
     },
     {
      "title": "耐候",
      "desc": "戶外不易起泡、龜裂或剝落，並可延緩混凝土中性化。"
     },
     {
      "title": "施工容易",
      "desc": "單液型；以 UT-202 打底後施作兩道原液，合計 0.5–0.7 kg/m²。"
     }
    ],
    "value": "UT-1006 以單一水性產品保護 RC 牆、擋土結構與屋頂，包括金屬浪板與纖維水泥板。抗中性化效果有助於防止混凝土剝落，支持立面的長期耐久性。"
   },
   "UT-1006I": {
    "pillars": [
     {
      "title": "反射日射熱",
      "desc": "反射型壓克力塗料，降低屋面溫度與室內的冷氣負荷。"
     },
     {
      "title": "同一塗層兼具防水",
      "desc": "彈性塗膜（伸長率 ≥ 250 %）在反射熱能的同時封閉屋面防止漏水。"
     },
     {
      "title": "適用多種屋面",
      "desc": "混凝土、彩色鋼板與石綿瓦屋面；施作 2–3 道，每道約 0.8 kg/m²。"
     }
    ],
    "value": "UT-1006I 結合防水與日射反射，工廠與倉庫屋頂一次維修即可同時改善漏水與室內悶熱。實際降溫幅度依顏色、日照條件與屋面構造而定。"
   },
   "UT-1022M": {
    "pillars": [
     {
      "title": "止住高壓水流",
      "desc": "疏水性 MDI 系樹脂，遇水發泡膨脹至 20–26 倍體積。"
     },
     {
      "title": "不收縮",
      "desc": "100 % 固含量、無溶劑；結構乾燥後，硬化發泡體不會收縮。"
     },
     {
      "title": "可由內側施工",
      "desc": "經由灌注針頭自背水面灌注，亦可於水下泵送。"
     }
    ],
    "value": "UT-1022M 讓業主無需開挖外側，即可止住地下室、隧道與擋土牆的滲水。初期反應 30–45 秒、3–5 分鐘完全膨脹，施工人員可掌控灌注過程。"
   },
   "UT-1022T": {
    "pillars": [
     {
      "title": "密封潮濕與含水裂縫",
      "desc": "親水性 PU 樹脂遇水反應，硬化成強韌而有彈性的橡膠體。"
     },
     {
      "title": "滲入細微裂縫",
      "desc": "黏度 150–400 cP，可良好滲入細窄裂縫。"
     },
     {
      "title": "膨脹可控",
      "desc": "膨脹 1–3 倍，填滿裂縫而不會產生新的裂縫。"
     }
    ],
    "value": "UT-1022T 可密封混凝土中乾燥、潮濕或含水的裂縫，並可由背水面灌注。膨脹率有限，適用於較需要緻密、彈性密封，而非高發泡體的部位。"
   },
   "UT-1124": {
    "pillars": [
     {
      "title": "看不見的保護",
      "desc": "透明凝膠，既有磁磚與填縫外觀不變。"
     },
     {
      "title": "封閉填縫",
      "desc": "滲入填縫，這是磁磚濕區最常見的漏水路徑。"
     },
     {
      "title": "免底漆",
      "desc": "單液型、水性、低氣味；不需底漆即可刷或滾塗。"
     }
    ],
    "value": "UT-1124 讓業主無需拆除磁磚即可處理浴室與廚房漏水，免去拆除、廢棄物與停用時間。適用於公寓、飯店等需要快速、安靜施工的使用中建築。"
   },
   "UT-1490": {
    "pillars": [
     {
      "title": "降低滑倒風險",
      "desc": "提高潮濕磁磚與石材的動摩擦係數。"
     },
     {
      "title": "透明處理",
      "desc": "保留地面原有的色澤與花紋。"
     },
     {
      "title": "清潔更容易",
      "desc": "具防污效果；建議每 1–2 年重新施作，納入日常維護。"
     }
    ],
    "value": "對飯店、醫院、泳池與廚房而言，UT-1490 能以低干擾方式降低既有地面的滑倒風險，30–60 分鐘硬化，無需重新貼磚。防滑性能應於現場依當地要求的標準驗證。"
   },
   "UT-3051": {
    "pillars": [
     {
      "title": "透明覆蓋磁磚",
      "desc": "透明聚脲面塗，為磁磚與石材防水並保留原有質感。"
     },
     {
      "title": "強韌而有彈性",
      "desc": "耐衝擊與伸長性能，讓塗膜能承受位移與日常使用。"
     },
     {
      "title": "快乾",
      "desc": "數分鐘即可指觸乾燥；低氣味，適合使用中的廚房與浴室。"
     }
    ],
    "value": "UT-3051 為物業管理者提供快速、非破壞性的方式，阻止水分經由磁磚表面滲漏，廚房與浴室可在最短停用時間內恢復使用。",
    "lede": "Touchstone UT-3051 為透明聚脲防水面塗，用於廚房與浴室的磁磚與石材，耐候、耐磨，並與磁磚附著良好。"
   },
   "WP-714": {
    "pillars": [
     {
      "title": "呈現木紋",
      "desc": "半透明金屬氧化物顏料上色，同時保留天然木紋。"
     },
     {
      "title": "耐候測試",
      "desc": "依 CNS 11607 促進耐候 60 小時與戶外曝露 200 小時，均無異常。"
     },
     {
      "title": "潔淨配方",
      "desc": "水性；甲醛、八大重金屬、多環芳香烴與六價鉻均未檢出。"
     }
    ],
    "value": "WP-714 以容易施工、易於重塗的水性系統，保護木屋、平臺、欄杆與遮陽棚免受水分、紫外線與龜裂影響。其檢測結果為業主與設計者提供有據可查的健康與耐久數據。"
   },
   "UT-230": {
    "marketing_title": "永久裂縫密封用的彈性樹脂",
    "pillars": [
     {
      "title": "100 % 固含量",
      "desc": "無溶劑或水分揮發，硬化後樹脂緻密、不收縮。"
     },
     {
      "title": "低黏度",
      "desc": "A / B 劑 260 / 150 cP，可在低泵壓下流入細微裂縫。"
     },
     {
      "title": "硬化後具柔韌性",
      "desc": "伸長率 ≥ 70 %、水密性 ≥ 2 bar，密封體可隨裂縫位移。"
     }
    ],
    "value": "UT-230 用於混凝土與砌體修補的長效密封，常在止住活水滲漏之後施作。體積比 1 : 1 混合，可搭配單液或雙液灌注機；運輸屬非 ADR 危險品，簡化運送與倉儲。"
   }
  },
  "ja": {
   "DT-003A": {
    "pillars": [
     {
      "title": "色あせしにくい仕上げ",
      "desc": "黄変しにくいポリウレタン上塗りで、屋外でも光沢と色を保ちます。"
     },
     {
      "title": "下地の系を保護",
      "desc": "硬く継ぎ目のない塗膜が、PU・ポリウレア防水層やスポーツ床を摩耗・衝撃・薬品から守ります。"
     },
     {
      "title": "施工が簡単",
      "desc": "重量比 1 : 1 で混合。吹付・刷毛・ローラーで 1 回 0.15–0.25 kg/m²、通常 2 回塗り。"
     }
    ],
    "value": "DT-003A を最終層とすることで、紫外線・摩耗・清掃による負荷を下層の防水膜から引き受け、露出防水やスポーツ床システムの耐用期間を延ばします。25 °C で 3–4 時間で指触乾燥するため、塗り重ね工程を計画しやすくなります。",
    "lede": "DT-003A は 2 液型のイソシアネート硬化ポリウレタン上塗りです。黄変しにくく、光沢と色を保ち、耐薬品性・耐摩耗性・耐衝撃性を備えます。屋外にさらされるコンクリートや金属で、所定のプライマーや防水膜の上の保護層として使用します。"
   },
   "DT-004": {
    "pillars": [
     {
      "title": "PU 系の密着層",
      "desc": "低粘度（32–38 cP）で多孔質のコンクリート・組積・鋼・木部に浸透し、PU・ポリウレア層を定着させます。"
     },
     {
      "title": "早い塗り重ね",
      "desc": "25 °C で 30–60 分で指触乾燥、約 2 時間で硬化。同日に防水層へ進めます。"
     },
     {
      "title": "そのまま使用",
      "desc": "1 液型で希釈不要。下地の吸込みに応じ刷毛・ローラー・吹付で 0.2–0.4 kg/m²。"
     }
    ],
    "value": "防水膜の性能は下地との付着で決まります。DT-004 は PU・ポリウレア防水膜に均一で確かな下地（コンクリート付着強さ 20 kgf/cm² 超）を与え、屋上や水まわりでの膨れ・はく離のリスクを長期にわたり低減します。",
    "lede": "DT-004 は 1 液型・低粘度のそのまま使えるプライマーで、ポリウレタンシーリング材や塗料をコンクリート、鋼、組積、木部などの多孔質下地に定着させます。"
   },
   "EP-700": {
    "pillars": [
     {
      "title": "浸透してシール",
      "desc": "低粘度エポキシがコンクリートに浸透し、表面の粉じんを固め、細孔を閉じて床塗装の下地をつくります。"
     },
     {
      "title": "シリーズ共通のプライマー",
      "desc": "Touchstone のエポキシ・PU 床システム、エポキシモルタル、セルフレベリング層に対応。"
     },
     {
      "title": "1 : 1 の簡単混合",
      "desc": "ローラー・刷毛・エアスプレーで 2 回 0.3–0.5 kg/m²。28 °C で可使時間約 30 分。"
     }
    ],
    "value": "下地がしっかりシール・接着されていることが、樹脂床のはく離や膨れを防ぎます。EP-700 は中性化防止・耐薬品防護システムの一部でもあり、下地含水率が 5 % を超える場合は、技術資料のとおり EP-703 を防湿層として併用します。",
    "lede": "TOUCHSTONE EPO PRIMER EP-700 は 2 液型の溶剤系エポキシプライマーで、コンクリートに浸透してシールします。エポキシ・PU 床塗装の健全な下地となり、中性化防止・耐薬品防護システムの一部も担います。"
   },
   "EP-700NS": {
    "pillars": [
     {
      "title": "グリーンラベル・無溶剤",
      "desc": "グリーンラベル認証の無溶剤エポキシプライマー。使用中の建物や閉鎖空間に適します。"
     },
     {
      "title": "深い浸透",
      "desc": "低粘度でコンクリートに浸透し表面をシール。エポキシ・PU 床の接着プライマーとして機能します。"
     },
     {
      "title": "長い可使時間",
      "desc": "3 : 1 混合で可使時間 8 時間以上。広い面積でも余裕をもって施工できます。0.2–0.3 kg/m²。"
     }
    ],
    "value": "室内空気質やグリーンビルディングの要件がある工事でも、一般の床と同じ下塗り工程をそのまま採用でき、現場に溶剤臭もありません。耐酸・耐アルカリ性は食品・医療・軽工業の床に適しています。"
   },
   "EP-703": {
    "pillars": [
     {
      "title": "高い圧縮強度",
      "desc": "石英補強モルタルとして ≥ 700 kgf/cm²（ASTM D695）。機械基礎・柱脚・高摩耗床に。"
     },
     {
      "title": "新旧コンクリートの接着",
      "desc": "砂を加えずに用い、既存と新設コンクリートの接着剤として 0.3–0.4 kg/m²。"
     },
     {
      "title": "グリーンラベル・無溶剤",
      "desc": "けい砂と 1 : 4〜1 : 10 で配合し、不陸調整・アンカー・防湿層に使用します。"
     }
    ],
    "value": "一つの樹脂でアンカー、不陸調整、防湿、エッジ補修など複数の作業をまかなえるため、調達と現場管理が簡素になります。明示された強度値（圧縮 ≥ 700、曲げ ≥ 800 kgf/cm²）は設計の根拠になります。",
    "lede": "TOUCHSTONE EPO GROUT EP-703 はグリーンラベル認証のエポキシグラウトで、けい砂と混ぜて石英補強モルタルとして使います。防湿層や、新旧コンクリートの接着剤としても使用します。"
   },
   "EP-703-8": {
    "pillars": [
     {
      "title": "セルフレベリングモルタル",
      "desc": "石英補強エポキシが平滑に流れ広がります。2.0 kg/m² で厚さ約 2 mm。"
     },
     {
      "title": "防湿下地層",
      "desc": "床仕上げの下に緻密な樹脂層をつくり、摩耗や薬品で傷んだ床を平滑にします。"
     },
     {
      "title": "扱いやすい施工",
      "desc": "2 : 1 で混合し、けい砂を 1 : 1.5 で加え、くし目ごてで敷き均しスパイクローラーで仕上げ。"
     }
    ],
    "value": "EP-703-8 は新しい床塗装の前に平滑で健全な下地を回復し、旧い損傷が表面に現れることなく仕上げが所定の性能を発揮できるようにします。ジャンカの充填や目地端部の補修にも使え、現場の材料点数を減らせます。"
   },
   "EP-706H": {
    "pillars": [
     {
      "title": "重金属を含まない",
      "desc": "重金属を含まない配合で、飲料水タンクや食品接触タンク向けに設計。"
     },
     {
      "title": "無溶剤・透明",
      "desc": "固形分 100 % のエポキシで透明かつ耐久性のある塗膜を形成。密閉タンク内で溶剤を放出しません。"
     },
     {
      "title": "補強ライニング",
      "desc": "ガラスマットとともにコンクリート・鋼に施工。2 : 1 混合、25 °C で 100 g あたり可使時間 30 分。"
     }
    ],
    "value": "水道事業者、病院、食品工場向けに、飲料水用途と酸・アルカリ・摩耗に対応したライニングを提供します。技術資料では注水前の完全硬化を求めています。飲料水に関する認可は、各工事の所在地で確認してください。",
    "lede": "EP-706H は重金属を含まない透明・無溶剤のエポキシ塗料です。飲料水タンクや食品接触タンク向けに設計され、水・酸・アルカリに耐えます。"
   },
   "EP-708": {
    "pillars": [
     {
      "title": "高強度",
      "desc": "硬化後、圧縮 ≥ 45 MPa、曲げ ≥ 20 MPa、引張 ≥ 8 MPa。"
     },
     {
      "title": "壁面・上向きにも",
      "desc": "ペースト状で、壁・角・天井面でもだれにくい。"
     },
     {
      "title": "多様な下地",
      "desc": "コンクリート・鋼・木部を補修・接着。EP-700 プライマー上にこて・へらで施工。"
     }
    ],
    "value": "欠けた角、目地、柱脚、ひび割れを一つの材料で補修でき、型枠なしで早期に供用へ戻せます。収縮が抑えられ下地と密着を保つため、荷重を受ける補修部位で特に重要です。"
   },
   "EP-3041": {
    "pillars": [
     {
      "title": "継ぎ目がなく清掃しやすい",
      "desc": "セルフレベリングエポキシ（厚さ 1 mm あたり約 1.2 kg/m²）で、目地のない光沢床をつくり、水洗いも容易。"
     },
     {
      "title": "油・薬品に強い",
      "desc": "水、油、工場・厨房・作業場で一般的な薬品の飛散に耐えます。"
     },
     {
      "title": "耐摩耗",
      "desc": "固形分 70 % 超の厚膜で硬く、軽工業の通行に対応。"
     }
    ],
    "value": "EP-3041 は生産・食品エリアに防じん・衛生的な床を提供し、日常清掃を支え、改修間のメンテナンスを減らします。EP-700 プライマー上に、流し込み・敷き均し・ローラー脱泡の一連の工程で施工します。"
   },
   "EP-3046": {
    "pillars": [
     {
      "title": "無溶剤・低臭",
      "desc": "グリーンビルディング基準に適合するエポキシ床。溶剤臭を避けたい病院・学校・食品施設に。"
     },
     {
      "title": "継ぎ目のない衛生的な床",
      "desc": "平滑で高光沢な床に流れ広がり、汚れや水がたまる目地がありません。"
     },
     {
      "title": "こぼれに強い",
      "desc": "油・水・一般的な薬品の飛散に耐えます。厚さ 1 mm あたり約 1.2 kg/m²。"
     }
    ],
    "value": "クリーンルーム、厨房、病棟など、床の衛生と室内空気質の両方が重要な場所で採用されています。6 : 1 のセットと流し込み・ローラー仕上げの工法で、施工者にとっても扱いやすい製品です。",
    "lede": "TOUCHSTONE EPO-COAT EP-3046 は、グリーンビルディング基準に適合する 2 液型無溶剤エポキシ床塗料で、平滑で継ぎ目がなく耐薬品性のある床をつくります。"
   },
   "EP-6100": {
    "pillars": [
     {
      "title": "薄膜で保護",
      "desc": "高固形分エポキシを刷毛・ローラーで 1 回 0.3–0.5 kg/m²。継ぎ目のない光沢仕上げ。"
     },
     {
      "title": "高い隠ぺい力",
      "desc": "下地を均一に覆い、摩耗や補修跡のある床の改修に役立ちます。"
     },
     {
      "title": "耐薬品性",
      "desc": "一般的な薬品に耐え、厨房・工場・廊下でも清掃が容易です。"
     }
    ],
    "value": "厚いセルフレベリング層を必要としない場合に、コンクリート床を保護・リフレッシュする経済的な方法です。6 : 1 のセットで可使時間約 40 分、少人数で区画ごとに施工できます。"
   },
   "KD-802": {
    "pillars": [
     {
      "title": "色が長持ち",
      "desc": "水性アクリル上塗りで、屋外コートでも日射による色の劣化を抑えます。"
     },
     {
      "title": "弾性と耐摩耗",
      "desc": "伸び 85 %、引張強さ 76 kgf/cm²（ASTM D412）で、割れや摩耗に強い。"
     },
     {
      "title": "1 液型",
      "desc": "かくはん後ローラーで 2 回、1 回約 0.2–0.4 kg/m²。表面乾燥 30 分。"
     }
    ],
    "value": "KD-802 は KD スポーツコートシステムのプレー面として、コートの色・耐摩耗性・外観を決めます。水性で無毒なため学校や地域のコート、遊び場に適し、改修時の塗り替えも簡単です。"
   },
   "KD-803": {
    "pillars": [
     {
      "title": "クッション層",
      "desc": "1 液型の水性中塗りで、スポーツコートシステムの厚みを構成します。"
     },
     {
      "title": "システムをつなぐ",
      "desc": "KD-805 不陸調整層に密着し、KD-802 上塗りの下地になります。"
     },
     {
      "title": "こて・スクイージー施工",
      "desc": "1 回約 0.4–0.6 kg/m²。表面乾燥 30 分。"
     }
    ],
    "value": "KD-803 はコートの平坦さと足ざわりを左右します。プライマー、不陸調整、中塗り、上塗りからなる KD システム一式で使用すれば、発注者は構成全体を一社から調達できます。",
    "lede": "TOUCHSTONE MIDDLE KOTE KD-803 は、スポーツコートシステムの中間（クッション）層として用いる 1 液型の水性塗料です。耐候性があり、不陸調整層によく密着します。"
   },
   "SP-168": {
    "pillars": [
     {
      "title": "見えない撥水",
      "desc": "メチルシリコン酸カリウムが下地に浸透し、塗膜をつくらずに水をはじきます。"
     },
     {
      "title": "下地は呼吸を保つ",
      "desc": "水蒸気は透過するため、かびの発生防止に役立ちます。"
     },
     {
      "title": "少ない使用量",
      "desc": "水で希釈。18 kg 1 缶で下地の吸込みに応じ 22–120 m²、塗料添加剤としては 0.1–0.2 %。"
     }
    ],
    "value": "SP-168 は瓦、コンクリート、石こう、セメント系表面の吸水、ほこりの付着、清掃頻度を減らす低コストの処理です。添加剤としては低 VOC 内装塗料の耐水性も高めます。",
    "lede": "SP-168 は水性の浸透型防水剤で、下地内部に見えない撥水層をつくり、風化やかびの発生を抑えます。水性塗料では従来の pH 調整剤の代わりにも使えます。"
   },
   "UT-100": {
    "pillars": [
     {
      "title": "微細なひび割れに追従",
      "desc": "伸び ≥ 250 % で、タイル・モルタル・仕上げ材の下の下地の動きに塗膜が追従します。"
     },
     {
      "title": "透湿性・水性",
      "desc": "アクリル塗膜がコンクリート中の水蒸気を逃がします。施工中のにおいもありません。"
     },
     {
      "title": "2 回塗りの簡単な工程",
      "desc": "1 液型。UT-202 プライマーの上にローラー・刷毛で 2 回、1 回約 0.8 kg/m²。"
     }
    ],
    "value": "UT-100 は、浴室、キッチン、洗濯室など屋内または屋根のあるコンクリート部位で、タイル張りや仕上げの前に防水層をつくる実用的な選択肢です。水性で施工中のにおいがないため、使用中の建物でも影響を抑えて施工できます。日射や雨に直接さらされる面には使用しません。",
    "spine_subject": "屋内の水まわり・屋根のある部位、タイル・仕上げ材の下に"
   },
   "UT-100F": {
    "pillars": [
     {
      "title": "タイル・仕上げの下に",
      "desc": "シルバーグレーの弾性中塗り。浴室、水まわり、屋内プランター、床の打継ぎに。"
     },
     {
      "title": "厚塗り可能",
      "desc": "ペースト状で、刷毛・ローラー 1 回で厚い塗膜が得られます。"
     },
     {
      "title": "水性",
      "desc": "1 液型、無毒・無臭。水性プライマー 1〜2 回の上に施工します。"
     }
    ],
    "value": "タイル張り後に水まわりの漏水が見つかると、補修費用は大きくなります。UT-100F は仕上げ材の下に、目地や排水口まわりも含めた連続した弾性層をつくり、水性配合のため居住中の集合住宅でも施工できます。屋内または仕上げ材で保護される部位に用い、風雨にさらされる面には使用しません。",
    "lede": "UT-100F は、アクリルポリマー、粉体、添加剤からなる 1 液型の弾性中塗りです。弾性、付着性、防水性を備え、水まわりのコンクリートや仕上げ材の下に用います。",
    "spine_subject": "浴室・水まわり、タイル・仕上げ材の下に"
   },
   "UT-202": {
    "pillars": [
     {
      "title": "付着の向上",
      "desc": "変性エマルションで、セメントモルタル、左官、床モルタルの付着性を高めます。"
     },
     {
      "title": "収縮ひび割れを抑制",
      "desc": "練り混ぜに加えることで収縮を抑え、引張強さと耐水性を高めます。"
     },
     {
      "title": "システム用プライマー",
      "desc": "UT-100、UT-1006、KD スポーツコートシステムのプライマーにも使用します。"
     }
    ],
    "value": "UT-202 を少量加えるだけで、セメント系補修や左官仕上げの耐久性が高まり、浮きやひび割れによる手直しを減らせます。水性のため、現場での取り扱いや保管も容易です。"
   },
   "UT-202M": {
    "pillars": [
     {
      "title": "浸透型プライマー",
      "desc": "水性プライマーがコンクリート、左官面、繊維セメント板に浸透し、表面を固めます。"
     },
     {
      "title": "付着を向上",
      "desc": "多孔質の無機下地で、防水材や意匠塗料に均一な下地を与えます。"
     },
     {
      "title": "低臭・速乾",
      "desc": "25 °C で 1–2 時間乾燥。ローラー・刷毛・吹付で 1 回 0.1–0.2 kg/m²。"
     }
    ],
    "value": "適合したプライマーを使うことで、多孔質下地でのはく離や仕上がりのむらを減らせます。低 VOC・低臭のため、室内や使用中の建物にも適しています。"
   },
   "UT-204": {
    "pillars": [
     {
      "title": "撥水・撥油",
      "desc": "浸透型シラン・シロキサン処理で、無機質表面の吸水と油じみを抑えます。"
     },
     {
      "title": "素材の外観を保つ",
      "desc": "造膜せず透湿性があるため、外装の見た目を変えず、下地も呼吸できます。"
     },
     {
      "title": "濃縮タイプ",
      "desc": "水で約 1 : 10–16 に希釈。7 日後に本来の性能。ADR 対象外で輸送できます。"
     }
    ],
    "value": "UT-204 は藻、黒い雨だれ、コンクリートへの塩化物の浸入を抑え、外壁・石材・れんがをより長くきれいに保ちます。濃縮品のため輸送量を減らせ、刷毛・ローラー・HVLP 吹付で新築にも改修にも対応します。",
    "lede": "UT-204 は多孔質の無機下地用の撥水・撥油処理剤です。表面の毛細孔に浸透して透湿性のある網目をつくり、吸水、汚れ、生物付着を抑えながら、下地の外観を変えません。"
   },
   "UT-211SF": {
    "pillars": [
     {
      "title": "湧水を止める",
      "desc": "水と接して約 20 秒で反応を始め約 2 分で完了し、含水したひび割れや空隙を閉塞します。"
     },
     {
      "title": "1 液型",
      "desc": "混合不要。乾燥状態では作業性を保ち、約 5 % までの促進剤で反応を早められます。"
     },
     {
      "title": "扱いやすさ",
      "desc": "無溶剤、フタル酸エステル不使用、不燃。ADR 対象外で輸送できます。"
     }
    ],
    "value": "UT-211SF は、地下室・トンネル・ピットの流水に対する迅速な一次対応を可能にします。技術資料にあるとおり、UT-230 などの長期シール樹脂の前の一次止水として用いることで、恒久補修を乾いた状態で行えます。"
   },
   "UT-233": {
    "pillars": [
     {
      "title": "元の外観を保つ",
      "desc": "透明で黄変しにくい塗膜が、タイル・石材・意匠コンクリートの見た目を変えずに保護します。"
     },
     {
      "title": "水性",
      "desc": "低 VOC・無毒。25 °C で約 1 時間で乾燥。"
     },
     {
      "title": "効率のよい塗布量",
      "desc": "ローラー・吹付で 1 回 0.15–0.2 kg/m²。18 kg 1 缶で 90–120 m²。"
     }
    ],
    "value": "UT-233 なら、仕上げ材を撤去したり意匠を変えたりせずに外壁やタイル面を水から保護でき、張り替えにかかる費用と手間を避けられます。"
   },
   "UT-302": {
    "pillars": [
     {
      "title": "高い伸び",
      "desc": "≥ 800 %（ASTM D412）で、下地の動きに追従しひび割れを橋渡しします。"
     },
     {
      "title": "全面接着",
      "desc": "コンクリートに直接接着し、防水層の下を水が回り込むのを抑えます。"
     },
     {
      "title": "常温施工",
      "desc": "トーチや加熱は不要。刷毛・ローラー・こてで 2 回、約 1.0–1.5 kg/m²。"
     }
    ],
    "value": "UT-302 は屋上、プランター、ポディウムスラブ、地下外壁など、強じんで弾性のあるアスファルト系防水膜が求められる部位に適しています。常温施工のため、火気作業とその火災リスクを避けられます。"
   },
   "UT-501": {
    "pillars": [
     {
      "title": "ひび割れに追従する弾性",
      "desc": "伸び ≥ 300 %、引張強さ ≥ 12 kgf/cm²（ASTM D412）で、防水膜が構造の動きに追従します。"
     },
     {
      "title": "継ぎ目なし・無溶剤",
      "desc": "常温施工、固形分 100 %。重ねや継ぎ目のない連続塗膜になり、たまり水にも耐えます。"
     },
     {
      "title": "システムで構成",
      "desc": "DT-004 プライマーの上に施工し、露出部は DT-003A で上塗り。4 色を用意。"
     }
    ],
    "value": "UT-501 は屋上、水まわり、バルコニー、プランター、地下室に対応し、一つの製品と一つの施工班で建物の防水の大部分をまかなえます。可使時間 1 時間以上で、排水口、立上り、貫通部の納まりを丁寧に仕上げる時間があります。"
   },
   "UT-501-15": {
    "pillars": [
     {
      "title": "弾力のある下地層",
      "desc": "弾性 PU 中塗り（Shore A 64）で、コートやトラックに均一な足ざわりを与えます。"
     },
     {
      "title": "強く弾性がある",
      "desc": "引張 41 kgf/cm²、引裂 20 kgf/cm、伸び 300 % 超（ASTM D412 / D624）。"
     },
     {
      "title": "低 VOC・無溶剤",
      "desc": "施工中もにおいが少なく、学校・幼稚園・屋内体育館に適しています。"
     }
    ],
    "value": "UT-501-15 は一層で防水とクッション性を兼ね、コート下のスラブを保護しながら平坦なプレー面をつくります。DT-004 プライマー上にこてで施工し、DT-003A で仕上げます。"
   },
   "UT-501G": {
    "pillars": [
     {
      "title": "グリーンラベル認証",
      "desc": "環境に配慮した無溶剤 PU 防水膜。グリーンビルディング要件のある工事に。"
     },
     {
      "title": "厚く弾性のある塗膜",
      "desc": "伸び ≥ 200 %（ASTM D412）。高粘度のため 1 回で厚く塗れます。"
     },
     {
      "title": "継ぎ目なし・常温施工",
      "desc": "DT-004 プライマー上に、たまり水に耐える連続した防水膜を形成します。"
     }
    ],
    "value": "UT-501G は従来の PU と同じ施工方法のままグリーンビルディングの目標に対応でき、設計者は納まりや施工班を変えずに認証要件への対応を進められます。バルコニー、浴室、プランター、屋上に適しています。"
   },
   "UT-501U": {
    "pillars": [
     {
      "title": "トップコートなしで露出可",
      "desc": "脂肪族系の化学構造で日射による黄変を抑え、防水膜を露出のまま使用できます。"
     },
     {
      "title": "弾性・継ぎ目なし",
      "desc": "伸び ≥ 300 %（ASTM D412）でひび割れに追従。常温施工・無溶剤。"
     },
     {
      "title": "工程が少ない",
      "desc": "プライマーと防水膜のみで、保護用トップコートは不要。可使時間 ≥ 45 分。"
     }
    ],
    "value": "トップコート工程を省くことで、UT-501U は露出屋上、テラス、ポディウムデッキの工期を短縮し、維持管理する層も一つ減らします。グレー・グリーン・ホワイトがあり、通路や目に触れる屋上に適しています。"
   },
   "UT-511": {
    "pillars": [
     {
      "title": "早期の供用再開",
      "desc": "ゲル化 ≤ 15 秒。約 15 分で歩行、30 分で軽交通、4 時間で工業用の通行が可能。"
     },
     {
      "title": "強じんで弾性",
      "desc": "引張 ≥ 170 kgf/cm²、伸び ≥ 350 %、引裂 ≥ 70 kgf/cm（ASTM D412 / D624）。"
     },
     {
      "title": "固形分 100 %・VOC ゼロ",
      "desc": "吹付で 1 層 2–3 mm。硬化中の湿気の影響を受けにくい。"
     }
    ],
    "value": "UT-511 は、タンク、水路、二次封じ込め区画、デッキ、重通行床など、摩耗・衝撃・薬品にさらされるライニングに使用されます。速硬化で停止期間を短縮できます。施工には 2 液吹付機と訓練を受けた施工者が必要です。",
    "lede": "Touchstone UT-511 は 2 液型、固形分 100 %、VOC ゼロの芳香族ポリウレア弾性体です。硬化が速く、硬化中の湿気の影響を受けにくく、高い機械的強度、耐薬品性、水密性、熱安定性を備えます。"
   },
   "UT-1006": {
    "pillars": [
     {
      "title": "高い伸び",
      "desc": "≥ 400 %、引張強さ 6.5 MPa（ASTM D412）で、壁や屋根のひび割れを塗膜が橋渡しします。"
     },
     {
      "title": "耐候性",
      "desc": "屋外でも膨れ・割れ・はがれが起きにくく、コンクリートの中性化を遅らせます。"
     },
     {
      "title": "施工が簡単",
      "desc": "1 液型。UT-202 プライマーの上に原液で 2 回、合計 0.5–0.7 kg/m²。"
     }
    ],
    "value": "UT-1006 は一つの水性製品で、RC 壁、擁壁、屋根（金属板や繊維セメント板を含む）を保護します。中性化抑制効果はコンクリートの剥落防止に役立ち、外壁の長期耐久性を支えます。"
   },
   "UT-1006I": {
    "pillars": [
     {
      "title": "日射熱を反射",
      "desc": "反射型アクリル塗料で、屋根表面温度と室内の冷房負荷を下げます。"
     },
     {
      "title": "同じ塗膜で防水",
      "desc": "弾性塗膜（伸び ≥ 250 %）が熱を反射しながら屋根の漏水も防ぎます。"
     },
     {
      "title": "多様な屋根に対応",
      "desc": "コンクリート、カラー鋼板、石綿スレート屋根。2–3 回、1 回約 0.8 kg/m²。"
     }
    ],
    "value": "UT-1006I は防水と日射反射を兼ねるため、工場や倉庫の屋根で漏水と室内の暑さを一度の改修で改善できます。実際の温度低減効果は、色、日射条件、屋根の構成によって異なります。"
   },
   "UT-1022M": {
    "pillars": [
     {
      "title": "高圧の湧水を止める",
      "desc": "疎水性 MDI 系樹脂で、水と接すると 20–26 倍に発泡します。"
     },
     {
      "title": "収縮しない",
      "desc": "固形分 100 %・無溶剤。構造体が乾燥しても硬化した発泡体は収縮しません。"
     },
     {
      "title": "内側から施工",
      "desc": "背面側からパッカーを通して注入でき、水中でも圧送できます。"
     }
    ],
    "value": "UT-1022M なら、外側を掘削せずに地下室、トンネル、擁壁の漏水を止められます。初期反応 30–45 秒、3–5 分で発泡完了のため、注入中も施工者が状態を管理できます。"
   },
   "UT-1022T": {
    "pillars": [
     {
      "title": "湿潤・含水ひび割れをシール",
      "desc": "親水性 PU 樹脂が水と反応し、強じんで柔軟なゴム状に硬化します。"
     },
     {
      "title": "微細なひび割れに浸透",
      "desc": "粘度 150–400 cP で、狭いひび割れにもよく浸透します。"
     },
     {
      "title": "膨張を抑制",
      "desc": "膨張 1–3 倍で、新たなひび割れを生じさせずにひび割れを充填します。"
     }
    ],
    "value": "UT-1022T はコンクリートの乾燥・湿潤・含水したひび割れをシールし、背面側からも注入できます。膨張率が小さいため、高発泡体よりも緻密で柔軟なシールが望ましい部位に適しています。"
   },
   "UT-1124": {
    "pillars": [
     {
      "title": "見えない保護",
      "desc": "透明ジェルで、既存のタイルと目地の見た目は変わりません。"
     },
     {
      "title": "目地をシール",
      "desc": "タイル張り水まわりで最も多い漏水経路である目地に浸透します。"
     },
     {
      "title": "プライマー不要",
      "desc": "1 液型・水性・低臭。プライマーなしで刷毛・ローラー施工。"
     }
    ],
    "value": "UT-1124 なら、タイルをはがさずに浴室や厨房の漏水に対処でき、解体、廃材、使用停止を避けられます。集合住宅やホテルなど、短時間で静かな工事が求められる使用中の建物に適しています。"
   },
   "UT-1490": {
    "pillars": [
     {
      "title": "滑りのリスクを低減",
      "desc": "濡れたタイルや石材の動摩擦係数を高めます。"
     },
     {
      "title": "透明な仕上がり",
      "desc": "床の色や柄をそのまま保ちます。"
     },
     {
      "title": "清掃が容易に",
      "desc": "防汚効果あり。1–2 年ごとに再施工し、維持管理に組み込みます。"
     }
    ],
    "value": "ホテル、病院、プール、厨房で、既存床の滑りのリスクを影響少なく下げる方法です。硬化 30–60 分でタイルの張り替えも不要です。防滑性能は、現地で求められる基準に基づき現場で確認してください。"
   },
   "UT-3051": {
    "pillars": [
     {
      "title": "タイルの上に透明",
      "desc": "透明ポリウレアの上塗りで、タイルや石材の風合いを保ちながら防水します。"
     },
     {
      "title": "強じんで弾性",
      "desc": "耐衝撃性と伸びにより、動きや日常使用に耐えます。"
     },
     {
      "title": "速乾",
      "desc": "数分で指触乾燥。低臭で、使用中の厨房・浴室に適しています。"
     }
    ],
    "value": "UT-3051 は、タイル面からの漏水を非破壊で素早く止める方法を施設管理者に提供し、厨房や浴室の使用停止を最小限に抑えます。",
    "lede": "Touchstone UT-3051 は、厨房・浴室のタイルや石材に用いる透明ポリウレアの防水上塗りです。耐候性・耐摩耗性があり、タイルによく付着します。"
   },
   "WP-714": {
    "pillars": [
     {
      "title": "木目を生かす",
      "desc": "半透明の金属酸化物顔料で着色しつつ、自然な木目を見せます。"
     },
     {
      "title": "耐候試験済み",
      "desc": "CNS 11607 による促進耐候 60 時間・屋外暴露 200 時間で異常なし。"
     },
     {
      "title": "クリーンな配合",
      "desc": "水性。ホルムアルデヒド、8 種重金属、PAHs、六価クロムは不検出。"
     }
    ],
    "value": "WP-714 は、施工も塗り替えも容易な水性システムで、ヴィラ、デッキ、手すり、日よけを水・紫外線・割れから守ります。試験結果は、発注者と設計者に健康と耐久性の裏付けデータを提供します。"
   },
   "UT-230": {
    "marketing_title": "恒久的なひび割れシールのための柔軟な樹脂",
    "pillars": [
     {
      "title": "固形分 100 %",
      "desc": "蒸発する溶剤や水分がなく、硬化後も緻密で収縮しません。"
     },
     {
      "title": "低粘度",
      "desc": "A / B 液 260 / 150 cP で、低い注入圧でも微細なひび割れに入り込みます。"
     },
     {
      "title": "硬化後も柔軟",
      "desc": "伸び ≥ 70 %、水密性 ≥ 2 bar で、シールがひび割れの動きに追従します。"
     }
    ],
    "value": "UT-230 はコンクリートや組積造の補修における長期シールに用いられ、湧水を止めた後に施工されることが多い製品です。容積比 1 : 1 で 1 液用・2 液用ポンプのどちらにも対応し、ADR 対象外のため輸送・保管が容易です。"
   }
  },
  "vi": {
   "DT-003A": {
    "pillars": [
     {
      "title": "Lớp hoàn thiện bền màu",
      "desc": "Lớp phủ polyurethane không ố vàng, giữ độ bóng và màu sắc khi tiếp xúc ngoài trời."
     },
     {
      "title": "Bảo vệ hệ bên dưới",
      "desc": "Màng cứng, liền mạch che chắn màng chống thấm PU, polyurea và lớp sân thể thao khỏi mài mòn, va đập và hóa chất."
     },
     {
      "title": "Thi công đơn giản",
      "desc": "Trộn 1 : 1 theo khối lượng; phun, quét hoặc lăn 0,15–0,25 kg/m² mỗi lớp, thường hai lớp."
     }
    ],
    "value": "Là lớp cuối cùng, DT-003A gánh tải trọng tia UV, mài mòn và vệ sinh thay cho lớp màng bên dưới, giúp kéo dài tuổi thọ của hệ chống thấm lộ thiên và hệ sân thể thao. Khô chạm sau 3–4 giờ ở 25 °C, nên tiến độ thi công các lớp dễ kiểm soát.",
    "lede": "DT-003A là lớp phủ polyurethane hai thành phần, đóng rắn bằng isocyanate. Sản phẩm không ố vàng, giữ độ bóng và màu sắc, kháng hóa chất, mài mòn và va đập. Dùng làm lớp bảo vệ trên cùng phủ lên lớp lót và màng được chấp thuận, trên bê tông và kim loại tiếp xúc thời tiết."
   },
   "DT-004": {
    "pillars": [
     {
      "title": "Lớp bám dính cho hệ PU",
      "desc": "Lớp lót độ nhớt thấp (32–38 cP) thấm vào bê tông, khối xây, thép và gỗ xốp để neo giữ lớp PU và polyurea."
     },
     {
      "title": "Phủ lớp tiếp nhanh",
      "desc": "Khô chạm sau 30–60 phút và đóng rắn hoàn toàn khoảng 2 giờ ở 25 °C, có thể thi công màng ngay trong ngày."
     },
     {
      "title": "Dùng ngay",
      "desc": "Một thành phần, không cần pha loãng; quét, lăn hoặc phun 0,2–0,4 kg/m² tùy độ hút của nền."
     }
    ],
    "value": "Màng chống thấm chỉ hoạt động tốt khi bám chắc vào nền. DT-004 tạo cho màng PU và polyurea một lớp nền đồng đều, bám chắc (bám dính trên bê tông trên 20 kgf/cm²), giảm nguy cơ phồng rộp và bong tách trong suốt vòng đời của mái hoặc khu vực ẩm ướt.",
    "lede": "DT-004 là lớp lót một thành phần, độ nhớt thấp, dùng ngay, giúp keo trám và lớp phủ polyurethane bám chắc vào nền xốp như bê tông, thép, khối xây và gỗ."
   },
   "EP-700": {
    "pillars": [
     {
      "title": "Thấm sâu và bịt kín",
      "desc": "Epoxy độ nhớt thấp thấm vào bê tông, liên kết bụi bề mặt và bịt lỗ rỗng trước lớp phủ sàn."
     },
     {
      "title": "Một lớp lót cho cả dòng",
      "desc": "Tương thích với hệ sàn epoxy và PU của Touchstone, vữa epoxy và lớp tự san phẳng."
     },
     {
      "title": "Trộn 1 : 1 đơn giản",
      "desc": "Lăn, quét hoặc phun khí 0,3–0,5 kg/m² cho hai lớp; thời gian thi công khoảng 30 phút ở 28 °C."
     }
    ],
    "value": "Lớp lót bịt kín và bám chắc là điều giúp sàn nhựa không bong tróc hay phồng rộp. EP-700 cũng là một phần của hệ chống cacbonat hóa và bảo vệ hóa chất; khi độ ẩm nền vượt 5 %, tài liệu kỹ thuật dùng kèm EP-703 làm lớp chắn ẩm.",
    "lede": "TOUCHSTONE EPO PRIMER EP-700 là lớp lót epoxy gốc dung môi hai thành phần, thấm vào và bịt kín bê tông. Sản phẩm tạo nền chắc cho lớp phủ sàn epoxy và PU, đồng thời là một phần của hệ chống cacbonat hóa và bảo vệ hóa chất."
   },
   "EP-700NS": {
    "pillars": [
     {
      "title": "Nhãn xanh, không dung môi",
      "desc": "Lớp lót epoxy không dung môi đạt chứng nhận Nhãn xanh, phù hợp công trình đang sử dụng và không gian kín."
     },
     {
      "title": "Thấm sâu",
      "desc": "Độ nhớt thấp giúp thấm vào bê tông và bịt kín bề mặt, làm lớp lót bám dính cho sàn epoxy và PU."
     },
     {
      "title": "Thời gian thi công dài",
      "desc": "Tỷ lệ trộn 3 : 1, thời gian sử dụng từ 8 giờ trở lên, thuận lợi cho diện tích lớn; 0,2–0,3 kg/m²."
     }
    ],
    "value": "EP-700NS cho phép các dự án có yêu cầu về chất lượng không khí trong nhà hoặc công trình xanh giữ nguyên bước lót như sàn thông thường, không có mùi dung môi tại công trường. Khả năng kháng axit và kiềm phù hợp sàn thực phẩm, y tế và công nghiệp nhẹ."
   },
   "EP-703": {
    "pillars": [
     {
      "title": "Cường độ nén cao",
      "desc": "≥ 700 kgf/cm² (ASTM D695) khi làm vữa gia cường thạch anh, cho bệ máy, chân cột và sàn chịu mài mòn cao."
     },
     {
      "title": "Liên kết bê tông cũ và mới",
      "desc": "Dùng nguyên chất làm chất kết nối giữa bê tông cũ và mới, định mức 0,3–0,4 kg/m²."
     },
     {
      "title": "Nhãn xanh, không dung môi",
      "desc": "Trộn với cát silica từ 1 : 4 đến 1 : 10 để san phẳng, neo và làm lớp chống ẩm."
     }
    ],
    "value": "Một loại nhựa đáp ứng nhiều việc sửa chữa và chuẩn bị — neo, san phẳng, chống ẩm và sửa mép — giúp đơn giản hóa mua sắm và hậu cần công trường. Các giá trị cường độ được công bố (nén ≥ 700, uốn ≥ 800 kgf/cm²) là cơ sở rõ ràng cho thiết kế.",
    "lede": "TOUCHSTONE EPO GROUT EP-703 là vữa epoxy đạt Nhãn xanh, trộn với cát silica để tạo vữa gia cường thạch anh. Sản phẩm cũng dùng làm lớp chống ẩm và chất kết nối giữa bê tông cũ và mới."
   },
   "EP-703-8": {
    "pillars": [
     {
      "title": "Vữa tự san phẳng",
      "desc": "Epoxy gia cường thạch anh tự chảy thành bề mặt phẳng; 2,0 kg/m² cho độ dày khoảng 2 mm."
     },
     {
      "title": "Lớp lót chống ẩm",
      "desc": "Tạo lớp nhựa đặc chắc dưới lớp hoàn thiện sàn và san phẳng sàn mòn hoặc bị hóa chất ăn mòn."
     },
     {
      "title": "Dễ thi công",
      "desc": "Trộn 2 : 1, thêm cát silica tỷ lệ 1 : 1,5, cán bằng bay răng cưa và hoàn thiện bằng rulo gai."
     }
    ],
    "value": "EP-703-8 khôi phục nền phẳng, chắc trước khi phủ sàn mới, để lớp hoàn thiện đạt đúng tính năng thay vì lộ ra hư hỏng cũ. Vật liệu cũng dùng để lấp bê tông rỗ và sửa mép khe co giãn, giảm số loại sản phẩm cần tại công trường."
   },
   "EP-706H": {
    "pillars": [
     {
      "title": "Không chứa kim loại nặng",
      "desc": "Công thức không chứa kim loại nặng, dành cho bể nước uống và bồn tiếp xúc thực phẩm."
     },
     {
      "title": "Không dung môi, trong suốt",
      "desc": "Epoxy 100 % rắn tạo màng trong suốt, bền, không phát thải dung môi trong bể kín."
     },
     {
      "title": "Lớp lót gia cường",
      "desc": "Thi công cùng lưới sợi thủy tinh trên bê tông hoặc thép; trộn 2 : 1, thời gian sử dụng 30 phút cho 100 g ở 25 °C."
     }
    ],
    "value": "Với các đơn vị cấp nước, bệnh viện và nhà máy thực phẩm, EP-706H cung cấp lớp lót dành cho nước uống và chịu axit, kiềm, mài mòn. Tài liệu kỹ thuật yêu cầu đóng rắn hoàn toàn trước khi cấp nước; cần xác nhận phê duyệt về nước uống theo quy định nơi thực hiện dự án.",
    "lede": "EP-706H là lớp phủ epoxy trong suốt, không dung môi, không chứa kim loại nặng. Sản phẩm dành cho bể nước uống và bồn tiếp xúc thực phẩm, chịu nước, axit và kiềm."
   },
   "EP-708": {
    "pillars": [
     {
      "title": "Cường độ cao",
      "desc": "Sau khi đóng rắn: nén ≥ 45 MPa, uốn ≥ 20 MPa, kéo ≥ 8 MPa."
     },
     {
      "title": "Thi công đứng và trần",
      "desc": "Dạng sệt bám giữ trên tường, mép và mặt dưới sàn mà không chảy xệ."
     },
     {
      "title": "Nhiều loại nền",
      "desc": "Sửa chữa và kết dính bê tông, thép và gỗ; thi công bằng bay hoặc dao trét trên lớp lót EP-700."
     }
    ],
    "value": "EP-708 giúp đội bảo trì sửa mép vỡ, khe nối, chân cột và vết nứt bằng một vật liệu, đưa khu vực trở lại sử dụng mà không cần cốp pha. Co ngót được kiểm soát giúp tiếp xúc trọn vẹn với nền, điều quan trọng với các vị trí sửa chữa chịu lực."
   },
   "EP-3041": {
    "pillars": [
     {
      "title": "Liền mạch, dễ vệ sinh",
      "desc": "Epoxy tự san phẳng khoảng 1,2 kg/m² mỗi mm tạo sàn bóng không mối nối, rửa nhanh."
     },
     {
      "title": "Kháng dầu và hóa chất",
      "desc": "Chịu nước, dầu và hóa chất thông thường văng bắn trong nhà máy, bếp và xưởng."
     },
     {
      "title": "Chịu mài mòn",
      "desc": "Màng dày, cứng với hàm lượng rắn trên 70 %, cho tải đi lại công nghiệp nhẹ."
     }
    ],
    "value": "EP-3041 mang lại sàn sạch bụi, vệ sinh cho khu sản xuất và thực phẩm, hỗ trợ quy trình vệ sinh và giảm bảo trì giữa các lần cải tạo. Thi công trên lớp lót EP-700 theo trình tự đổ, cán và lăn khử bọt."
   },
   "EP-3046": {
    "pillars": [
     {
      "title": "Không dung môi, ít mùi",
      "desc": "Epoxy đạt tiêu chuẩn công trình xanh cho bệnh viện, trường học và cơ sở thực phẩm không chấp nhận mùi dung môi."
     },
     {
      "title": "Liền mạch, vệ sinh",
      "desc": "Tự chảy thành sàn phẳng bóng cao, không có mối nối để bụi bẩn hoặc nước đọng lại."
     },
     {
      "title": "Chịu văng bắn",
      "desc": "Chịu dầu, nước và hóa chất thông thường; khoảng 1,2 kg/m² mỗi mm độ dày."
     }
    ],
    "value": "EP-3046 được chỉ định ở nơi vệ sinh sàn và chất lượng không khí trong nhà đều quan trọng, như phòng sạch, bếp và khu bệnh. Bộ 6 : 1 và phương pháp đổ rồi lăn giúp nhà thầu thi công đơn giản.",
    "lede": "TOUCHSTONE EPO-COAT EP-3046 là lớp phủ sàn epoxy hai thành phần không dung môi, đạt tiêu chuẩn công trình xanh, tạo sàn phẳng, liền mạch và kháng hóa chất."
   },
   "EP-6100": {
    "pillars": [
     {
      "title": "Bảo vệ màng mỏng",
      "desc": "Epoxy hàm lượng rắn cao, quét hoặc lăn 0,3–0,5 kg/m² mỗi lớp cho bề mặt bóng liền mạch."
     },
     {
      "title": "Độ che phủ tốt",
      "desc": "Phủ đều nền — hữu ích khi làm mới sàn bị mòn hoặc vá."
     },
     {
      "title": "Kháng hóa chất",
      "desc": "Chịu hóa chất thông thường và dễ vệ sinh trong bếp, nhà máy và hành lang."
     }
    ],
    "value": "EP-6100 là cách tiết kiệm để bảo vệ và làm mới sàn bê tông khi không cần lớp tự san phẳng dày. Bộ 6 : 1 với thời gian sử dụng khoảng 40 phút phù hợp tổ đội nhỏ thi công theo từng khu."
   },
   "KD-802": {
    "pillars": [
     {
      "title": "Màu bền dưới nắng",
      "desc": "Acrylic gốc nước giữ màu khi phơi nắng trên sân ngoài trời."
     },
     {
      "title": "Đàn hồi, chịu mài mòn",
      "desc": "Độ giãn dài 85 % và cường độ kéo 76 kgf/cm² (ASTM D412) chống nứt và mài mòn."
     },
     {
      "title": "Một thành phần",
      "desc": "Khuấy và lăn hai lớp, mỗi lớp khoảng 0,2–0,4 kg/m²; khô bề mặt sau 30 phút."
     }
    ],
    "value": "Là lớp mặt chơi của hệ sân thể thao KD, KD-802 quyết định màu sắc, độ bền mài mòn và vẻ ngoài của sân. Gốc nước, không độc hại, phù hợp trường học, sân cộng đồng và sân chơi; sơn lại khi làm mới cũng đơn giản."
   },
   "KD-803": {
    "pillars": [
     {
      "title": "Lớp đệm",
      "desc": "Lớp giữa gốc nước một thành phần, tạo thân của hệ sân thể thao."
     },
     {
      "title": "Liên kết cả hệ",
      "desc": "Bám vào lớp san phẳng KD-805 và làm nền cho lớp phủ KD-802."
     },
     {
      "title": "Bay hoặc gạt",
      "desc": "Khoảng 0,4–0,6 kg/m² mỗi lớp; khô bề mặt sau 30 phút."
     }
    ],
    "value": "KD-803 quyết định độ phẳng và cảm giác êm chân của sân. Dùng trong hệ KD hoàn chỉnh — lót, san phẳng, lớp giữa và lớp mặt — chủ đầu tư có một nhà cung cấp duy nhất cho toàn bộ cấu tạo.",
    "lede": "TOUCHSTONE MIDDLE KOTE KD-803 là lớp phủ gốc nước một thành phần dùng làm lớp giữa (đệm) của hệ sân thể thao. Sản phẩm chịu thời tiết và bám tốt vào lớp san phẳng."
   },
   "SP-168": {
    "pillars": [
     {
      "title": "Chống thấm vô hình",
      "desc": "Kali metyl silicat thấm vào nền khiến nước lăn thành giọt mà không tạo màng."
     },
     {
      "title": "Nền vẫn thở được",
      "desc": "Hơi ẩm vẫn thoát ra, giúp ngăn nấm mốc."
     },
     {
      "title": "Định mức thấp",
      "desc": "Pha với nước; một thùng 18 kg xử lý 22–120 m² tùy độ hút, hoặc 0,1–0,2 % khi làm phụ gia sơn."
     }
    ],
    "value": "SP-168 là giải pháp chi phí thấp cho ngói, bê tông, thạch cao và bề mặt gốc xi măng, giảm hút nước, bám bụi và tần suất vệ sinh. Khi làm phụ gia, sản phẩm còn tăng khả năng chịu nước của sơn nội thất ít VOC.",
    "lede": "SP-168 là dung dịch thẩm thấu gốc nước, tạo lớp chống nước vô hình bên trong nền, giảm phong hóa và nấm mốc. Sản phẩm cũng có thể thay chất điều chỉnh pH thông thường trong sơn gốc nước."
   },
   "UT-100": {
    "pillars": [
     {
      "title": "Che vết nứt chân chim",
      "desc": "Độ giãn dài ≥ 250 % giúp màng co giãn theo nền bên dưới gạch, lớp vữa và lớp hoàn thiện."
     },
     {
      "title": "Thoáng khí, gốc nước",
      "desc": "Màng acrylic cho hơi ẩm trong bê tông thoát ra; không mùi khi thi công."
     },
     {
      "title": "Hệ hai lớp đơn giản",
      "desc": "Một thành phần trên lớp lót UT-202; hai lớp khoảng 0,8 kg/m² mỗi lớp bằng rulo hoặc chổi."
     }
    ],
    "value": "UT-100 là lựa chọn thực tế để chống thấm phòng tắm, nhà bếp, phòng giặt và các khu vực bê tông trong nhà hoặc có mái che trước khi lát gạch hay hoàn thiện. Gốc nước và không mùi khi thi công, nên có thể xử lý công trình đang sử dụng với ít xáo trộn. Sản phẩm không dùng cho bề mặt phơi trực tiếp dưới nắng mưa.",
    "spine_subject": "Khu ẩm ướt trong nhà, khu có mái che, dưới gạch"
   },
   "UT-100F": {
    "pillars": [
     {
      "title": "Dưới gạch và lớp hoàn thiện",
      "desc": "Lớp giữa đàn hồi màu xám bạc cho phòng tắm, khu ẩm ướt, bồn cây trong nhà và mạch ngừng sàn."
     },
     {
      "title": "Thi công dày",
      "desc": "Dạng sệt cho phép tạo lớp dày chỉ với một lượt quét hoặc lăn."
     },
     {
      "title": "Gốc nước",
      "desc": "Một thành phần, không độc, không mùi; thi công trên một đến hai lớp lót gốc nước."
     }
    ],
    "value": "Rò rỉ khu ẩm ướt rất tốn kém để sửa khi đã lát gạch. UT-100F tạo lớp đàn hồi liên tục dưới lớp hoàn thiện, kể cả tại mối nối và phễu thu, và công thức gốc nước phù hợp thi công trong căn hộ đang có người ở. Sản phẩm dùng trong nhà hoặc dưới lớp hoàn thiện bảo vệ, không dùng cho bề mặt phơi dưới thời tiết.",
    "lede": "UT-100F là lớp giữa đàn hồi một thành phần, gồm polyme acrylic, bột và phụ gia. Sản phẩm kết hợp độ đàn hồi, độ bám và khả năng chống thấm cho bê tông ở khu ẩm ướt và dưới lớp hoàn thiện.",
    "spine_subject": "Phòng tắm và khu ẩm ướt, dưới gạch và lớp hoàn thiện"
   },
   "UT-202": {
    "pillars": [
     {
      "title": "Bám dính tốt hơn",
      "desc": "Nhũ tương biến tính tăng độ bám của vữa xi măng, lớp trát và lớp láng."
     },
     {
      "title": "Giảm nứt co ngót",
      "desc": "Thêm vào hỗn hợp giúp giảm co ngót, tăng cường độ kéo và khả năng chịu nước."
     },
     {
      "title": "Lớp lót cho hệ",
      "desc": "Cũng là lớp lót cho UT-100, UT-1006 và hệ sân thể thao KD."
     }
    ],
    "value": "Thêm một lượng nhỏ UT-202 giúp tăng độ bền cho sửa chữa gốc xi măng và lớp trát, giảm sửa lại do bộp hoặc nứt. Gốc nước nên dễ vận chuyển và lưu kho tại công trường."
   },
   "UT-202M": {
    "pillars": [
     {
      "title": "Lớp lót thẩm thấu",
      "desc": "Lớp lót gốc nước thấm vào bê tông, lớp trát và tấm xi măng sợi để gia cố bề mặt."
     },
     {
      "title": "Tăng độ bám",
      "desc": "Tạo nền đồng đều cho lớp chống thấm và sơn trang trí trên nền khoáng xốp."
     },
     {
      "title": "Ít mùi, khô nhanh",
      "desc": "Khô sau 1–2 giờ ở 25 °C; 0,1–0,2 kg/m² mỗi lớp bằng rulo, chổi hoặc phun."
     }
    ],
    "value": "Dùng lớp lót tương thích giúp giảm bong tróc và loang màu trên nền xốp. Ít VOC và ít mùi nên UT-202M phù hợp nội thất và công trình đang sử dụng."
   },
   "UT-204": {
    "pillars": [
     {
      "title": "Chống nước và dầu",
      "desc": "Xử lý silane–siloxane thẩm thấu, giảm hút nước và vết dầu trên bề mặt khoáng."
     },
     {
      "title": "Giữ vẻ tự nhiên",
      "desc": "Không tạo màng và thoáng hơi, mặt tiền giữ nguyên vẻ ngoài và vẫn thở được."
     },
     {
      "title": "Dạng đậm đặc",
      "desc": "Pha khoảng 1 : 10–16 với nước; đạt tính năng đầy đủ sau 7 ngày. Vận chuyển không thuộc ADR."
     }
    ],
    "value": "UT-204 giúp mặt tiền, đá và gạch sạch lâu hơn bằng cách giảm rêu tảo, vệt đen và sự xâm nhập clorua vào bê tông. Dạng đậm đặc giảm khối lượng vận chuyển; quét, lăn hoặc phun HVLP đều phù hợp cho công trình mới lẫn bảo trì.",
    "lede": "UT-204 là chất xử lý chống nước và chống dầu cho nền khoáng xốp. Sản phẩm thấm vào mao mạch bề mặt tạo mạng lưới thoáng hơi, giảm hút nước, bám bẩn và sinh vật bám mà không làm thay đổi vẻ ngoài của nền."
   },
   "UT-211SF": {
    "pillars": [
     {
      "title": "Chặn rò rỉ đang chảy",
      "desc": "Bắt đầu phản ứng với nước sau khoảng 20 giây, hoàn tất sau khoảng 2 phút, bịt kín vết nứt và lỗ rỗng có nước."
     },
     {
      "title": "Một thành phần",
      "desc": "Không cần trộn; giữ khả năng thi công khi khô và có thể tăng tốc với tối đa khoảng 5 % xúc tác."
     },
     {
      "title": "An toàn hơn khi sử dụng",
      "desc": "Không dung môi, không phthalate, không cháy và vận chuyển không thuộc ADR."
     }
    ],
    "value": "UT-211SF giúp đội bảo trì xử lý nhanh nước chảy trong tầng hầm, đường hầm và hố đào. Như tài liệu kỹ thuật nêu, sản phẩm thường dùng để chặn nước sơ bộ trước khi bơm nhựa trám lâu dài như UT-230, để việc sửa chữa vĩnh viễn được thực hiện trong điều kiện khô."
   },
   "UT-233": {
    "pillars": [
     {
      "title": "Giữ nguyên vẻ ban đầu",
      "desc": "Màng trong suốt, không ố vàng bảo vệ gạch, đá và bê tông trang trí mà không thay đổi vẻ ngoài."
     },
     {
      "title": "Gốc nước",
      "desc": "Ít VOC, không độc; khô khoảng 1 giờ ở 25 °C."
     },
     {
      "title": "Định mức hiệu quả",
      "desc": "0,15–0,2 kg/m² mỗi lớp bằng rulo hoặc phun; một thùng 18 kg phủ 90–120 m²."
     }
    ],
    "value": "UT-233 giúp chủ đầu tư bảo vệ mặt tiền và bề mặt lát gạch khỏi nước mà không cần tháo lớp hoàn thiện hay thay đổi thiết kế, tránh chi phí và xáo trộn của việc lát lại."
   },
   "UT-302": {
    "pillars": [
     {
      "title": "Độ giãn dài cao",
      "desc": "≥ 800 % (ASTM D412) giúp màng theo chuyển vị của nền và che vết nứt."
     },
     {
      "title": "Bám dính toàn phần",
      "desc": "Bám trực tiếp vào bê tông, hạn chế nước di chuyển bên dưới màng."
     },
     {
      "title": "Thi công nguội",
      "desc": "Không cần khò hay gia nhiệt; quét, lăn hoặc bay hai lớp khoảng 1,0–1,5 kg/m²."
     }
    ],
    "value": "UT-302 phù hợp mái, bồn cây, sàn khối đế và tường ngầm, nơi ưu tiên màng bitum đàn hồi, dai. Thi công nguội giúp tránh công việc dùng lửa và nguy cơ cháy tại công trường."
   },
   "UT-501": {
    "pillars": [
     {
      "title": "Đàn hồi che vết nứt",
      "desc": "Độ giãn dài ≥ 300 % và cường độ kéo ≥ 12 kgf/cm² (ASTM D412) giúp màng co giãn theo kết cấu."
     },
     {
      "title": "Liền mạch, không dung môi",
      "desc": "Thi công nguội, 100 % rắn; tự san thành màng liên tục không mối nối, chịu nước đọng."
     },
     {
      "title": "Đồng bộ hệ thống",
      "desc": "Trên lớp lót DT-004 và, khi lộ thiên, dưới lớp phủ DT-003A; có bốn màu."
     }
    ],
    "value": "UT-501 dùng cho mái, khu ẩm ướt, ban công, bồn cây và tầng hầm, nên một sản phẩm và một tổ đội có thể đảm nhận phần lớn công tác chống thấm của công trình. Thời gian sử dụng ít nhất 1 giờ đủ để xử lý kỹ các chi tiết tại phễu thu, chân tường và vị trí xuyên sàn."
   },
   "UT-501-15": {
    "pillars": [
     {
      "title": "Lớp nền đàn hồi",
      "desc": "Lớp giữa PU đàn hồi (Shore A 64) tạo cảm giác chân đồng đều cho sân và đường chạy."
     },
     {
      "title": "Bền và đàn hồi",
      "desc": "Kéo 41 kgf/cm², xé 20 kgf/cm và giãn dài trên 300 % (ASTM D412 / D624)."
     },
     {
      "title": "Ít VOC, không dung môi",
      "desc": "Không mùi khi thi công; phù hợp trường học, mẫu giáo và nhà thi đấu trong nhà."
     }
    ],
    "value": "UT-501-15 kết hợp chống thấm và giảm chấn trong một lớp, bảo vệ sàn bên dưới sân đồng thời tạo mặt chơi bằng phẳng. Thi công bằng bay trên lớp lót DT-004 và hoàn thiện bằng DT-003A."
   },
   "UT-501G": {
    "pillars": [
     {
      "title": "Chứng nhận Nhãn xanh",
      "desc": "Màng chống thấm PU không dung môi, thân thiện môi trường cho dự án có yêu cầu công trình xanh."
     },
     {
      "title": "Màng dày, đàn hồi",
      "desc": "Độ giãn dài ≥ 200 % (ASTM D412); độ nhớt cao cho phép tạo lớp dày trong một lượt."
     },
     {
      "title": "Liền mạch, thi công nguội",
      "desc": "Tạo màng liên tục trên lớp lót DT-004, chịu nước đọng."
     }
    ],
    "value": "UT-501G giữ nguyên cách thi công PU quen thuộc trong khi hỗ trợ mục tiêu công trình xanh, giúp đơn vị thiết kế hướng tới đáp ứng yêu cầu chứng nhận mà không phải đổi chi tiết hay tổ đội. Phù hợp ban công, phòng tắm, bồn cây và mái."
   },
   "UT-501U": {
    "pillars": [
     {
      "title": "Để lộ không cần lớp phủ",
      "desc": "Hóa học aliphatic chống ố vàng dưới nắng, nên màng có thể để lộ."
     },
     {
      "title": "Đàn hồi, liền mạch",
      "desc": "Độ giãn dài ≥ 300 % (ASTM D412) che vết nứt; thi công nguội, không dung môi."
     },
     {
      "title": "Ít bước thi công",
      "desc": "Chỉ cần lớp lót và màng, không cần lớp phủ bảo vệ riêng; thời gian sử dụng ≥ 45 phút."
     }
    ],
    "value": "Bỏ bước lớp phủ, UT-501U rút ngắn tiến độ cho mái lộ thiên, sân thượng và sàn khối đế, đồng thời bớt một lớp cần bảo trì. Có màu xám, xanh lá và trắng cho lối đi và khu vực mái dễ thấy."
   },
   "UT-511": {
    "pillars": [
     {
      "title": "Sớm đưa vào sử dụng",
      "desc": "Thời gian gel ≤ 15 giây; đi bộ sau khoảng 15 phút, giao thông nhẹ sau 30 phút, tải công nghiệp sau 4 giờ."
     },
     {
      "title": "Dai và đàn hồi",
      "desc": "Kéo ≥ 170 kgf/cm², giãn dài ≥ 350 %, xé ≥ 70 kgf/cm (ASTM D412 / D624)."
     },
     {
      "title": "100 % rắn, không VOC",
      "desc": "Thi công phun, mỗi lớp 2–3 mm, ít bị ảnh hưởng bởi độ ẩm khi đóng rắn."
     }
    ],
    "value": "UT-511 dùng cho lớp lót phải chịu mài mòn, va đập và hóa chất — bể chứa, kênh dẫn, khu vực ngăn tràn, sàn tàu và sàn tải nặng. Đóng rắn nhanh giúp rút ngắn thời gian dừng hoạt động; việc thi công cần thiết bị phun hai thành phần và đội ngũ được đào tạo.",
    "lede": "Touchstone UT-511 là chất đàn hồi polyurea thơm hai thành phần, 100 % rắn, không VOC. Sản phẩm đóng rắn nhanh, ít bị ảnh hưởng bởi độ ẩm khi đóng rắn, có cường độ cơ học cao, kháng hóa chất, kín nước và ổn định nhiệt."
   },
   "UT-1006": {
    "pillars": [
     {
      "title": "Độ giãn dài cao",
      "desc": "≥ 400 % với cường độ kéo 6,5 MPa (ASTM D412), màng che được vết nứt trên tường và mái."
     },
     {
      "title": "Chịu thời tiết",
      "desc": "Không dễ phồng, nứt hay bong ngoài trời, và làm chậm quá trình cacbonat hóa bê tông."
     },
     {
      "title": "Dễ thi công",
      "desc": "Một thành phần; hai lớp nguyên chất trên lớp lót UT-202, tổng 0,5–0,7 kg/m²."
     }
    ],
    "value": "UT-1006 bảo vệ tường BTCT, kết cấu chắn đất và mái — kể cả tấm kim loại và xi măng sợi — chỉ với một sản phẩm gốc nước. Hiệu quả chống cacbonat hóa giúp bảo vệ bê tông khỏi bong tróc, hỗ trợ độ bền lâu dài của mặt tiền."
   },
   "UT-1006I": {
    "pillars": [
     {
      "title": "Phản xạ nhiệt mặt trời",
      "desc": "Lớp phủ acrylic phản xạ giúp giảm nhiệt độ bề mặt mái và tải làm mát bên dưới."
     },
     {
      "title": "Chống thấm trong cùng lớp",
      "desc": "Màng đàn hồi (giãn dài ≥ 250 %) vừa phản xạ nhiệt vừa ngăn nước thấm qua mái."
     },
     {
      "title": "Dùng cho nhiều loại mái",
      "desc": "Bê tông, tôn màu và tấm lợp xi măng amiăng; 2–3 lớp, mỗi lớp khoảng 0,8 kg/m²."
     }
    ],
    "value": "UT-1006I kết hợp chống thấm và phản xạ nhiệt, nên một đợt bảo trì có thể xử lý cả dột và nóng trong nhà xưởng, nhà kho. Mức giảm nhiệt thực tế phụ thuộc màu sắc, điều kiện nắng và cấu tạo mái."
   },
   "UT-1022M": {
    "pillars": [
     {
      "title": "Chặn nước áp lực cao",
      "desc": "Nhựa MDI kỵ nước nở 20–26 lần thể tích khi gặp nước."
     },
     {
      "title": "Không co ngót",
      "desc": "100 % rắn, không dung môi; bọt đã đóng rắn không co lại khi kết cấu khô."
     },
     {
      "title": "Thi công từ bên trong",
      "desc": "Bơm qua kim bơm từ mặt trong, kể cả bơm dưới nước."
     }
    ],
    "value": "UT-1022M giúp chủ đầu tư chặn nước thấm vào tầng hầm, đường hầm và tường chắn mà không cần đào phía ngoài. Phản ứng ban đầu 30–45 giây và nở hoàn toàn trong 3–5 phút giúp đội thi công kiểm soát quá trình bơm."
   },
   "UT-1022T": {
    "pillars": [
     {
      "title": "Trám vết nứt ẩm và có nước",
      "desc": "Nhựa PU ưa nước phản ứng với nước và đóng rắn thành cao su dai, mềm dẻo."
     },
     {
      "title": "Thấm vào vết nứt nhỏ",
      "desc": "Độ nhớt 150–400 cP, thấm tốt vào vết nứt hẹp."
     },
     {
      "title": "Nở có kiểm soát",
      "desc": "Nở 1–3 lần, lấp đầy vết nứt mà không tạo vết nứt mới."
     }
    ],
    "value": "UT-1022T trám vết nứt khô, ẩm hoặc có nước trong bê tông và có thể bơm từ mặt trong. Tỷ lệ nở thấp phù hợp nơi cần lớp trám đặc chắc, mềm dẻo hơn là bọt nở cao."
   },
   "UT-1124": {
    "pillars": [
     {
      "title": "Bảo vệ vô hình",
      "desc": "Gel trong suốt giữ nguyên vẻ ngoài của gạch và ron hiện có."
     },
     {
      "title": "Trám kín ron gạch",
      "desc": "Thấm vào đường ron — đường rò rỉ thường gặp ở khu ẩm ướt lát gạch."
     },
     {
      "title": "Tự lót",
      "desc": "Một thành phần, gốc nước, ít mùi; quét hoặc lăn không cần lớp lót."
     }
    ],
    "value": "UT-1124 giúp chủ đầu tư xử lý phòng tắm và bếp bị thấm mà không cần đục gạch, tránh tháo dỡ, phế thải và gián đoạn sử dụng. Phù hợp căn hộ, khách sạn và công trình đang sử dụng cần thi công nhanh, yên tĩnh."
   },
   "UT-1490": {
    "pillars": [
     {
      "title": "Giảm nguy cơ trơn trượt",
      "desc": "Tăng hệ số ma sát động của gạch và đá khi ướt."
     },
     {
      "title": "Hoàn thiện trong suốt",
      "desc": "Giữ nguyên màu sắc và hoa văn của sàn."
     },
     {
      "title": "Dễ vệ sinh hơn",
      "desc": "Có hiệu quả chống bám bẩn; thi công lại mỗi 1–2 năm như một phần bảo trì."
     }
    ],
    "value": "Với khách sạn, bệnh viện, hồ bơi và bếp, UT-1490 là cách ít xáo trộn để giảm nguy cơ trơn trượt trên sàn hiện hữu, đóng rắn trong 30–60 phút và không cần lát lại. Khả năng chống trượt cần được kiểm tra tại hiện trường theo tiêu chuẩn yêu cầu tại địa phương."
   },
   "UT-3051": {
    "pillars": [
     {
      "title": "Trong suốt trên gạch",
      "desc": "Lớp phủ polyurea trong suốt chống thấm cho gạch và đá mà vẫn giữ bề mặt hoàn thiện."
     },
     {
      "title": "Dai và đàn hồi",
      "desc": "Khả năng chịu va đập và giãn dài giúp màng chịu được chuyển vị và sử dụng hằng ngày."
     },
     {
      "title": "Khô nhanh",
      "desc": "Khô chạm sau vài phút, ít mùi, phù hợp bếp và phòng tắm đang sử dụng."
     }
    ],
    "value": "UT-3051 mang đến cho đơn vị quản lý tòa nhà cách nhanh, không phá dỡ để chặn thấm qua bề mặt lát gạch, giúp bếp và phòng tắm tiếp tục sử dụng với thời gian gián đoạn tối thiểu.",
    "lede": "Touchstone UT-3051 là lớp phủ chống thấm polyurea trong suốt cho gạch và đá trong bếp và phòng tắm. Sản phẩm chịu thời tiết, chịu mài mòn và bám tốt trên gạch."
   },
   "WP-714": {
    "pillars": [
     {
      "title": "Tôn vân gỗ",
      "desc": "Bột màu oxit kim loại bán trong suốt tạo màu mà vẫn thấy vân gỗ tự nhiên."
     },
     {
      "title": "Đã thử nghiệm thời tiết",
      "desc": "Không bất thường sau thử lão hóa nhanh 60 giờ và phơi ngoài trời 200 giờ theo CNS 11607."
     },
     {
      "title": "Công thức sạch",
      "desc": "Gốc nước; không phát hiện formaldehyde, 8 kim loại nặng, PAHs và Cr(VI)."
     }
    ],
    "value": "WP-714 bảo vệ biệt thự gỗ, sàn, lan can và chòi che khỏi nước, tia UV và nứt bằng hệ gốc nước dễ thi công và sơn lại. Kết quả thử nghiệm cung cấp cho chủ đầu tư và nhà thiết kế dữ liệu được ghi nhận về sức khỏe và độ bền."
   },
   "UT-230": {
    "marketing_title": "Nhựa đàn hồi để trám vết nứt vĩnh viễn",
    "pillars": [
     {
      "title": "100 % rắn",
      "desc": "Không có dung môi hay nước bay hơi, nhựa đóng rắn đặc chắc và không co ngót."
     },
     {
      "title": "Độ nhớt thấp",
      "desc": "260 / 150 cP (A / B) giúp nhựa đi vào vết nứt nhỏ ở áp lực bơm thấp."
     },
     {
      "title": "Mềm dẻo sau đóng rắn",
      "desc": "Độ giãn dài ≥ 70 % và độ kín nước ≥ 2 bar giúp lớp trám theo chuyển động của vết nứt."
     }
    ],
    "value": "UT-230 được dùng làm lớp trám lâu dài khi sửa chữa bê tông và khối xây, thường sau khi đã chặn được dòng rò rỉ. Tỷ lệ trộn 1 : 1 theo thể tích dùng được với bơm một hoặc hai thành phần, và vận chuyển không thuộc ADR giúp đơn giản hóa vận chuyển và lưu kho."
   }
  },
  "ms": {
   "DT-003A": {
    "pillars": [
     {
      "title": "Kemasan warna stabil",
      "desc": "Salutan atas poliuretana tidak menguning yang mengekalkan kilauan dan warna di luar bangunan."
     },
     {
      "title": "Melindungi sistem",
      "desc": "Filem keras tanpa sambungan yang melindungi membran PU dan poliurea serta lapisan gelanggang sukan daripada haus, hentaman dan bahan kimia."
     },
     {
      "title": "Mudah digunakan",
      "desc": "Campuran 1 : 1 mengikut berat; semburan, berus atau penggelek 0.15–0.25 kg/m² setiap lapisan, biasanya dua lapisan."
     }
    ],
    "value": "Sebagai lapisan terakhir, DT-003A menanggung beban UV, haus dan pembersihan bagi pihak membran di bawahnya, lalu memanjangkan hayat sistem kalis air terdedah dan gelanggang sukan. Ia kering sentuh dalam 3–4 jam pada 25 °C, jadi jujukan salutan semula mudah dirancang di tapak.",
    "lede": "DT-003A ialah salutan atas poliuretana dua komponen yang dimatangkan isosianat. Ia tidak menguning, mengekalkan kilauan dan warna, serta tahan bahan kimia, lelasan dan hentaman. Ia digunakan sebagai lapisan pelindung teratas di atas primer dan membran yang diluluskan pada konkrit dan logam yang terdedah kepada cuaca."
   },
   "DT-004": {
    "pillars": [
     {
      "title": "Ikatan untuk sistem PU",
      "desc": "Primer berkelikatan rendah (32–38 cP) yang meresap ke dalam konkrit, batu-bata, keluli dan kayu berliang untuk mengikat lapisan PU dan poliurea."
     },
     {
      "title": "Cepat disalut semula",
      "desc": "Kering sentuh dalam 30–60 minit dan matang sepenuhnya kira-kira 2 jam pada 25 °C; membran boleh menyusul pada hari yang sama."
     },
     {
      "title": "Sedia digunakan",
      "desc": "Satu komponen, tanpa pencairan; berus, penggelek atau semburan 0.2–0.4 kg/m² bergantung pada keliangan."
     }
    ],
    "value": "Membran hanya berprestasi sebaik ikatannya pada substrat. DT-004 memberi membran PU dan poliurea asas yang seragam dan kukuh (lekatan pada konkrit melebihi 20 kgf/cm²), lalu mengurangkan risiko lepuh dan tertanggal sepanjang hayat bumbung atau kawasan basah.",
    "lede": "DT-004 ialah primer satu komponen berkelikatan rendah dan sedia digunakan yang mengikat pengedap dan salutan poliuretana pada substrat berliang seperti konkrit, keluli, batu-bata dan kayu."
   },
   "EP-700": {
    "pillars": [
     {
      "title": "Meresap dan mengedap",
      "desc": "Epoksi berkelikatan rendah yang meresap ke dalam konkrit, mengikat habuk permukaan dan menutup liang sebelum salutan lantai."
     },
     {
      "title": "Satu primer untuk rangkaian",
      "desc": "Serasi dengan sistem lantai epoksi dan PU Touchstone, mortar epoksi dan lapisan meratakan sendiri."
     },
     {
      "title": "Campuran 1 : 1 mudah",
      "desc": "Penggelek, berus atau semburan udara 0.3–0.5 kg/m² untuk dua lapisan; hayat periuk kira-kira 30 minit pada 28 °C."
     }
    ],
    "value": "Primer yang mengedap dan terikat kukuh menghalang lantai resin daripada mengelupas atau melepuh. EP-700 juga sebahagian daripada sistem anti-pengkarbonatan dan perlindungan kimia; jika kelembapan substrat melebihi 5 %, lembaran data menggandingkannya dengan EP-703 sebagai penghalang lembapan.",
    "lede": "TOUCHSTONE EPO PRIMER EP-700 ialah primer epoksi berasaskan pelarut dua komponen yang meresap dan mengedap konkrit. Ia memberi asas kukuh bagi salutan lantai epoksi dan PU serta menjadi sebahagian daripada sistem anti-pengkarbonatan dan perlindungan kimia."
   },
   "EP-700NS": {
    "pillars": [
     {
      "title": "Label Hijau, tanpa pelarut",
      "desc": "Primer epoksi tanpa pelarut dengan pensijilan Label Hijau, sesuai untuk bangunan berpenghuni dan ruang tertutup."
     },
     {
      "title": "Resapan dalam",
      "desc": "Kelikatan rendah membolehkannya meresap ke dalam konkrit dan mengedap permukaan sebagai primer ikatan lantai epoksi dan PU."
     },
     {
      "title": "Masa kerja panjang",
      "desc": "Nisbah campuran 3 : 1 dengan hayat periuk 8 jam atau lebih memberi masa untuk kawasan luas; 0.2–0.3 kg/m²."
     }
    ],
    "value": "EP-700NS membolehkan projek yang mempunyai keperluan kualiti udara dalaman atau bangunan hijau mengekalkan langkah primer yang sama seperti lantai biasa, tanpa bau pelarut di tapak. Rintangan asid dan alkali sesuai untuk lantai makanan, kesihatan dan industri ringan."
   },
   "EP-703": {
    "pillars": [
     {
      "title": "Kekuatan mampatan tinggi",
      "desc": "≥ 700 kgf/cm² (ASTM D695) sebagai mortar berisi kuarza untuk tapak mesin, tapak tiang dan lantai haus tinggi."
     },
     {
      "title": "Mengikat konkrit lama dan baharu",
      "desc": "Digunakan tulen sebagai agen ikatan antara konkrit sedia ada dan baharu pada 0.3–0.4 kg/m²."
     },
     {
      "title": "Label Hijau, tanpa pelarut",
      "desc": "Dicampur dengan pasir silika dari 1 : 4 hingga 1 : 10 untuk meratakan, menambat dan lapisan kalis lembap."
     }
    ],
    "value": "Satu resin meliputi beberapa kerja pembaikan dan penyediaan — penambatan, perataan, kalis lembap dan pembaikan tepi — yang memudahkan perolehan dan logistik tapak. Nilai kekuatan yang didokumenkan (mampatan ≥ 700, lenturan ≥ 800 kgf/cm²) memberi asas reka bentuk yang jelas kepada jurutera.",
    "lede": "TOUCHSTONE EPO GROUT EP-703 ialah grout epoksi Label Hijau yang dicampur dengan pasir silika untuk menghasilkan mortar bertetulang kuarza. Ia juga digunakan sebagai lapisan kalis lembap dan agen ikatan antara konkrit lama dan baharu."
   },
   "EP-703-8": {
    "pillars": [
     {
      "title": "Mortar meratakan sendiri",
      "desc": "Epoksi berisi kuarza yang mengalir menjadi permukaan rata; 2.0 kg/m² memberi ketebalan kira-kira 2 mm."
     },
     {
      "title": "Lapisan bawah kalis lembap",
      "desc": "Membentuk lapisan resin padat di bawah kemasan lantai dan meratakan lantai yang haus atau diserang bahan kimia."
     },
     {
      "title": "Mudah dipasang",
      "desc": "Campuran 2 : 1 dengan pasir silika 1 : 1.5, diratakan dengan kulir bergerigi dan dikemas dengan penggelek berpaku."
     }
    ],
    "value": "EP-703-8 memulihkan asas yang rata dan kukuh sebelum salutan lantai baharu, supaya kemasan berprestasi seperti yang ditetapkan tanpa menampakkan kerosakan lama. Ia juga mengisi konkrit sarang lebah dan membaiki tepi sambungan, mengurangkan bilangan produk di tapak."
   },
   "EP-706H": {
    "pillars": [
     {
      "title": "Tiada logam berat",
      "desc": "Diformulasi tanpa logam berat untuk takungan air minuman dan tangki yang bersentuhan dengan makanan."
     },
     {
      "title": "Tanpa pelarut, jernih",
      "desc": "Epoksi 100 % pepejal yang matang menjadi filem jernih dan tahan lama tanpa pelarut dibebaskan dalam tangki tertutup."
     },
     {
      "title": "Lapik bertetulang",
      "desc": "Dipasang bersama tikar gentian kaca pada konkrit atau keluli; campuran 2 : 1, hayat periuk 30 minit setiap 100 g pada 25 °C."
     }
    ],
    "value": "Bagi utiliti air, hospital dan kilang makanan, EP-706H menyediakan lapik yang dibina untuk perkhidmatan air minuman serta pendedahan asid, alkali dan lelasan. Lembaran data memerlukan pematangan penuh sebelum pengisian; kelulusan air minuman perlu disahkan mengikut bidang kuasa setiap projek.",
    "lede": "EP-706H ialah salutan epoksi lut sinar tanpa pelarut yang tidak mengandungi logam berat. Ia direka untuk takungan air minuman dan tangki yang bersentuhan dengan makanan, serta tahan air, asid dan alkali."
   },
   "EP-708": {
    "pillars": [
     {
      "title": "Kekuatan tinggi",
      "desc": "Selepas matang: mampatan ≥ 45 MPa, lenturan ≥ 20 MPa dan tegangan ≥ 8 MPa."
     },
     {
      "title": "Menegak dan di atas kepala",
      "desc": "Konsistensi pes kekal di tempatnya pada dinding, tepi dan soffit tanpa melendut."
     },
     {
      "title": "Pelbagai substrat",
      "desc": "Membaiki dan mengikat konkrit, keluli dan kayu; dipasang dengan kulir atau pisau dempul di atas primer EP-700."
     }
    ],
    "value": "EP-708 membolehkan pasukan penyelenggaraan membaiki tepi yang pecah, sambungan, tapak tiang dan retakan dengan satu bahan dan mengembalikan kawasan kepada perkhidmatan tanpa acuan. Pengecutan terkawal mengekalkan sentuhan penuh dengan substrat, penting bagi pembaikan yang menanggung beban."
   },
   "EP-3041": {
    "pillars": [
     {
      "title": "Tanpa sambungan, mudah dibersihkan",
      "desc": "Epoksi meratakan sendiri kira-kira 1.2 kg/m² setiap mm membentuk lantai berkilat tanpa sambungan yang cepat dicuci."
     },
     {
      "title": "Tahan minyak dan bahan kimia",
      "desc": "Tahan air, minyak dan percikan bahan kimia biasa di kilang, dapur dan bengkel."
     },
     {
      "title": "Tahan haus",
      "desc": "Filem tebal dan keras dengan pepejal melebihi 70 % untuk lalu lintas industri ringan."
     }
    ],
    "value": "Untuk kawasan pengeluaran dan makanan, EP-3041 memberi lantai bebas habuk dan bersih yang menyokong rutin pembersihan serta mengurangkan penyelenggaraan antara pengubahsuaian. Ia dipasang di atas primer EP-700 dalam satu jujukan tuang, ratakan dan gelek."
   },
   "EP-3046": {
    "pillars": [
     {
      "title": "Tanpa pelarut, bau rendah",
      "desc": "Epoksi mematuhi piawaian bangunan hijau untuk hospital, sekolah dan premis makanan yang tidak menerima bau pelarut."
     },
     {
      "title": "Tanpa sambungan, bersih",
      "desc": "Mengalir menjadi lantai licin berkilat tinggi tanpa sambungan tempat kotoran atau air berkumpul."
     },
     {
      "title": "Tahan tumpahan",
      "desc": "Tahan minyak, air dan percikan bahan kimia biasa; kira-kira 1.2 kg/m² setiap mm ketebalan."
     }
    ],
    "value": "EP-3046 ditetapkan di tempat kebersihan lantai dan kualiti udara dalaman sama penting, seperti bilik bersih, dapur dan wad. Set 6 : 1 dan kaedah tuang-dan-gelek memudahkan pemasangan bagi kontraktor.",
    "lede": "TOUCHSTONE EPO-COAT EP-3046 ialah salutan lantai epoksi dua komponen tanpa pelarut yang mematuhi piawaian bangunan hijau. Ia membentuk lantai yang licin, tanpa sambungan dan tahan bahan kimia."
   },
   "EP-6100": {
    "pillars": [
     {
      "title": "Perlindungan filem nipis",
      "desc": "Epoksi berpepejal tinggi dengan berus atau penggelek 0.3–0.5 kg/m² setiap lapisan untuk kemasan berkilat tanpa sambungan."
     },
     {
      "title": "Daya litup baik",
      "desc": "Menutup substrat dengan sekata — berguna untuk memperbaharui lantai yang haus atau ditampal."
     },
     {
      "title": "Rintangan kimia",
      "desc": "Tahan bahan kimia biasa dan mudah dibersihkan di dapur, kilang dan koridor."
     }
    ],
    "value": "EP-6100 ialah cara menjimatkan untuk melindungi dan menyegarkan lantai konkrit apabila lapisan meratakan sendiri yang tebal tidak diperlukan. Set 6 : 1 dengan hayat periuk kira-kira 40 minit sesuai untuk kumpulan kecil yang bekerja mengikut kawasan."
   },
   "KD-802": {
    "pillars": [
     {
      "title": "Warna stabil UV",
      "desc": "Akrilik berasaskan air yang mengekalkan warnanya di bawah cahaya matahari di gelanggang luar."
     },
     {
      "title": "Anjal dan tahan haus",
      "desc": "Pemanjangan 85 % dan kekuatan tegangan 76 kgf/cm² (ASTM D412) menahan retakan dan haus."
     },
     {
      "title": "Satu komponen",
      "desc": "Kacau dan gelek dua lapisan kira-kira 0.2–0.4 kg/m² setiap satu; kering permukaan dalam 30 minit."
     }
    ],
    "value": "Sebagai permukaan permainan sistem gelanggang sukan KD, KD-802 menentukan warna, ketahanan haus dan rupa gelanggang. Berasaskan air dan tidak toksik, ia sesuai untuk sekolah, gelanggang komuniti dan taman permainan, dan salutan semula mudah apabila permukaan diperbaharui."
   },
   "KD-803": {
    "pillars": [
     {
      "title": "Lapisan kusyen",
      "desc": "Lapisan tengah berasaskan air satu komponen yang membina badan sistem gelanggang sukan."
     },
     {
      "title": "Mengikat sistem",
      "desc": "Melekat pada lapisan perata KD-805 dan menjadi asas bagi salutan atas KD-802."
     },
     {
      "title": "Kulir atau penyapu getah",
      "desc": "Kira-kira 0.4–0.6 kg/m² setiap lapisan; kering permukaan dalam 30 minit."
     }
    ],
    "value": "KD-803 menentukan kerataan dan keselesaan gelanggang di bawah kaki. Digunakan dalam sistem KD lengkap — primer, perata, lapisan tengah dan atas — pemilik mendapat satu pembekal untuk keseluruhan binaan.",
    "lede": "TOUCHSTONE MIDDLE KOTE KD-803 ialah salutan berasaskan air satu komponen yang digunakan sebagai lapisan tengah (kusyen) sistem gelanggang sukan. Ia tahan cuaca dan melekat dengan baik pada lapisan perata."
   },
   "SP-168": {
    "pillars": [
     {
      "title": "Penghalau air tidak kelihatan",
      "desc": "Kalium metil silikat meresap ke dalam substrat dan menjadikan air bermanik tanpa membentuk filem."
     },
     {
      "title": "Substrat kekal bernafas",
      "desc": "Wap lembapan masih boleh keluar, membantu mencegah pertumbuhan kulat."
     },
     {
      "title": "Dos rendah",
      "desc": "Dicairkan dengan air; satu baldi 18 kg merawat 22–120 m² bergantung pada keliangan, atau 0.1–0.2 % sebagai bahan tambah cat."
     }
    ],
    "value": "SP-168 ialah rawatan kos rendah untuk jubin bumbung, konkrit, gipsum dan permukaan bersimen yang mengurangkan serapan air, lekatan habuk dan kekerapan pembersihan. Sebagai bahan tambah, ia juga meningkatkan rintangan air cat dalaman rendah VOC.",
    "lede": "SP-168 ialah larutan meresap berasaskan air yang membentuk lapisan penghalau air yang tidak kelihatan di dalam substrat, mengurangkan luluhawa dan pertumbuhan kulat. Ia juga boleh menggantikan pelaras pH biasa dalam cat berasaskan air."
   },
   "UT-100": {
    "pillars": [
     {
      "title": "Merentangi retak rambut",
      "desc": "Pemanjangan ≥ 250 % membolehkan filem bergerak bersama substrat di bawah jubin, lapisan simen dan kemasan."
     },
     {
      "title": "Bernafas, berasaskan air",
      "desc": "Membran akrilik yang membenarkan wap lembapan keluar dari konkrit; tidak berbau semasa penggunaan."
     },
     {
      "title": "Sistem dua lapisan mudah",
      "desc": "Satu komponen di atas primer UT-202; dua lapisan kira-kira 0.8 kg/m² setiap satu dengan penggelek atau berus."
     }
    ],
    "value": "UT-100 ialah pilihan praktikal untuk kalis air bilik mandi, dapur, bilik dobi dan kawasan konkrit dalaman atau berbumbung lain sebelum dijubin atau dikemaskan. Ia berasaskan air dan tidak berbau semasa penggunaan, jadi bangunan berpenghuni boleh dirawat dengan gangguan minimum. Ia tidak bertujuan untuk permukaan yang terdedah kepada panas dan hujan.",
    "spine_subject": "Bilik basah dalaman dan kawasan berbumbung, bawah jubin"
   },
   "UT-100F": {
    "pillars": [
     {
      "title": "Di bawah jubin dan kemasan",
      "desc": "Lapisan tengah anjal kelabu perak untuk bilik mandi, kawasan basah, pasu tanaman dalaman dan sambungan sejuk lantai."
     },
     {
      "title": "Binaan tebal",
      "desc": "Konsistensi seperti pes membolehkan lapisan tebal dalam satu laluan berus atau penggelek."
     },
     {
      "title": "Berasaskan air",
      "desc": "Satu komponen, tidak toksik dan tidak berbau; dipasang di atas satu atau dua lapisan primer berasaskan air."
     }
    ],
    "value": "Kebocoran kawasan basah mahal dibaiki selepas jubin dipasang. UT-100F meletakkan lapisan anjal berterusan di bawah kemasan, termasuk pada sambungan dan saliran, dan formula berasaskan air sesuai untuk kerja di pangsapuri berpenghuni. Ia digunakan di dalam bangunan atau di bawah kemasan pelindung, bukan pada permukaan yang terdedah kepada cuaca.",
    "lede": "UT-100F ialah lapisan tengah anjal satu komponen yang diperbuat daripada polimer akrilik, serbuk dan bahan tambah. Ia menggabungkan keanjalan, lekatan dan kalis air untuk konkrit di kawasan basah dan di bawah kemasan.",
    "spine_subject": "Bilik mandi dan kawasan basah, di bawah jubin dan kemasan"
   },
   "UT-202": {
    "pillars": [
     {
      "title": "Ikatan lebih baik",
      "desc": "Emulsi terubah suai yang meningkatkan lekatan mortar simen, lepa dan lapisan skrid."
     },
     {
      "title": "Kurang retak pengecutan",
      "desc": "Ditambah ke dalam campuran, ia mengurangkan pengecutan serta meningkatkan kekuatan tegangan dan rintangan air."
     },
     {
      "title": "Primer untuk sistem",
      "desc": "Juga primer bagi UT-100, UT-1006 dan sistem gelanggang sukan KD."
     }
    ],
    "value": "Sedikit UT-202 meningkatkan ketahanan pembaikan dan lepa berasaskan simen, mengurangkan kerja semula akibat lepa berongga atau retak. Berasaskan air, ia mudah dikendalikan dan disimpan di tapak."
   },
   "UT-202M": {
    "pillars": [
     {
      "title": "Primer meresap",
      "desc": "Primer berasaskan air yang meresap ke dalam konkrit, lepa dan papan simen gentian untuk menguatkan permukaan."
     },
     {
      "title": "Meningkatkan lekatan",
      "desc": "Memberi salutan kalis air dan hiasan asas yang seragam pada substrat mineral berliang."
     },
     {
      "title": "Bau rendah, cepat kering",
      "desc": "Kering dalam 1–2 jam pada 25 °C; 0.1–0.2 kg/m² setiap lapisan dengan penggelek, berus atau semburan."
     }
    ],
    "value": "Primer yang sepadan mengurangkan pengelupasan dan kemasan bertompok pada substrat berliang. VOC rendah dan bau rendah menjadikan UT-202M sesuai untuk ruang dalaman dan bangunan berpenghuni."
   },
   "UT-204": {
    "pillars": [
     {
      "title": "Penghalau air dan minyak",
      "desc": "Rawatan silana–siloksana meresap yang mengurangkan serapan air dan kesan minyak pada permukaan mineral."
     },
     {
      "title": "Rupa semula jadi",
      "desc": "Tidak membentuk filem dan telap wap, jadi fasad kekal rupanya dan boleh bernafas."
     },
     {
      "title": "Pekat",
      "desc": "Dicairkan kira-kira 1 : 10–16 dengan air; prestasi penuh selepas 7 hari. Pengangkutan bebas ADR."
     }
    ],
    "value": "UT-204 membantu pemilik memastikan fasad, batu dan bata kekal bersih lebih lama dengan mengurangkan alga, coretan gelap dan kemasukan klorida ke dalam konkrit. Bekalan pekat mengurangkan isi padu pengangkutan, dan berus, penggelek atau semburan HVLP sesuai untuk kerja baharu dan penyelenggaraan.",
    "lede": "UT-204 ialah rawatan penghalau air dan minyak untuk substrat mineral berliang. Ia meresap ke dalam kapilari permukaan untuk membentuk rangkaian telap wap yang mengurangkan serapan air, kekotoran dan pertumbuhan biologi tanpa mengubah rupa substrat."
   },
   "UT-211SF": {
    "pillars": [
     {
      "title": "Menghentikan kebocoran aktif",
      "desc": "Mula bertindak balas dengan air dalam kira-kira 20 s dan selesai dalam kira-kira 2 minit, menutup retakan dan rongga berair."
     },
     {
      "title": "Satu komponen",
      "desc": "Tanpa pencampuran; kekal boleh diproses ketika kering dan boleh dipercepat dengan sehingga kira-kira 5 % pemangkin."
     },
     {
      "title": "Lebih selamat dikendalikan",
      "desc": "Tanpa pelarut, bebas ftalat, tidak mudah terbakar dan bebas ADR untuk pengangkutan."
     }
    ],
    "value": "UT-211SF memberi pasukan penyelenggaraan tindak balas pertama yang pantas terhadap air mengalir di ruang bawah tanah, terowong dan lubang galian. Seperti dinyatakan dalam lembaran data, ia biasanya digunakan untuk pra-pengedap sebelum resin pengedap jangka panjang seperti UT-230, supaya pembaikan kekal dapat disiapkan dalam keadaan kering."
   },
   "UT-233": {
    "pillars": [
     {
      "title": "Mengekalkan rupa asal",
      "desc": "Filem lut sinar yang tidak menguning melindungi jubin, batu dan konkrit hiasan tanpa mengubah rupanya."
     },
     {
      "title": "Berasaskan air",
      "desc": "VOC rendah dan tidak toksik; kering kira-kira 1 jam pada 25 °C."
     },
     {
      "title": "Litupan cekap",
      "desc": "0.15–0.2 kg/m² setiap lapisan dengan penggelek atau semburan; satu baldi 18 kg meliputi 90–120 m²."
     }
    ],
    "value": "UT-233 membolehkan pemilik melindungi fasad dan permukaan berjubin daripada air tanpa menanggalkan kemasan atau mengubah reka bentuk, mengelakkan kos dan gangguan memasang jubin semula."
   },
   "UT-302": {
    "pillars": [
     {
      "title": "Pemanjangan tinggi",
      "desc": "≥ 800 % (ASTM D412) membolehkan membran mengikut pergerakan substrat dan merentangi retakan."
     },
     {
      "title": "Terikat sepenuhnya",
      "desc": "Melekat terus pada konkrit, mengehadkan air bergerak di bawah membran."
     },
     {
      "title": "Dipasang sejuk",
      "desc": "Tanpa obor atau pemanasan; berus, penggelek atau kulir dalam dua lapisan kira-kira 1.0–1.5 kg/m²."
     }
    ],
    "value": "UT-302 sesuai untuk dek bumbung, pasu tanaman, papak podium dan dinding bawah tanah yang memerlukan membran bitumen yang lasak dan anjal. Pemasangan sejuk mengelakkan kerja panas dan risiko kebakarannya di tapak."
   },
   "UT-501": {
    "pillars": [
     {
      "title": "Keanjalan merentangi retak",
      "desc": "Pemanjangan ≥ 300 % dan kekuatan tegangan ≥ 12 kgf/cm² (ASTM D412) membolehkan membran bergerak bersama struktur."
     },
     {
      "title": "Tanpa sambungan, tanpa pelarut",
      "desc": "Dipasang sejuk dan 100 % pepejal; rata menjadi filem berterusan tanpa tindihan atau sambungan yang tahan air bertakung."
     },
     {
      "title": "Sepadan sistem",
      "desc": "Di atas primer DT-004 dan, jika terdedah, di bawah salutan atas DT-003A; empat warna tersedia."
     }
    ],
    "value": "UT-501 meliputi bumbung, kawasan basah, balkoni, pasu tanaman dan ruang bawah tanah, jadi satu produk dan satu kru boleh mengendalikan kebanyakan kerja kalis air bangunan. Hayat periuk sekurang-kurangnya 1 jam memberi masa untuk perincian teliti pada saliran, dinding tegak dan penembusan."
   },
   "UT-501-15": {
    "pillars": [
     {
      "title": "Lapisan asas berdaya pulih",
      "desc": "Lapisan tengah PU anjal (Shore A 64) yang memberi gelanggang dan trek rasa yang konsisten di bawah kaki."
     },
     {
      "title": "Kuat dan anjal",
      "desc": "Tegangan 41 kgf/cm², koyakan 20 kgf/cm dan pemanjangan melebihi 300 % (ASTM D412 / D624)."
     },
     {
      "title": "VOC rendah, tanpa pelarut",
      "desc": "Tidak berbau semasa penggunaan; sesuai untuk sekolah, tadika dan gimnasium dalaman."
     }
    ],
    "value": "UT-501-15 menggabungkan kalis air dan kusyen dalam satu lapisan, melindungi papak di bawah gelanggang sambil memberi permukaan permainan yang rata. Ia dipasang dengan kulir di atas primer DT-004 dan dikemas dengan DT-003A."
   },
   "UT-501G": {
    "pillars": [
     {
      "title": "Bersijil Label Hijau",
      "desc": "Membran PU mesra alam tanpa pelarut untuk projek yang mempunyai keperluan bangunan hijau."
     },
     {
      "title": "Filem tebal dan anjal",
      "desc": "Pemanjangan ≥ 200 % (ASTM D412); kelikatan tinggi membolehkan lapisan tebal dalam satu laluan."
     },
     {
      "title": "Tanpa sambungan, dipasang sejuk",
      "desc": "Membentuk satu membran berterusan di atas primer DT-004 yang tahan air bertakung."
     }
    ],
    "value": "UT-501G mengekalkan kaedah pemasangan PU yang biasa sambil menyokong sasaran bangunan hijau, jadi penentu spesifikasi boleh menyokong keperluan pensijilan tanpa mengubah perincian atau kru. Ia sesuai untuk balkoni, bilik mandi, pasu tanaman dan bumbung."
   },
   "UT-501U": {
    "pillars": [
     {
      "title": "Boleh terdedah tanpa salutan atas",
      "desc": "Kimia alifatik menahan penguningan di bawah cahaya matahari, jadi membran boleh kekal terdedah."
     },
     {
      "title": "Anjal dan tanpa sambungan",
      "desc": "Pemanjangan ≥ 300 % (ASTM D412) merentangi retakan; dipasang sejuk dan tanpa pelarut."
     },
     {
      "title": "Kurang langkah di tapak",
      "desc": "Hanya primer dan membran, tanpa salutan atas pelindung berasingan; hayat periuk ≥ 45 minit."
     }
    ],
    "value": "Dengan membuang langkah salutan atas, UT-501U memendekkan jadual bagi bumbung terdedah, teres dan dek podium serta mengurangkan satu lapisan untuk diselenggara. Warna kelabu, hijau dan putih tersedia untuk laluan pejalan kaki dan kawasan bumbung yang kelihatan."
   },
   "UT-511": {
    "pillars": [
     {
      "title": "Cepat kembali digunakan",
      "desc": "Masa gel ≤ 15 s; pejalan kaki selepas kira-kira 15 minit, lalu lintas ringan selepas 30 minit dan lalu lintas industri selepas 4 jam."
     },
     {
      "title": "Lasak dan anjal",
      "desc": "Tegangan ≥ 170 kgf/cm², pemanjangan ≥ 350 % dan koyakan ≥ 70 kgf/cm (ASTM D412 / D624)."
     },
     {
      "title": "100 % pepejal, bebas VOC",
      "desc": "Disembur dalam lapisan 2–3 mm dan toleran terhadap kelembapan semasa pematangan."
     }
    ],
    "value": "UT-511 digunakan apabila lapik mesti menahan lelasan, hentaman dan pendedahan kimia — tangki, saluran, kawasan pembendungan, dek dan lantai lalu lintas berat. Pematangan pantas memendekkan tempoh henti; pemasangan memerlukan peralatan semburan dua komponen dan kru terlatih.",
    "lede": "Touchstone UT-511 ialah elastomer poliurea aromatik dua komponen, 100 % pepejal dan bebas VOC. Ia cepat set, toleran terhadap kelembapan semasa pematangan, dan memberi kekuatan mekanikal tinggi, rintangan kimia, kekedapan air dan kestabilan haba."
   },
   "UT-1006": {
    "pillars": [
     {
      "title": "Pemanjangan tinggi",
      "desc": "≥ 400 % dengan kekuatan tegangan 6.5 MPa (ASTM D412), jadi filem merentangi retakan pada dinding dan bumbung."
     },
     {
      "title": "Tahan cuaca",
      "desc": "Tidak mudah melepuh, retak atau mengelupas di luar, dan melambatkan pengkarbonatan konkrit."
     },
     {
      "title": "Mudah digunakan",
      "desc": "Satu komponen; dua lapisan tanpa dicairkan di atas primer UT-202, jumlah 0.5–0.7 kg/m²."
     }
    ],
    "value": "UT-1006 melindungi dinding konkrit bertetulang, struktur penahan dan bumbung — termasuk kepingan logam dan simen gentian — dengan satu produk berasaskan air. Kesan anti-pengkarbonatan membantu melindungi konkrit daripada pecah serpih, menyokong ketahanan jangka panjang fasad."
   },
   "UT-1006I": {
    "pillars": [
     {
      "title": "Memantulkan haba suria",
      "desc": "Salutan akrilik reflektif yang menurunkan suhu permukaan bumbung dan beban penyejukan di bawahnya."
     },
     {
      "title": "Kalis air dalam lapisan sama",
      "desc": "Filem anjal (pemanjangan ≥ 250 %) mengedap bumbung daripada air sambil memantulkan haba."
     },
     {
      "title": "Sesuai pelbagai bumbung",
      "desc": "Konkrit, kepingan logam berwarna dan bumbung simen asbestos; 2–3 lapisan kira-kira 0.8 kg/m² setiap satu."
     }
    ],
    "value": "UT-1006I menggabungkan kalis air dan pantulan haba suria, jadi satu projek penyelenggaraan boleh menangani kebocoran dan haba dalaman pada bumbung kilang dan gudang. Pengurangan suhu sebenar bergantung pada warna, pendedahan dan binaan bumbung."
   },
   "UT-1022M": {
    "pillars": [
     {
      "title": "Menghentikan air bertekanan tinggi",
      "desc": "Resin berasaskan MDI hidrofobik yang berbuih hingga 20–26 kali isi padunya apabila bersentuhan dengan air."
     },
     {
      "title": "Tiada pengecutan",
      "desc": "100 % pepejal dan tanpa pelarut; buih yang matang tidak mengecut apabila struktur kering."
     },
     {
      "title": "Dari bahagian dalam",
      "desc": "Disuntik melalui pembungkus dari sisi negatif, termasuk di bawah air."
     }
    ],
    "value": "UT-1022M membolehkan pemilik menghentikan kemasukan air di ruang bawah tanah, terowong dan dinding penahan tanpa menggali permukaan luar. Tindak balas awal 30–45 s dan pengembangan penuh dalam 3–5 minit memberi kru kawalan semasa suntikan."
   },
   "UT-1022T": {
    "pillars": [
     {
      "title": "Mengedap retakan lembap dan basah",
      "desc": "Resin PU hidrofilik yang bertindak balas dengan air dan matang menjadi getah yang lasak dan fleksibel."
     },
     {
      "title": "Meresap retakan halus",
      "desc": "Kelikatan 150–400 cP untuk resapan baik ke dalam retakan sempit."
     },
     {
      "title": "Pengembangan terkawal",
      "desc": "Mengembang 1–3 kali, mengisi retakan tanpa menghasilkan retakan baharu."
     }
    ],
    "value": "UT-1022T mengedap retakan kering, lembap atau berair dalam konkrit dan boleh disuntik dari sisi negatif. Pengembangan yang terhad sesuai di lokasi yang memerlukan pengedap padat dan fleksibel berbanding buih pengembangan tinggi."
   },
   "UT-1124": {
    "pillars": [
     {
      "title": "Perlindungan tidak kelihatan",
      "desc": "Gel lut sinar yang mengekalkan rupa jubin dan grout sedia ada."
     },
     {
      "title": "Mengedap sambungan grout",
      "desc": "Meresap ke dalam garis grout, laluan kebocoran biasa di kawasan basah berjubin."
     },
     {
      "title": "Primer sendiri",
      "desc": "Satu komponen, berasaskan air dan bau rendah; berus atau penggelek tanpa primer."
     }
    ],
    "value": "UT-1124 membolehkan pemilik merawat bilik mandi dan dapur yang bocor tanpa menanggalkan jubin, mengelakkan perobohan, sisa dan masa henti. Ia sesuai untuk pangsapuri, hotel dan bangunan berpenghuni yang memerlukan kerja yang cepat dan senyap."
   },
   "UT-1490": {
    "pillars": [
     {
      "title": "Mengurangkan risiko tergelincir",
      "desc": "Meningkatkan pekali geseran dinamik jubin dan batu yang basah."
     },
     {
      "title": "Kemasan jernih",
      "desc": "Rawatan lut sinar yang mengekalkan warna dan corak lantai."
     },
     {
      "title": "Lebih mudah dibersihkan",
      "desc": "Kesan anti-kotoran; digunakan semula setiap 1–2 tahun sebagai sebahagian penyelenggaraan."
     }
    ],
    "value": "Bagi hotel, hospital, kolam renang dan dapur, UT-1490 ialah cara berimpak rendah untuk mengurangkan risiko tergelincir pada lantai sedia ada, dengan masa pematangan 30–60 minit dan tanpa memasang jubin semula. Rintangan gelincir perlu disahkan di tapak berdasarkan piawaian tempatan yang diperlukan."
   },
   "UT-3051": {
    "pillars": [
     {
      "title": "Jernih di atas jubin",
      "desc": "Salutan atas poliurea lut sinar yang mengalis air jubin dan batu sambil mengekalkan kemasannya."
     },
     {
      "title": "Lasak dan anjal",
      "desc": "Rintangan hentaman dan pemanjangan membantu filem menahan pergerakan dan penggunaan harian."
     },
     {
      "title": "Cepat kering",
      "desc": "Kering sentuh dalam beberapa minit, dengan bau rendah untuk dapur dan bilik mandi berpenghuni."
     }
    ],
    "value": "UT-3051 memberi pengurus harta cara pantas dan tidak merosakkan untuk menghentikan kebocoran melalui permukaan berjubin, supaya dapur dan bilik mandi kekal digunakan dengan masa henti minimum.",
    "lede": "Touchstone UT-3051 ialah salutan atas kalis air poliurea lut sinar untuk jubin dan batu di dapur dan bilik mandi. Ia tahan cuaca dan lelasan serta melekat dengan baik pada jubin."
   },
   "WP-714": {
    "pillars": [
     {
      "title": "Menyerlahkan ira kayu",
      "desc": "Pigmen oksida logam separa lut sinar memberi warna sambil mengekalkan ira kayu semula jadi."
     },
     {
      "title": "Diuji cuaca",
      "desc": "Tiada keabnormalan selepas luluhawa dipercepat (60 jam) dan luar (200 jam) mengikut CNS 11607."
     },
     {
      "title": "Formulasi bersih",
      "desc": "Berasaskan air; formaldehid, 8 logam berat, PAH dan Cr(VI) tidak dikesan."
     }
    ],
    "value": "WP-714 melindungi vila, dek, susur tangan dan teduhan daripada air, UV dan retakan dengan sistem berasaskan air yang mudah digunakan dan disalut semula. Keputusan ujiannya memberi pemilik dan pereka data kesihatan dan ketahanan yang didokumenkan."
   },
   "UT-230": {
    "marketing_title": "Resin fleksibel untuk pengedapan retakan kekal",
    "pillars": [
     {
      "title": "100 % pepejal",
      "desc": "Tiada pelarut atau air untuk tersejat, jadi resin yang matang kekal padat tanpa pengecutan."
     },
     {
      "title": "Kelikatan rendah",
      "desc": "260 / 150 cP (A / B) membolehkan resin masuk ke retakan halus pada tekanan pam rendah."
     },
     {
      "title": "Fleksibel selepas matang",
      "desc": "Pemanjangan ≥ 70 % dan kekedapan air ≥ 2 bar membolehkan pengedap mengikut pergerakan retakan."
     }
    ],
    "value": "UT-230 digunakan sebagai pengedap jangka panjang dalam pembaikan konkrit dan batu-bata, selalunya selepas kebocoran aktif dihentikan. Campuran 1 : 1 mengikut isi padu sesuai dengan pam satu atau dua komponen, dan bahan dihantar bebas ADR, memudahkan pengangkutan dan penyimpanan."
   }
  }
 }
};
  window.TS_BROCHURE_COPY.keys = {"DT-003A": [2, 4, 7, 8], "DT-004": [1, 3, 8, 9], "EP-700": [2, 3], "EP-700NS": [2, 3, 4, 5], "EP-703": [1, 4, 5, 6], "EP-703-8": [1, 2, 3], "EP-706H": [0, 1, 2], "EP-708": [2, 3, 4, 5], "EP-3041": [2, 4, 5, 6], "EP-3046": [1, 3, 4], "EP-6100": [1, 2, 3], "KD-802": [2, 3, 4, 5], "KD-803": [1, 2, 3], "SP-168": [1, 3, 5, 6], "UT-100": [1, 2, 3], "UT-100F": [], "UT-202": [], "UT-202M": [1, 2, 3], "UT-204": [2, 4, 5, 6], "UT-211SF": [4, 6, 7, 8], "UT-230": [], "UT-233": [0, 1, 2], "UT-302": [0, 1, 2], "UT-501": [6, 7, 8, 9], "UT-501-15": [4, 5, 6, 7], "UT-501G": [6, 7, 8, 9], "UT-501U": [1, 2, 4, 5], "UT-511": [1, 2, 6, 12], "UT-1006": [2, 3, 4, 5], "UT-1006I": [2, 3, 4, 7], "UT-1022M": [1, 4, 6, 7], "UT-1022T": [1, 2, 5, 6], "UT-1124": [], "UT-1490": [], "UT-3051": [], "WP-714": [5, 8, 9, 10]};
})();
