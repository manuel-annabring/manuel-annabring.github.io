type Vec3 = [x: number, y: number, z: number];

const sceneConfig: {
  cameraStartPosition: Vec3;
  cameraRestPosition: Vec3;
  introDuration: number;
  fov: number; // vertical field of view on wide screens, in degrees
  minHorizontalTan: number; // tan(half angle) that stays visible sideways on narrow screens
} = {
  cameraStartPosition: [-0.5, 7, 20],
  cameraRestPosition: [3.71, 0.74, 5.87],
  introDuration: 1.5,
  fov: 35,
  minHorizontalTan: 0.22,
};

export default sceneConfig;
