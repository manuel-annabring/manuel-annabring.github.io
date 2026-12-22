// Evening light: a weak sky light from the environment map plus a cool "moon" from the side.
const light = {
  environmentIntensity: 0.55,
  moon: { color: "#b9c6ee", intensity: 0.6, position: [5, 4, 4] as [number, number, number] },
};

export default light;
