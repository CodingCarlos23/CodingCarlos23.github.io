# Portfolio rebuild

## Project direction

- Rebuild the existing website as a personal portfolio hosted on GitHub Pages.
- The existing page design and implementation can be replaced during the rebuild.
- Preserve `Crater Project.pdf` and its contents. Keep it accessible from the rebuilt site; preserve its existing public URL where practical.
- Focus on portfolio content with light interaction.

## Chosen tools

| Tool | Role | Decision |
| --- | --- | --- |
| Astro | Main framework for pages, shared layouts, and reusable components; generate static output for GitHub Pages. | Use as the foundation. |
| Lucide | Consistent SVG icons for navigation, links, downloads, and other UI. | Include. |
| Three.js | Browser-based 3D visuals and interactions. | Include; decide the specific scene with the design. |
| React | Interactive components embedded in Astro pages. | Available when needed; keep ordinary portfolio content in Astro. |
| Motion | Animation effects such as fades, element entrances, and scroll-triggered transitions. | Planned for a later phase. |

Tailwind CSS and TypeScript were recommended, but have not been explicitly selected by the user. Do not describe them as confirmed requirements.

## Design ideas

- Aim for a space theme with a black background and a starfield effect.
- Use a calm near-black space background, white stars, and a retro warm-white palette for planets and rings. Use calming royal-blue gradients and accents for typography and controls.
- The user plans to create a Moon-and-wolves Three.js scene later. Treat this as a future addition, not a scene to build now.
- The starfield uses 180 stars: 1–1.5px white dots and 3–5px four-point, five-point, and eight-point CSS star shapes with staggered bright-to-dim twinkles lasting 1.4–3.2 seconds. Some stars grow to varied peak sizes as they brighten and shrink as they dim. Keep text readable over stars and gradients, and respect reduced-motion preferences for animated effects.
- Star positions use seeded random coordinates across the full viewport for natural scattering without repeating diagonal patterns; the layout stays consistent between builds.
- The hero leads with a large Carlos Deleon headline, a medium-sized “Hey, I'm,” and the quote “Exploring the space between coding, data, and 3D modeling. Building things and learning things along the way.” Both hero links are colored buttons. The old scroll labels are removed. A shallow royal-blue Three.js photo frame with a blank navy inset gently rocks left and right through ±0.22 radians, keeping its front facing the viewer; it stacks below the text on mobile, loads when visible, pauses offscreen, and stays still for reduced motion. If WebGL is unavailable, Three.js uses its SVG renderer with the same animation; a static SVG remains the final fallback. Renderer failures log browser console warnings, and renderer/motion state is exposed through the box's data attributes.
- Portfolio order: 01 X-AutoMap (featured research with Published article and View on GitHub links only), 02 Roulette Odds Calculator (opens `/roulette/`), 03 crater 3D simulation (direct PDF link), 04 Blender & 3D art (links to https://www.behance.net/codingcarlos), 05 Video games (Mirror Mage and WizardLastStand showcase placeholders), 06 person behind the pixels (copy to be edited later).
- Blender and video games have dedicated sections beneath the selected projects. The Blender card links directly to Carlos's Behance profile; individual Behance works have not been verified. Both game cards have decorative SVG artwork and clearly labeled pending screenshots, descriptions, and play links; do not invent game mechanics, engines, or URLs. Games sit side by side on desktop and stack on mobile.
- The hero's secondary button is “Find me on LinkedIn,” linking to https://www.linkedin.com/in/carlos-deleon-/; the navigation GitHub link remains. A seventh “Things I like” section after About lists Carlos's stated interests: video games, technology, wolves, God (Christian), space, and burgers & fries as a favorite meal. It uses Lucide icons and a responsive card grid.
- Preserve the Things I like icons and text. `InterestModel.astro` adds decorative small Three.js models below them: transparent outlined controller and processor, grey low-poly wolf, ivory Christian cross, blue ringed planet, and colored burger/fries. Models gently rock/bob, load when visible, pause offscreen/when hidden, stay still for reduced motion, and support WebGL/SVG/static fallbacks and resource cleanup.
- Interest model style: controller is a simple unfilled wireframe silhouette with wireframe controls; wolf has filled flat grey triangular faces with visible dark wireframe edges; planet/rings/moon are unfilled wireframe; burger and fries retain colors with low polygon counts, flat shading, and triangular edge overlays. Technology and Christian cross keep their previous styles. Preserve card icons/text.
- Beneath the X-AutoMap research description, a full-width “Continued work at BNL” subsection covers subsequent detection-model integrations, live mosaic visualization, AI-assisted feature location, and configuration/scan workflow improvements. It uses two feature columns on desktop, stacking on mobile. Keep it distinct from the published study's results. X-AutoMap has only two displayed links: Published article and View on GitHub; omit preprint and duplicate development links.
- Carlos confirmed that StarDist, live mosaic visualization, elemental-group switching, AI-assisted feature location, and advanced mosaic scanning across several elemental groups with intensity ranges for each element work. YOLO has not been completed; do not present it as a completed contribution even though it appears in repository commits. Prioritize this user-confirmed status over commit-message inferences.
- The research description explicitly identifies OpenCV-based computer vision, as used in the published paper. A compact “Built with” line lists Python, OpenCV, NumPy, Qt/PySide6, and Bluesky QueueServer. StarDist and AI-assisted additions remain described in Continued work at BNL.
- The X-AutoMap description starts with a plain-language overview beneath the project title and before the first-author paragraph: it explains elemental XRF maps, selection by researcher-defined criteria, and automated detailed follow-up scans that focus scanning time on regions of interest.
- X-AutoMap artwork uses `Beamline.astro`: a stylized royal-blue Three.js instrument on a platform, a sample with elemental particles, and a warm-white beam. The carriage, beam, and scan marker move together vertically across the sample. This is illustrative artwork, not a mechanically accurate HXN model. It loads when visible, pauses offscreen/when the tab is hidden, keeps a centered still pose for reduced motion, and falls back to Three.js SVG rendering or static SVG with console warnings and `data-renderer`/`data-motion` state.
- The beamline's compact dark connector is attached to the tilting head so it rotates and moves with the scanner, with clearance from the pillar and distinct faces to avoid clipping/flicker. The sample has ten small particles with seeded random positions, varied sizes/orientations, and minimum spacing for sparse natural scattering.
- The beamline scans all seven sample rows in a serpentine pattern: its head tilts to sweep the beam/centered circular marker across each row, then the carriage steps vertically along the pillar. It starts at the top, works down to the bottom, then reverses row order upward without a reset jump. The beam follows the aperture and marker; the previous horizontal line through the circle is removed. Reduced motion holds the head and marker centered.
- The roulette card now uses `RouletteScene.astro` instead of the single chip: a central royal-blue roulette wheel with ivory dividers, a slowly spinning rotor, an ivory ball continuously orbiting the rim, and three smaller blue/ivory chips floating behind it. It is decorative so the whole calculator link still works. It uses lazy loading, visibility pausing, reduced-motion still poses, WebGL/SVG/static fallbacks, and resource cleanup like the beamline. The older `SpinningBox` chip variant remains available but is not displayed on the homepage.
- X-AutoMap's primary research link is https://doi.org/10.1002/aidi.202600006: “Autonomous X-Ray Fluorescence Mapping for Nanoscale Chemical Speciation of Fine Particulate Matter,” published in Advanced Intelligent Discovery on June 10, 2026, with Carlos Deleon listed first, followed by Dmitri Gavrilov, Peggy O’Day, and Ajith Pattammattel. Publication verified from Wiley and the BNL HXN publications listing on October 13, 2026. Keep https://arxiv.org/abs/2511.09975 and its PDF labeled as the November 2025 preprint. The PM study reports approximately 10 hours of targeted acquisition versus over 44 hours estimated for a uniform full-area high-resolution scan; keep this result specific to that study. The preprint links the earlier `CodingCarlos23/X-AutoMap` repository. The portfolio's current software link is https://github.com/CodingCarlos23/X-AutoMap-HXN; its August–October 2026 contributions include model integrations, workflow improvements, live mosaic viewing, and AI-assisted feature location. Do not attribute those later additions to the published study.
- The `/roulette/` Astro page renders the body of the original calculator with isolated styling, back-to-portfolio navigation, and a GitHub source link. The original app, MIT license, and tests are vendored in `public/roulette-app/` from commit `43439f8c5bf3935650823a811d21bc1ed5596188` of `CodingCarlos23/roulette-odds-calculator`; see its `SOURCE.md`. The page uses local classic deferred scripts in their original order and requires no backend. Upstream updates must be synced explicitly. Run `node --test public/roulette-app/roulette.test.js` to check its odds calculations.
- Astro's Vite config pre-bundles `three` and its SVG renderer together to avoid late dependency discovery invalidating browser imports during local development. After dependency changes, hard-refresh if the browser reports `504 (Outdated Optimize Dep)`.
- The roulette project artwork is a slowly spinning Three.js blue chip with ivory inserts wrapping continuously across both faces and the rim, and no numbers. It shares the hero object's renderer lifecycle through the `shape="chip"` variant of `SpinningBox.astro`, including lazy loading, reduced motion, and renderer fallbacks.
- The chip's slightly smaller navy center and thicker ivory ring meet the inner ends of its rim inserts. The hero photo frame supports pointer dragging through full rotations, including viewing its back; releasing smoothly returns it to the default front-facing rocking pose. Arrow keys provide the same interaction while held, and releasing returns it home. Reduced motion keeps idle movement off and makes resets immediate. The chip remains decorative so its project link works normally.

## Implementation guidance

- Develop and preview locally. Astro builds the deployable HTML, CSS, JavaScript, and assets.
- Target static hosting: GitHub Pages does not provide a backend runtime. Avoid features that require a running server.
- Use shared Astro layouts and components for consistent navigation, project cards, and page structure.
- Add React through Astro's integration when an interaction benefits from it; hydrate only components that need browser-side behavior.
- Use Lucide icons with accessible labels for icon-only controls.
- Keep Three.js scenes responsive, load them only where needed, and respect reduced-motion preferences. Keep portfolio content usable if 3D cannot load.
- Start with CSS for simple hover and focus effects; add Motion later when a concrete animation needs it.
- Make the site work on mobile and support keyboard navigation and visible focus states.
- Keep the crater PDF available through a direct link even if an embedded preview is also provided.
- Use a GitHub Actions build-and-deploy workflow when setting up publication. For this user-site repository, the default deployment is at the domain root.

## Current status

The Astro starter lives in `src/`, with shared CSS in `src/styles/global.css`. Use `npm run dev`, `npm run build`, and `npm run preview`. Astro, Lucide, and Three.js are npm dependencies; the initial page uses Astro, Lucide, plain CSS, and a CSS-animated starfield with staggered fades, shimmers, pulses, and glimmers. Stars stay static when reduced motion is preferred. React and Motion remain deferred, as does the user's Moon-and-wolves scene.

The crater PDF is preserved at the repository root and copied into `public/Crater Project.pdf` for Astro to publish at its original URL. Keep these copies identical if the PDF is updated. Legacy root HTML files are references, not Astro entry points. Deployment is not yet configured.

## AI helpers and connection status

Website dependencies and AI helpers are separate. Astro, Lucide, and Three.js are installed in the project; this does not install or connect their AI documentation tools.

- **Astro Docs MCP:** A free hosted documentation service at `https://mcp.docs.astro.build/mcp`. It does not require downloading a local server, but it must be configured and connected to the assistant before its tools can be used. Once connected, the assistant can query it for relevant Astro documentation and guidance. It is not a separate autonomous coding teammate and does not edit this project itself. **Not connected yet.** Until connected, use the [official Astro docs](https://docs.astro.build/en/guides/build-with-ai/) through web browsing.
- **Lucide:** Read the [AI documentation index](https://lucide.dev/llms.txt) or [full documentation bundle](https://lucide.dev/llms-full.txt) directly through web tools. No installation or MCP connection is needed.
- **React:** The [AI documentation index](https://react.dev/llms.txt) is also directly readable through web tools, with no installation needed. React integration in the website remains deferred.
- **Motion AI Kit:** Its skill and MCP features require setup. The kit has free documentation tooling and additional paid Motion+ features. **Not installed or connected.** Revisit when adding animation; see the [official installation guide](https://motion.dev/docs/ai-kit-install).
- **Three.js:** No official dedicated AI helper was identified in the October 9, 2026 check. Use official documentation and examples; do not describe community tools as official integrations.

The starter was built using official documentation accessed through web browsing, not through connected AI helpers. More references are in the README's AI development resources section. Update these status notes if helpers are actually connected or installed; do not infer connection merely from a documented URL.

Update this document as implementation choices are made.

## Local portfolio content expansion (October 23, 2026)
- User authorized filling portfolio content from pasted GitHub/LinkedIn profiles, keeping all work local without publishing, committing, or pushing.
- About, BNL experience, education, skills, Lectura MLH award, MusicMain, fellowships, and earlier experience now use that supplied information. Mirror Mage and Wizards Last Stand descriptions replace former placeholders; screenshots and play links remain pending. Mirror Mage uses Wolfie2D and was a Game Fair 2026 finalist.
- A bottom model playground previews Triforce, Minecraft-inspired block, wireframe burger/fries, cross, church, robot, dual-screen handheld, Blender workspace, and processor. These are review candidates, not background decorations. Existing Things I like cards remain intact. New models reuse InterestModel lifecycle and renderer fallbacks.

## Schools and expanded model studies (October 23, 2026)
- Dedicated school section lists Stony Brook University first (Bachelor of Science in Computer Science, expected June 2027), then Suffolk County Community College (Associate in Science in Computer Science). The degree types were checked against official school program listings. No Suffolk attendance dates were supplied.
- Local original logo assets in public/images/schools come from the schools' official branding pages. School illustrations are decorative interpretations: a wiremesh Suffolk-inspired shark and a red shield/star/rays study, separate from the original logos.
- Playground adds five game-inspired objects (sword, shield, potion, arcade, retro console), four wiremesh wolf poses (standing, sitting, howling, curled), and six space studies (moon, ringed world, solar system, binary stars, constellation, comet). Geometry lives in src/scripts/buildPreviewModel.js; PreviewFallback.astro supplies static illustrations.
- Expanded gallery and school models deliberately use Three.js SVGRenderer to avoid exhausting GPU contexts; existing interest models retain automatic WebGL/SVG/static behavior. All retain lazy loading, offscreen/hidden-tab animation pausing, reduced motion, and cleanup. Do not move review candidates into the background without the user's choice.

## Angular animal revision (October 23, 2026)
- User approved the Stony Brook sigil; preserve that geometry.
- Suffolk uses the official horizontal lighthouse wordmark as the main banner; the previous Sharks banner remains in an expandable panel beneath its model.
- Shark rebuilt as a broad mascot-inspired head with sloping brow, dorsal fin, open jaw, and separate teeth, using hand-shaped triangulated sections.
- All displayed wolves now use sharp custom polygonal geometry from buildAngularAnimal.js instead of the previous rounded volumes. Gallery poses are standing, angular bust, howling, and leaping; the original interest-card wolf also uses the new angular design. Update static fallbacks with geometry changes.

## Suffolk emblem reference refinement
- User explicitly selected pub-shark1.png as the shark model reference. The shark is now a shallow extruded emblem with the reference silhouette, swept fin, long left pectoral fin, heavy brow, crescent grin, and concentric oval border. Its camera faces the emblem directly while retaining gentle rocking.
- Keep the approved horizontal Suffolk lighthouse wordmark. Remove the extra expandable Suffolk Sharks banner from the school section; its source asset may remain archived locally. Stony Brook sigil and wolf designs remain unchanged in this refinement.

## Standing wolf comparison gallery
- User wants multiple standing wireframe styles to choose from, preferring Wolf Link proportions. Reference inspected from https://static.wikia.nocookie.net/zelda_gamepedia_en/images/a/a4/TPHD_Wolf_Link_and_Midna_Artwork.png/revision/latest/scale-to-width-down/1200?cb=20160130084536 (reference only; not published as a site asset).
- #wolf-lineup now shows six numbered standing options: Twilight silhouette, Forest guardian, Timber wolf, Arctic sentinel, Crystal wolf, and Young adventurer. The first emphasizes a deep chest, narrow waist, long legs, layered neck ruff, and swept tail. Others vary the proportions, fur, topology, and tail.
- All share matching camera framing and normalized display bounds for comparison. Geometry is in buildStandingWolf.js; static fallback silhouettes use the same option settings. Two columns on desktop and one on mobile, with larger model viewports.
- The existing Things I like wolf remains until the user picks a replacement. Preserve the approved school banners and Stony Brook sigil.

## Favorites, wolf refinement, and tool-logo gallery
- Wolf gallery has eight standing choices derived only from approved 01 (Twilight), 02 (Forest), and 05 (Crystal). Original 01, 02, 05 keep their labels and geometry; 03, 04, 06, 07, 08 are new related variations. Retired Timber, Arctic, and Young Adventurer options are removed.
- Minecraft block now has seeded-looking pixel colors, green top, jagged grass fringe, earthy sides, and fine grid edges. Handheld rebuilt from the user-supplied New Nintendo 3DS XL reference with rounded shells, hinge, asymmetric screen sizes, circle pad, D-pad, colored buttons, speaker holes, and camera.
- Favorites add a red wiremesh Samus-inspired helmet with green visor, and a Dark Souls-inspired bonfire with embedded sword, logs, layered flames and embers. Geometry is in buildFavorites.js with FavoriteFallback.astro for static rendering. User image references were inspected locally and are not republished.
- Dedicated #tool-logos section shows Blender, Python, HTML, CSS, JavaScript, Java, React, Node.js, NumPy, Git, Astro, Three.js. Local Devicon SVGs and MIT attribution live in public/images/tool-logos. SVGLoader converts contours to shallow extruded wire outlines with branded accent colors. Assets load only when visible, and all models retain motion/accessibility lifecycle. SVGLoader is included with three and SVGRenderer in Vite optimizeDeps.

- The Things I like wolf now uses approved original 01 as well, so rejected older wolf studies are no longer displayed. Minecraft uses separately tiled faces without a large backing cube to avoid SVG painter-order artifacts. The helmet visor has a dark green inset under its green wire outline to keep shell lines from obscuring it.

## Personal images and new reference studies
- Added originals supplied at repo root: Me.jpg, Wolf Kane.jpeg, and my_wolf_review _ref.jpg. Do not overwrite them. Public byte-identical copies of the first two live in public/images/portraits.
- The hero frame displays Carlos's photo on its front using a native SVG crop (viewBox 22 15 128 178 from the 271x339 source), keeping identity and source pixels intact. Wolf Kane appears only on the back of the frame as an Easter egg. A synchronized Three.js CSS3DRenderer layer keeps both photos aligned with the existing frame's drag/keyboard rotations; the static fallback includes the cropped portrait. CSS3DRenderer joins Vite's pre-bundled Three.js addons. No AI-generated alterations to Carlos's face.
- Gallery retains original Minecraft/3DS and adds minecraft-classic (16x16 pixels) and handheld-v2 (wider-open lid, side-wall shells and home screen grid). Samus pipes now run along continuous curved routes from side pods into mask ports.
- faceted-moon is a filled warm-grey polygon sphere with actual radial crater depressions, shaded faces, polygonal rims, and a static fallback. buildMoon.js owns the geometry.
- Wolf options 09-11 follow the uploaded multi-view reference sheet: straight back, compact head, short ruff, and thick raised tail. They compare triangular mesh, clean edges, and denser topology, using buildReferenceWolf.js. Existing approved options 01-08 remain available.

## Wolf frame crop refinement
- Back-of-frame Wolf Kane photo uses a native SVG upper-body crop (viewBox 20 165 331.2 460), matching the 180:250 photo inset without distortion or modifying the original. Visible interaction hint is simply ?Drag to turn?.

- Further wolf zoom uses viewBox 65 170 252 350 for a closer head-and-torso crop. Hint is enforced as ?Drag to turn?. CSS3D photo panels are explicitly culled when rear-facing or nearly edge-on, since CSS3D and WebGL do not share a depth buffer; this prevents images bleeding through the solid frame sides.

- WebGL frame photos now use native textured planes with the same source-image crops and shared depth testing against solid frame geometry. This replaces CSS3D angle-threshold hiding for WebGL, keeping both faces rendered naturally at oblique angles. SVG rendering retains CSS3D photos with only rear-face culling (no grazing-angle cutoff). Photo textures are disposed during cleanup.

## ATLAS research section
- Separate #atlas-storage section directly below X-AutoMap is titled ?ATLAS Data Popularity & Storage Optimization? (descriptive portfolio name). Includes the full official paper title, all five authors on behalf of ATLAS, EPJ Web of Conferences 337, 01102 (2025), DOI 10.1051/epjconf/202533701102, and user-supplied publisher URL. Describes Carlos as a coauthor contributing to model development/evaluation, consistent with existing supplied experience. Kept distinct from X-AutoMap.

## Project grouping refinement
- Removed numbered section eyebrow prefixes and numbered artwork labels (including X-AUTOMAP / 001). Research stays in #work; #projects groups Roulette, crater simulation, Mirror Mage, and Wizards Last Stand under ?Projects & games?, before Blender. #games remains an anchor within that section. Wolf comparison option numbers remain for selection.

- Blender section now sits above Projects (renamed from Projects & games). Its card reuses the existing logo-blender InterestModel with SVG rendering instead of the cube illustration, preserving the Behance card link.

- Blender is now the first full-width card inside #projects (retaining #blender anchor), with its artwork and copy across both columns. View on Behance uses the same primary research-button style as publication buttons; the card is an article to avoid nested links.

- Portfolio action links consistently use primary blue buttons for destinations/publications and secondary blue buttons for GitHub, including games, schools, MusicMain, and header GitHub. Roulette and crater cards are articles with explicit primary action links. Roulette page source button matches secondary styling while preserving calculator CSS isolation.

## Journey timeline
- #experience now uses a semantic reverse-chronological vertical timeline with separate dates, blue connecting line and markers, and the existing three BNL experience entries. Natural page scrolling, responsive stacked mobile dates, and optional CSS view-timeline border emphasis respect reduced motion; all content stays visible without animation support.

- Lectura and MusicMain cards moved into Projects after the games. Removed the separate Small teams. New ideas. section; fellowship and earlier-work cards remain under #experience so their supplied content is preserved.

- Education (#schools), with Stony Brook followed by Suffolk and their existing logos/models, now sits directly above Projects.

## Crater project subpage
- Local `/craters/` page summarizes the original poster and supplied Craters presentation folder. Homepage crater card links to the subpage; `/Crater%20Project.pdf` remains available unchanged.
- Page includes optimized original renders, local user-controlled velocity and diffusion/viscosity comparison clips, city before/after studies, and both supplied YouTube videos (Crater Impact Simulation and Impact Presentation). No autoplay.
- Describe the work as educational Blender fluid-simulation experiments, without claiming validated real-world predictions. Poster proposals (other engines, real geography/scale comparisons, classroom sharing) remain future directions. Assets live in public/images/craters and public/videos/craters; originals remain untouched.

## School model layout refinement
- Education cards give the decorative school models a larger right-hand column and 390px desktop viewports, stacking into 300px viewports on mobile. Removed the wiremesh-study captions; preserve the approved logo geometry and school banners.
- Stony Brook sigil and Suffolk shark emblem use an additional 1.2 camera zoom, with matching static fallback enlargement.

## Approved portfolio order
- Homepage order is Hero (including About), Research (X-AutoMap then ATLAS), Projects, Experience, Education, Things I like, and contact/footer. The hero tagline is “Exploring the space between coding, data, and 3D modeling.” with visible quotation marks. The compact About paragraph and Code/Data/3D Modeling icons sit beneath that quote before the action buttons, retaining the #about anchor. Removed the second tagline sentence and the separate Person behind the pixels / Always exploring heading. Review galleries remain at the bottom during development until final models are selected.
- Projects run Roulette, Craters, games, Lectura/MusicMain, then the full-width Blender card. Footer provides LinkedIn and GitHub contact links.

## Focused experience content
- User approved removing the generic My Toolbox card, America on Tech fellowships (Learning beyond the classroom), and earlier CVS/Brooklyn Arts Exchange experience. Experience now contains only the three BNL timeline entries; projects and research show skills in context.

## Hero and journey refinements
- User authorized AI upscaling the existing Me.jpg portrait. Hero now uses public/images/portraits/carlos-upscaled-v1.png, an identity-preserving AI restoration with the original normalized crop in WebGL/SVG/static views. Me.jpg and carlos-original.jpg remain untouched. This supersedes the earlier no-AI-alterations restriction only for this requested restoration.
- Hero name is Carlos Deleon without a trailing period. Portrait uses 1.3 camera zoom with matching static enlargement; visible Drag to turn hint is removed while drag and keyboard interaction remain.
- Journey includes Stony Brook entry in January 2024 and expected graduation in June 2027 alongside the BNL roles. User confirmed Suffolk graduation in December 2023, included in the timeline and education card. Suffolk start date remains unspecified; do not invent it.
- Minecraft blocks omit the outer wireframe cage and use exactly meeting tiled faces to eliminate protruding corner seams while preserving pixel colors and top grid detail.

## Research copy, tape library, and personal icon options
- Header wordmark is Carlos Deleon with the current orbit icon. Temporary #icon-options gallery offers 22 numbered Lucide alternatives for user review; do not select a replacement without the user's choice.
- Removed the visible A closer look heading (research retains an accessible label) and the X-AutoMap acquisition-time comparison paragraph at the user's request.
- Continued work merges elemental-group/intensity configuration and live mosaic results into one feature describing live detection results and clear records of regions of interest. LLM/VLM analysis explicitly covers detection-result data and XRF scans alongside traditional detection models. StarDist remains separate; these additions remain distinct from the published study.
- ATLAS panel uses TapeStorage.astro on the left and a single right column containing the overview followed by the complete publication details. Illustrative royal-blue/ivory tape library has three racks and a rail-mounted gripper transferring a cartridge between slots and back. It is decorative, not a claim about actual BNL hardware. Uses visibility-based loading, offscreen/hidden-tab pausing, reduced-motion still pose, WebGL/SVG/static fallbacks, warnings, data state, and resource cleanup.

## Research panel and tape organization refinement
- Header now displays the exact favicon.svg ringed-planet asset beside Carlos Deleon, matching the browser tab.
- StarDist is the named lead example alongside unspecified additional detection models for flexible detection; do not infer completed YOLO support. StarDist and LLM/VLM features stack in the left column, with multi-element scanning/live results spanning the right column. Mobile stacks all three.
- ATLAS tags are H2O, XGBoost, Python, and Data Visualization, as supplied by the user.
- Both papers use shared research-publication and paper-title styles: divider, publication eyebrow, full title, author list, citation, and actions. X-AutoMap retains its first-author/OpenCV explanation inside this distinct publication block and exactly two links.
- Tape library keeps the left rack ordered. Eighteen color-grouped cartridges start scattered across the middle/right racks with empty slots. A deterministic 32-transfer plan compacts and sorts them from left to right, moving blockers to empty slots before insertion, then reverses the entire sequence without resetting. tapeOrganization.js owns the plan and continuous pose sampling; reduced motion and static fallback show the sorted state. All original animation lifecycle safeguards remain.

## Conference citation and crater artwork
- User requested removal of decorative corner glyphs from X-AutoMap, Roulette, and Blender artwork, and removal of Roulette's Code/Probability tags. Conference name and DOI remain plain text; the Published paper button remains the publication link.
- ATLAS publication eyebrow omits CHEP 2024; the citation identifies and links the 27th International Conference on Computing in High Energy and Nuclear Physics (CHEP 2024), keeping the proceedings publication year as 2025. Conference identity verified against CERN's conference listing.
- X-AutoMap tags now include OpenCV. Its upper-left code glyph is optional decorative Lucide artwork, not a Three.js control; user asked what it is, so it remains pending any removal request.
- Homepage crater artwork now uses CraterScene.astro, inspired by the inspected crater.webp/ejecta.webp originals on /craters/: a flat slab, depressed basin, irregular flared ejecta crown, and small moving fragments. It is illustrative artwork, not a physical simulation. Retains lazy loading, visibility pausing, reduced-motion still pose, WebGL/SVG/static fallbacks, warnings, state attributes and disposal. Original crater assets and PDF remain untouched.

## Selected floating logos and sequential tape filling
- User selected the first ten tool logos (Blender, Python, HTML, CSS, JavaScript, Java, React, Node.js, NumPy, Git) for small, sparse floating/spinning background decorations. FloatingLogos.astro uses fixed viewport positions clamped inside screen margins, bounded drift, low opacity, pointer-events none, hidden-tab pausing and reduced-motion stillness. Reuses InterestModel SVG rendering/lifecycle to avoid extra WebGL contexts. Original review gallery remains available; Astro/Three.js logos are not selected for the background.
- Removed Python SVG's oval shadow path, retaining the snake symbol and its eye holes, in gallery/background/static uses.
- School sigils have another 20% enlargement: camera zoom and static fallback scale are now 1.44 (previously 1.2), with approved geometry unchanged.
- Crater card is titled Crater simulations in Blender, and its copy mentions Blender fluid simulation and comparisons of speed, impactor size, viscosity and mesh resolution, drawn from /craters/.
- Tape organization supersedes the earlier 32-transfer color sort: sixteen tapes start with two in each middle/right row, and the gripper fills the earliest empty slot beginning at the middle rack's top-left, progressing left-to-right then down before the right rack. Five transfers compact all tapes, then reverse to restore the exact scattered starting layout. Left rack stays full. Reduced-motion/static poses show the compacted arrangement.

## Education framing and all-rack tape organization
- User clarified remove the keys meant remove the eyes. Original wolf 07 now also omits eye accents in its Three.js geometry and static fallback, including the Things I like card. All displayed wolf variants are eyeless; labels/numbers remain.
- Wolf gallery now retains only original 07 Forest wanderer plus 07A Clean wanderer, 07B Minimal wanderer, 07C Quiet wanderer and Young wolf / First adventure. Adult variations retain 07 proportions with fewer wire edges, no facial accents/jaw/cheek spikes, fewer ruff layers and simpler paws. Young wolf has independently chosen compact proportions, shorter muzzle, larger relative paws, broad pointed ears and a shorter low tail. Static fallbacks simplify accordingly. Things I like now uses selected original 07. User's phrase remove the keys awaits clarification (eyes versus option labels); original 07 is preserved while variants omit eye accents.
- User narrowed the displayed wolf comparison gallery to original numbered options 01 Twilight silhouette, 04 Twilight ranger, 05 Crystal wolf, and 07 Forest wanderer. Preserve their existing numbering and geometry. Other definitions remain available in source but are not displayed; Things I like continues using option 01.
- Mirror Mage wizard is now an abstract, faceless raised-arm silhouette: removed hair, eyes and mouth, simplified robe/hat trim, and replaced overlapping extruded outlines with clean planar contours and fine open linework. mirrorWizardContours.js drives both the Three.js artwork and static SVG fallback. It remains still and front-facing; Wizards Last Stand is unchanged.
- User corrected SBU Game Jam finalist attribution: it belongs to Mirror Mage, not Wizards Last Stand. Mirror Mage retains the separately supplied Game Fair 2026 finalist statement. Its TypeScript/Wolfie2D tools now appear in the main paragraph, which says built for CSE 380 without naming collaborators. Lectura copy begins Built an AI study tool, omitting collaborator names per user preference.
- Both game wiremesh illustrations are intentionally still (no rocking, bobbing or animation loop). Wizards Last Stand keeps its approved angled camera/pose; Mirror Mage uses a direct front camera and zero yaw for clean, readable character contours. Other models retain their existing motion.
- User supplied a screenshot of the Wizards Last Stand Behance model, resolving the blocked reference. Replaced staff placeholder with last-stand-wizard wiremesh: four stepped square blue hat tiers, blank tan block head, blue rectangular robe/sleeves, tan hands and brown boots. Shared lastStandWizard.js block definitions drive Three.js geometry and BlockWizardFallback.astro. Both game artwork panels are 300px high; lifecycle/pausing/reduced motion/disposal reuse InterestModel. Screenshot is reference only, not a published asset.
- Mirror Mage artwork now uses mirror-wizard in InterestModel, with hand-traced shallow extruded wire contours based on the user-selected dist/game_assets/spritesheets/wizard win (1).png: blue bent hat/gold buckle, brown hair, face/eyes, raised arms, blue/gold robe and boots. buildGameWizard.js owns geometry and GameWizardFallback.astro provides a static counterpart; SVG rendering reuses lifecycle/cleanup. Original sprite inspected from a temporary shallow repository clone; not copied into the site.
- Mirror Mage README/package/source verified TypeScript with Wolfie2D; displayed in its Built with line. Wizards Last Stand description now includes Unreal Engine 5 with C++, removing the separate engine/language tags.
- Wizards Last Stand Behance module reference https://www.behance.net/gallery/246980597/Wizard-Last-Stand/modules/1427996189 blocks automated access. Requested a direct image URL; existing staff artwork remains until the actual reference can be inspected. Do not substitute unrelated search-result wizard art.
- Latest ATLAS layout removes the redundant overview contribution sentence, adds Built with: Python / XGBoost / H2O AutoML below the overview, labels publication CO-AUTHOR, and puts the author list after the detailed contribution paragraph.
- User confirmed Wizards Last Stand was an SBU Game Jam finalist; displayed on its game card without inventing a year.
- Removed the completed #tool-logos review section and its unused homepage import/CSS. All twelve approved floating background logos and the Blender project model remain intact; logo assets/builders are still required.
- Latest project layout puts the full-width Blender card first, then Roulette and Craters side by side with artwork above copy, followed by games and Lectura/MusicMain. Roulette/Craters stack on mobile.
- ATLAS contribution paragraph now begins My work included and incorporates reusable XGBoost/H2O AutoML model classes into that sentence; removed the Python notebooks opening per user preference.
- User approved adding the repository-verified contribution paragraph directly beneath the ATLAS publication author list: Python notebooks/reusable model classes, XGBoost/H2O AutoML, tuning, feature ablation, time-window experiments, model-degradation testing and evaluation visualizations.
- User supplied the correct research repository: https://github.com/DataPopularityLDRD/PredictionModel. Full clone/history verified 11 commits by CodingCarlos23 from April–August 2024. This supersedes the earlier repository-identification uncertainty; QiulanHuang/DataPopularityLDRD was a different repository.
- Reviewed Carlos's PredictionModel notebooks: DataAutoML_h2o defines a reusable H2OAutoML class with training, prediction, leaderboard/explanations, save/load and evaluation plots; Model_Classes defines DataPlacementModel with XGBoost/Optuna training and prediction; additional notebooks cover rolling time-window evaluation, feature ablation, model degradation, random forests, ensembles, grid search and Optuna tuning. These support concrete descriptions of Carlos's model-development/evaluation work. Do not infer deployment, validated headline accuracy, or attribution of every experiment to the published paper from notebooks alone.
- School viewport positioning is now enforced inside InterestModel's scoped styles with a school-specific selector, so generic component height/position rules cannot override full-height centering. School camera zoom is 1.15, increasing size from the previous reduced setting while retaining padded framing.
- Inspected the full Git history and remote branches/pull refs of QiulanHuang/DataPopularityLDRD: one main branch, 13 commits in January–February 2023 attributed to Qiulan, and no pull-request refs. This may not be the repository Carlos means; requested the full owner/repository URL rather than concluding he did not contribute to the broader project.
- Latest school framing supersedes earlier enlargements: zoom is 1, fallback scaling is removed, and the model host stretches to its card's inner height (minimum 340px desktop / 300px mobile) instead of using a fixed-height viewport. Camera fits both dimensions with padding; approved geometry remains unchanged.
- Reviewed likely intended public repository https://github.com/QiulanHuang/DataPopularityLDRD after supplied https://github.com/DataPopularityLDRD was unavailable. Its README covers data collection/preprocessing and AI prediction; src/processESdata.py extracts timestamp/action/file-path/message records from Elasticsearch dCache billing logs to CSV. Script is credited to Qiulan Huang on February 3, 2023, preceding Carlos's listed BNL role. Treat this as upstream project context, not Carlos's authored contribution; no new portfolio claims added from this review.
- Floating background logos now gently oscillate in depth instead of spinning through full rotations. Each has deterministic individual phase, speed and amplitude (yaw bounded between -0.40 and 0.16 radians), plus a fixed initial screen-plane angle between -18 and 18 degrees. Drift keeps that angle constant; logos remain front-facing and reduced motion stops all oscillation.
- User additionally approved Astro and Three.js for the floating background. FloatingLogos now includes all twelve tool logos with the same bounded drift, spinning, reduced-motion and visibility behavior.
- Education now sits directly above the Journey timeline, after Projects.
- School model viewports gain 100px vertical space (490px desktop / 400px mobile). Their orthographic frusta expand proportionally to height using the prior 390px/300px scale reference, preserving model pixel size and approved 1.44 zoom while preventing vertical clipping. Static SVG overflow is visible.
- Tape initial state now spans all three racks: 24 tapes with uneven occupancy and gaps across 36 slots. No rack is permanently full. Robot fills the earliest available slot left-to-right within each row, top-to-bottom within each rack, then progresses to the next rack. It reverses the full sequence to recreate the initial scattered state, repeating without teleportation. Final/reduced-motion/static arrangement fills the first two racks and leaves the third empty.

## Project review updates (October 28, 2026)
- Projects order: Blender, both games, Lectura/MusicMain, then Roulette/Craters.
- Wizards Last Stand has a primary Behance link to https://www.behance.net/gallery/246980597/Wizard-Last-Stand alongside GitHub; removed its pending screenshots/play-link note.
- Crater hero explicitly names impact crater simulation using Blender fluid simulation. Removed Reflection & Next Steps section; ending retains Back to portfolio navigation. Original poster remains linked and unchanged.

## Gallery review (October 28, 2026)
- Crater wordmark matches homepage Carlos Deleon and favicon planet.
- Removed displayed handheld-v2, game-inspired studies group, binary stars and constellation. Original handheld and Minecraft blocks remain.
- Wolf gallery retains approved original 07 plus new 07D/E/F edge-density variations; all share identical original vertices/proportions, using EdgesGeometry thresholds 1/24/42 degrees instead of full triangulation. Other wolf choices are no longer displayed. Things I like retains 07. Fallbacks preserve silhouette with reduced internal detail.
- Lectura and MusicMain have small decorative notebook/music stickers in their existing top padding; text and layout remain intact.

- Homepage and crater page now share SiteHeader.astro with identical wordmark and Work/About/GitHub navigation; subpage anchors return home. Scoped crater image sizing to content to prevent favicon enlargement.

## Selected wolf moon studies (October 28, 2026)
- Removed displayed minecraft-classic and 07F; original block, 07, 07D and 07E remain.
- New dedicated wolf-moon-studies section copies approved standing 07D and adds a seated moon-gazing wolf plus three howling wolves with a moon. New poses reuse 07D mesh/proportions, articulated head angles and seated haunch/leg adjustments. buildWolfMoon.js composes the scenes with SVG rendering, still poses, shared lazy lifecycle and matching static fallbacks.

## Favorites selected for Things I like (October 28, 2026)
- Moved Triforce, original Minecraft block, robot, original handheld, faceted moon, Samus helmet and bonfire from playground into Things I like with their existing models/captions and Lucide icons. Existing six interest cards are preserved. Removed workspace and processor review cards; retained original Technology interest card and required builders. Playground retains snack/faith/church and wolf/space reviews. User praised the wolf scenes; preserve them.

## Completed playground cleanup (October 28, 2026)
- Removed completed playground introduction and remaining snack/cross/church review cards. Wolf and space comparisons remain in model-studies while placement is considered; dedicated moon/wolf scenes remain.
- Removed generic Video games/controller card from Things I like at user request. Selected game-inspired favorites remain.
- User requested ideas for incorporating space studies; no background relocation or new animation approved yet.

## Moon trio and background comet (October 28, 2026)
- Space interest card now uses approved ringed-world model. Removed space study gallery (including solar system and Lunar daydream); comet relocated to sparse fixed background visitor, 8-second initial delay then 60-second cycles with an approximately 8-second left-to-right pass. Hidden tabs pause; reduced motion hides visitor; no pointer interception.
- New Things I like card combines 07D default standing, standing howling, and seated upward-looking poses beneath actual faceted-moon geometry from A little lunar world, with SVG rendering and shared lifecycle. Earlier wolf comparison scenes remain available.

- User approved Wolves beneath the moon composition; shifted only its three wolves slightly left (0.3 scene units before shared scaling), with corresponding fallback offset. Moon stays fixed.

- Further approved leftward adjustment: moon-trio wolves now offset 0.6 scene units before shared scaling (fallback 20px); moon remains fixed.

## Background visitors refinement (October 28, 2026)
- Comet now has a warm bright nucleus, blue-white radial coma and tapered translucent curved tail, replacing angular wireframe head. Preserves left-to-right 60-second cycle.
- Added stylized decorative ISS silhouette with eight gridded solar arrays, central modules/truss and a small red blinking accent. Travels right-to-left on an independent 83-second cycle after 29-second delay; approximately 18-second pass. Blink is artistic decoration, not a claim about actual ISS lighting. Both pause when hidden, ignore pointers and are hidden for reduced motion.

- User approved ISS design; expanded SVG viewBox padding and proportional display size to prevent rotated solar-array clipping while retaining model size. Comet restores irregular triangulated wiremesh nucleus with no radial glow/bloom, retaining approved translucent tail.

- ISS approved as final; unchanged. Comet approved shape/tail gains six small staggered twinkling tail sparks (2.1s gentle opacity/scale cycle), pausing in hidden tabs and hidden with visitor for reduced motion. Moon in approved wolf trio shifts right 0.3 scene units before shared scale; wolves unchanged, fallback matches.

- Approved trio spacing refinement: only leftmost/default standing wolf moves right 0.3 scene units before shared scaling; corresponding fallback shifts 10px. Other wolves and moon unchanged.

- Leftmost/default wolf in moon trio enlarged 12% with its center position preserved; other wolves/moon unchanged. Static fallback matches enlargement.

## Unlinked review studio (October 28, 2026)
- Moved model-studies, wolf-moon-studies and icon-options off homepage into /studio/. No portfolio navigation links to studio; layout noindex option emits robots noindex,nofollow only there. This is a public unlisted page, not authenticated/private. Finished Things I like models and moon trio remain on homepage.

- Studio wolf display titles now read Wolf, Wolf / Clear edges and Wolf / Sparse edges; removed 07/07D identifiers from visible studio copy, retaining internal model keys and geometry.

## Final navigation cleanup (October 28, 2026)
- Removed Mirror Mage screenshots/play-link coming-soon note and crater hero original-poster button at user request. PDF remains preserved at its existing public URL.
- Shared header now has plain Work/About/LinkedIn/GitHub links with LinkedIn before GitHub; removed GitHub button styling/icon. Homepage footer adds Back to top before LinkedIn, targeting shared header top anchor.

- Shared top bar now contains LinkedIn and GitHub only; removed Work/About. Hero Explore my work action replaced with primary View on GitHub button, keeping LinkedIn action.

## Consolidated favorites (October 28, 2026)
- Pocket adventures now combines original handheld as main prop with small Triforce, Samus helmet and bonfire models around/behind it; removed standalone cards for these three. Reuses SVG model lifecycle.
- Standalone faceted moon and original Wolves cards moved to unlinked studio; finished moon/wolf trio remains home.
- Technology preserves processor as smaller foreground prop and adds wireframe monitor/stand and desktop tower with fan outlines. Static fallback updated.

- Added miniature copy of existing robot geometry to left of Technology monitor (0.38 scale), preserving approved setup and standalone robot card. Updated static fallback too.

- Standalone robot moved to studio; Technology miniature remains. God (Christian) model preserves cross and adds small solid ivory/blue church on left and blue Bible with ivory pages/cross and gold bookmark on right. Static fallback updated; shares existing renderer lifecycle.

- Simplified church into single ivory chapel body with blue triangular pitched roof, one navy door, tiny circular window and retained small roof cross. Bible unchanged. Suggested keeping Space card/current orbit icon without adding clutter; no Space change made.

- Favorites section visible title is now What I adore (existing anchor retained). Original grass block moved from standalone card to bottom-left floating prop in Pocket adventures; caption includes Minecraft.

- Pocket adventures main handheld uses gentle motion: yaw ±0.065 radians at 0.18 rad/s (previously ±0.2 at 0.45), bob 0.02 at 0.25 rad/s. Surrounding props unchanged. Suggested slow moon rotation and subtle planted breathing for wolf card; not implemented pending preference.

## Animated wolf comparison (October 28, 2026)
- Handheld gentle yaw now ±0.1 radians at 0.3 rad/s (Space default ±0.2 at 0.45); bob .025 at .35.
- Added animated duplicate of approved moon-trio card next to still original. Only torso/neck line vertices breathe subtly (0.8% height displacement anchored to lower torso with individual phases); legs/feet remain unchanged. Moon geometry rotates at .018 rad/s (~6 minutes per turn). No group sway/bob. Shared visibility/hidden/reduced-motion lifecycle remains; reduced motion restores original vertices/still moon.

- 3DS motion approved; preserve current settings. Animated comparison wolves breathe more visibly: torso/neck amplitude increased from 0.8% to 3.5%, cycle ~4.7 seconds, retaining planted legs/feet and phased movement. Still original/moon rotation unchanged.

- Animated wolf comparison breathing increased to 7% torso/neck height displacement at same ~4.7-second rhythm. Moon rotation increased to .09 rad/s (~70-second turn). Still original and approved 3DS unchanged.

- Animated wolves breathing tuned to 75% of previous strength (5.25% displacement); moon completes one rotation every 50 seconds.

- Faceted moon gains deterministic spaced small/medium crater depressions and polygonal rims across full sphere using golden-angle candidates, preserving original four prominent craters and warm-grey shading. Shared moon builder updates studio and wolf-trio moons, exposing side/back detail during rotation.

## Section anchor links
- Main sections support #about, #research (alias #work), #projects, #education (alias #schools), #timeline (alias #experience), #what-i-adore (alias #things-i-like), #contact and #top. Existing anchors preserved. Visible section headings link to canonical hashes with subtle # on hover/focus; no top-bar links restored.

- Large Carlos Deleon hero heading now links to #about without altering typography. Added visible My work heading above research, linking to #work; #research alias remains. #contact is homepage social-link footer.

- Removed hero name click action after user reported unwanted scrolling. #about now targets hero section itself instead of lower biography paragraph; name remains plain heading.

- Still Wolves beneath the moon trio card moved to studio; animated comparison remains on homepage.

- Faith scene now uses centered front camera with gentle yaw ±0.08 radians at .3 rad/s and no vertical bob. Reduced motion holds directly forward. Cross/church/Bible geometry unchanged.

- Faith scene refined to slight downward tilt (.1 rad) with increased yaw sway ±.13 rad; pace and centered framing unchanged.

- Food scene adds small colored low-poly taco, pizza slice and curled shrimp around burger/fries with independent gentle phased float, shared lifecycle and static fallback. Faith downward tilt increased to .2 radians and yaw amplitude .2 at same slow pace.

- Removed taco/pizza/shrimp models and their float/fallback code; burger retained. Fries refined into open red carton with notched front, separate side/back panels and 12 varied golden fries. Faith scene approved and unchanged. Animated wolf model viewport is 250px, matching Pocket adventures composite height (previously 185px).

## Legacy archive (November 1, 2026)
- User authorized archiving unused files. Moved 22 legacy HTML/assets, unused public crater renders/Suffolk references and temporary preview JPGs into archive/2026-11-01/ retaining original relative paths. manifest.json records sizes/SHA256 verified after move. No deletions.
- Preserve PDFs, supplied originals/photos/references and current dependencies/source/studio assets at existing locations. Generated folders remain ignored. Archived public images are no longer shipped.

- User explicitly requested archiving my_wolf_review _ref.jpg, root Crater Project.pdf and deleon_c_poster_final.pdf; these now live in archive/2026-11-01 with verified hashes in manifest. This supersedes original root-path preservation guidance for those three. Public/Crater Project.pdf remains at original website URL, byte-identical to archived source; keep both copies identical if updated.

## Crater PDF publication exclusion
- User explicitly requires crater poster PDF not be publicly accessible when published. Removed public/Crater Project.pdf and stale dist copy after verifying identical archive source. Only archive/2026-11-01/Crater Project.pdf remains; no page links it. This supersedes all earlier requirements to preserve public PDF URL. Do not restore to public or publish archive.

## Personal favorites descriptions (November 1, 2026)
- Added user-supplied personal descriptions for Technology, God (Christian), Space, Burgers & fries, Pocket adventures and Wolves, polished for spelling/flow in existing card paragraph style. User states eclipse observing/recording and Sirius/its constellation as favorites. Renamed animated wolf card Wolves. Models and animation unchanged. Previous publication cleanup proposal still awaits approval; these content edits do not authorize it.

## Approved publication cleanup (November 1, 2026)
- Moved public development docs to docs/assets and vendor/roulette-app; original portrait to ignored archive. Runtime calculator assets/licenses remain public, original HTML now read from vendor during build. Tests moved to vendor/roulette-app/roulette.test.cjs with npm test loading exact browser script.
- Archive and root original photos ignored for future staging; no Git history changes.
- Studio moved to src/dev/Studio.astro; conditional catch-all route generates /studio/ only under DEV, no production studio output. Homepage remains unchanged.
- README rewritten around completed site, scripts, structure, deployment boundaries and attribution.

## Publication emphasis (December 7, 2026)
- Both research-publication blocks use matching warm-white cards with dark navy titles, readable dark body text, royal-blue publication labels, and the existing blue action buttons to emphasize published papers. Copy and destinations remain unchanged.

- Correction: white emphasis applies only to the Published research / first author and Published conference paper / co-author eyebrow labels. Publication blocks retain their original dark background, text styles, spacing and divider.

## GitHub Pages deployment preparation
- Added .github/workflows/deploy.yml using the current official Astro action workflow, Node 24, calculator tests before build, and deployment of dist only. Runs on pushes to main or manual dispatch. GitHub repository Pages source must be set to GitHub Actions by the user. No commit, push, repository-settings change, or deployment was performed during preparation.
- Final local checks: production build and 13 calculator tests pass; 62 local asset/link/anchor references resolve with exact filename case. Homepage, roulette, crater page and Blender logo return HTTP 200 in production preview; studio and crater PDF return 404. Public output is approximately 4.95 MB. Three.js bundle-size warning remains nonblocking.
