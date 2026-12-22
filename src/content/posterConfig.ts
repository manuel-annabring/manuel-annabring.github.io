const poster = {
  layerStep: 0.003, // avoid z-fighting between column body and posters, set a layer per poster
  imageRadialSegmentsMin: 2,
  imageRadialSegmentsPerRadian: 10,
  textGlyphDetail: 2, // glyphGeometryDetail: subdivides each letter so it follows the curve
  clickDragThreshold: 5,
  glow: 0.45, // how much of its own color an image poster emits, so it stays bright in the evening
};

export default poster;
