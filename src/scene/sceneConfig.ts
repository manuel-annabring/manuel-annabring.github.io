type Vec3 = [x: number, y: number, z: number];

const sceneConfig: {
  cameraStartPosition: Vec3;
  cameraRestPosition: Vec3;
  introDuration: number;
} = {
  cameraStartPosition: [-0.27, 5.71, 13.87],
  cameraRestPosition: [3.71, 0.74, 5.87],
  introDuration: 1.5,
};

export default sceneConfig;
