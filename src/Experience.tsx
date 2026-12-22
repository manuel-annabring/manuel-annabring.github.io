import Backdrop from "./backdrop/Backdrop";
import Column from "./column/Column";
import Content from "./content/Content";
import Benches from "./props/Benches";
import StreetLamps from "./props/StreetLamps";
import TrashCans from "./props/TrashCans";
import Atmosphere from "./scene/Atmosphere";
import Controls from "./scene/Controls";
import Layout from "./scene/Layout";
import Lights from "./scene/Lights";
import Shadows from "./scene/Shadows";
import Street from "./street/Street";
import ChristmasTree from "./tree/ChristmasTree";
import Pedestrians from "./pedestrians/Pedestrians";
import Snow from "./snow/Snow";
import useIntroCamera from "./scene/useIntroCamera";

export default function Experience() {
  const introIsFinished = useIntroCamera();

  return (
    <>
      <Atmosphere />
      <Lights />
      {introIsFinished && <Controls />}

      <Layout>
        <Street />
        <Backdrop />
        <StreetLamps />
        <Benches />
        <TrashCans />
        <ChristmasTree />
        <Pedestrians />
        <Column />
        <Content />
        <Shadows />
        <Snow />
      </Layout>
    </>
  );
}
