import Backdrop from "./backdrop/Backdrop";
import Column from "./column/Column";
import Content from "./content/Content";
import StreetLamps from "./props/StreetLamps";
import Controls from "./scene/Controls";
import Layout from "./scene/Layout";
import Lights from "./scene/Lights";
import Shadows from "./scene/Shadows";
import Street from "./street/Street";
import useIntroCamera from "./scene/useIntroCamera";

export default function Experience() {
  const introIsFinished = useIntroCamera();

  return (
    <>
      <color args={["ivory"]} attach="background" />
      <Lights />
      {introIsFinished && <Controls />}

      <Layout>
        <Street />
        <Backdrop />
        <StreetLamps />
        <Column />
        <Content />
        <Shadows />
      </Layout>
    </>
  );
}
