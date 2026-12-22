import Backdrop from "./backdrop/Backdrop";
import Column from "./column/Column";
import Content from "./content/Content";
import Benches from "./props/Benches";
import StreetLamps from "./props/StreetLamps";
import TrashCans from "./props/TrashCans";
import Atmosphere from "./scene/Atmosphere";
import Controls from "./scene/Controls";
import ResponsiveFov from "./scene/ResponsiveFov";
import HideLoadingScreen from "./scene/HideLoadingScreen";
import Lights from "./scene/Lights";
import Street from "./street/Street";
import ChristmasTree from "./tree/ChristmasTree";
import Pedestrians from "./pedestrians/Pedestrians";
import Snow from "./snow/Snow";
import useIntroCamera from "./scene/useIntroCamera";

export default function Experience() {
  const introIsFinished = useIntroCamera();

  return (
    <>
      <HideLoadingScreen />
      <ResponsiveFov />
      <Atmosphere />
      <Lights />
      {introIsFinished && <Controls />}

      <Street />
      <Backdrop />
      <StreetLamps />
      <Benches />
      <TrashCans />
      <ChristmasTree />
      <Pedestrians />
      <Column />
      <Content />
      <Snow />
    </>
  );
}
