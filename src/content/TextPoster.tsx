import { Text } from "@react-three/drei";
import posterConfig from "./posterConfig";
import type { TextPosterData } from "./posters";
import useLink from "./useLink";

export default function TextPoster({ poster, radius }: { poster: TextPosterData; radius: number }) {
  const { position, text, fontSize, url } = poster;

  const { onClick, onPointerOver, onPointerOut } = useLink(url);

  // curveRadius is supported by troika-three-text at runtime but missing from drei's Text types;
  // passing it via a spread object skips the excess-property check
  const curveProps = { curveRadius: -radius };

  return (
    <group rotation-y={position.angle} position-y={position.y}>
      <Text
        position-z={radius}
        color="black"
        fontSize={fontSize}
        {...curveProps}
        glyphGeometryDetail={posterConfig.textGlyphDetail}
        onClick={onClick}
        onPointerOver={onPointerOver}
        onPointerOut={onPointerOut}
      >
        {text}
      </Text>
    </group>
  );
}
