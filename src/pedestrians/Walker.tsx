import { useFrame } from "@react-three/fiber";
import BlobShadow from "../scene/BlobShadow";
import shadow from "../scene/shadowConfig";
import { useRef } from "react";
import { MathUtils, type Group } from "three";
import Pedestrian, { type PedestrianMotion } from "./Pedestrian";
import pedestrian, { type WalkerConfig } from "./pedestrianConfig";

const { smoothstep } = MathUtils;

// Moves one figure along its line, round after round. groundY is the sidewalk surface.
export default function Walker({ walker, groundY }: { walker: WalkerConfig; groundY: number }) {
  const walkerRef = useRef<Group>(null);
  const motionRef = useRef<PedestrianMotion>({ distance: 0, stride: 1 });
  const { direction, z, startX, speed, stopX, colors } = walker;
  const { range, turnTime, lookTime, settleTime } = pedestrian;

  // positions along the path are measured from where the figure enters (0) to where it leaves (2 * range)
  const startAlong = direction * startX + range;
  const pause = stopX === undefined ? 0 : 2 * turnTime + lookTime;
  // one round = the whole path plus the pause; everything follows from the time within it
  const round = (2 * range) / speed + pause;
  const arrival = stopX === undefined ? round : (direction * stopX + range) / speed;
  const walkingAngle = (direction * Math.PI) / 2; // facing +x or -x
  // turn from the walking direction toward the column, the short way round
  const lookingAngle = stopX === undefined ? walkingAngle : Math.atan2(-stopX, -z);
  const turnAngle = Math.atan2(Math.sin(lookingAngle - walkingAngle), Math.cos(lookingAngle - walkingAngle));

  useFrame((state) => {
    if (!walkerRef.current) return;
    const elapsed = state.clock.elapsedTime + startAlong / speed;
    const t = elapsed % round;
    const waited = MathUtils.clamp(t - arrival, 0, pause); // time spent at the stop in this round
    const walked = speed * (t - waited);

    walkerRef.current.position.x = direction * (walked - range);

    // turn toward the column after arriving, and back before leaving
    const turned = pause ? smoothstep(waited, 0, turnTime) - smoothstep(waited, pause - turnTime, pause) : 0;
    walkerRef.current.rotation.y = walkingAngle + turnAngle * turned;

    // the legs come to rest just before the stop and start again just after it
    motionRef.current.distance = Math.floor(elapsed / round) * 2 * range + walked;
    if (pause) {
      motionRef.current.stride =
        t < arrival ? smoothstep(arrival - t, 0, settleTime) : smoothstep(t - arrival - pause, 0, settleTime);
    }
  });

  return (
    <group ref={walkerRef} position={[startX, groundY, z]} rotation-y={walkingAngle}>
      <Pedestrian motion={motionRef} colors={colors} />
      <BlobShadow width={shadow.pedestrian.size} />
    </group>
  );
}
