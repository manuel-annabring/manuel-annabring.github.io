import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { MathUtils, type Group } from "three";
import useStreetLevels from "../street/useStreetLevels";
import Pedestrian, { type PedestrianMotion } from "./Pedestrian";
import pedestrian from "./pedestrianConfig";

const { smoothstep } = MathUtils;

// Moves the pedestrians along the sidewalk. For now: one figure walking toward +x
// that stops once per round to look at the column.
export default function Pedestrians() {
  const { sidewalkTopY } = useStreetLevels();
  const walkerRef = useRef<Group>(null);
  const motionRef = useRef<PedestrianMotion>({ distance: 0, stride: 1 });
  const { z, startX, range, speed } = pedestrian.walk;
  const { x: stopX, turnTime, lookTime, settleTime } = pedestrian.stop;

  // one round = the walk from -range to +range plus the pause; everything follows from the time within it
  const pause = 2 * turnTime + lookTime;
  const arrival = (stopX + range) / speed; // when the figure reaches the stop
  const round = (2 * range) / speed + pause;
  const walkingAngle = Math.PI / 2; // facing +x
  const lookingAngle = Math.atan2(-stopX, -z); // facing the column

  useFrame((state) => {
    if (!walkerRef.current) return;
    const elapsed = state.clock.elapsedTime + (startX + range) / speed;
    const t = elapsed % round;
    const waited = MathUtils.clamp(t - arrival, 0, pause); // time spent at the stop in this round
    const walked = speed * (t - waited);

    walkerRef.current.position.x = walked - range;

    // turn toward the column after arriving, and back before leaving
    const turned = smoothstep(waited, 0, turnTime) - smoothstep(waited, pause - turnTime, pause);
    walkerRef.current.rotation.y = MathUtils.lerp(walkingAngle, lookingAngle, turned);

    // the legs come to rest just before the stop and start again just after it
    motionRef.current.distance = Math.floor(elapsed / round) * 2 * range + walked;
    motionRef.current.stride =
      t < arrival ? smoothstep(arrival - t, 0, settleTime) : smoothstep(t - arrival - pause, 0, settleTime);
  });

  return (
    <group ref={walkerRef} position={[startX, sidewalkTopY, z]} rotation-y={walkingAngle}>
      <Pedestrian motion={motionRef} />
    </group>
  );
}
