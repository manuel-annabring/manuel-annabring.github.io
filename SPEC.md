# SPEC – City scene on a winter evening

## Starting point

The scene is a single advertising column in an empty room. The goal is to place it in a small city scene without making it feel crowded.

## Mood

- A calm winter evening shortly before Christmas.
- **Muted, creamy color palette** matching the posters.
- The column stays the **brightest and most detailed point** of the scene.
- Warm light (street lamps, string lights) against an otherwise muted environment.
- Better too empty than too full.

## Elements

- **Ground**: sidewalk with a slightly raised curb, an asphalt road behind it with a dashed center line. The column stands at the edge of the sidewalk.
- **Backdrop**: simple building facades as silhouettes in the background (little detail), a row of street lamps along the curb (evenly spaced, running toward both ends of the street), a bench, a trash can.
- **Christmas tree** on the sidewalk, decorated with baubles and warm string lights.
- **Snow**, built with shaders:
  - Falling flakes: particles animated in the vertex shader, large soft white flakes with slightly varying size and fall speed (for depth), slow swaying motion, only slight sideways drift, soft fade-out near the ground. A few hundred to a few thousand particles.
  - Snow cover: a fragment shader that adds white on all upward-facing surfaces (ground, bench, roofs), driven by surface normals.
  - Character: **gentle and calm**, no storm.
- **Pedestrians**: two or three simple, stylized figures walking slowly along the sidewalk; one stops briefly to look at a poster.
- **Atmosphere**: light haze in the background, lighting polish. The scene fades softly into darkness (evening-colored fog, same color as the background), so the ends of the street, the sidewalk and the facade row are never visible. Fog starts beyond the column and posters so they stay untouched.
- **Lamp lighting**: only the few lamps nearest to the column get real lights; the distant ones are faked with a glowing head and a soft light pool on the ground (mobile performance).

## Non-goals

- No photorealistic models, no dense city bustle.
- No wind or blizzard effect.

## Checklist (implementation order)

- [x] 1. Ground: sidewalk, curb, road with center line, column at its new spot
- [x] 2. Backdrop: building facades, street lamps, bench, trash can
- [x] 3. Christmas tree with baubles and string lights, warm light
- [x] 4a. Snow: falling flakes (vertex shader)
- [x] 4b. Snow: snow cover on upward-facing surfaces (fragment shader)
- [ ] 5. Pedestrians, including one stopping at a poster
- [ ] 6. Atmosphere: haze and fade into darkness (fog), lighting polish, real lights only for the nearest lamps, performance check (especially mobile)

## Open questions

- Should the camera / intro animation be adapted to the larger scene?
- Should the orbit controls be limited so the viewer cannot look behind the backdrop?

## Performance baseline

Lighthouse, 2026-10-16 (after the WebP poster conversion): Performance 48, Accessibility 95, Best Practices 100, SEO 82. Performance is the weak spot, likely driven by the JS bundle size and the HDR/texture assets. Use this as the reference for the performance check in step 6.

## Backlog

Ideas outside the city scene. Not part of the core; pick them up deliberately.

- Create an own GLB model in Blender.
- Shader extras such as paper creases, a rim glow on hover, or dust particles.
- Add textures to the column (currently a plain standard material).
- Animate a poster on hover: increase its radius slightly so it "comes out of the pillar".
- Add an animated top-right arrow icon over each poster that has a `url`, so mobile and desktop users notice it is clickable.
- Loading state while the scene loads: HTML overlay via drei's `<Loader />` / `useProgress`, or a 3D `<Text>Loading...</Text>` fallback via an explicit `<Suspense>`. Deferred for now.
- Decide whether to tighten camera `near`/`far` (still the three.js defaults, 0.1 / 1000) for more depth precision, especially if `layerStep` shrinks or flicker appears. Becomes more relevant as the scene grows.
- Code-split the JS bundle. The bundle (1.5 MB raw / 447 KB gzipped) is the single heaviest asset, bigger than all images combined. Candidate: lazy-load `leva` (dev-only debug UI) via `React.lazy`.
- Give the snow cover real depth: displace upward-facing vertices in the vertex shader (the slabs need more subdivisions for this). The cover from step 4b only changes the color.
