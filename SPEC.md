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
- **Backdrop**: simple building facades as silhouettes in the background (little detail), two street lamps, a bench, a trash can.
- **Christmas tree** on the sidewalk, decorated with baubles and warm string lights.
- **Snow**, built with shaders:
  - Falling flakes: particles animated in the vertex shader, large soft white flakes with slightly varying size and fall speed (for depth), slow swaying motion, only slight sideways drift, soft fade-out near the ground. A few hundred to a few thousand particles.
  - Snow cover: a fragment shader that adds white on all upward-facing surfaces (ground, bench, roofs), driven by surface normals.
  - Character: **gentle and calm**, no storm.
- **Pedestrians**: two or three simple, stylized figures walking slowly along the sidewalk; one stops briefly to look at a poster.
- **Atmosphere**: light haze in the background, lighting polish.

## Non-goals

- No photorealistic models, no dense city bustle.
- No wind or blizzard effect.

## Checklist (implementation order)

- [ ] 1. Ground: sidewalk, curb, road with center line, column at its new spot
- [ ] 2. Backdrop: building facades, street lamps, bench, trash can
- [ ] 3. Christmas tree with baubles and string lights, warm light
- [ ] 4a. Snow: falling flakes (vertex shader)
- [ ] 4b. Snow: snow cover on upward-facing surfaces (fragment shader)
- [ ] 5. Pedestrians, including one stopping at a poster
- [ ] 6. Atmosphere: haze, lighting polish, performance check (especially mobile)

## Open questions

- Should the camera / intro animation be adapted to the larger scene?
- Should the orbit controls be limited so the viewer cannot look behind the backdrop?
