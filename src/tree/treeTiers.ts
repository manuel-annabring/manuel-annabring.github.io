import tree from "./treeConfig";

// One cone of the tree. y is the cone's bottom, measured from the trunk's foot.
export type TreeTier = { y: number; radius: number; height: number };

// Splits the space above the trunk into the stacked cones. Shared by the tree body and the baubles,
// so both always agree on where the cone surfaces are.
export function getTreeTiers(): TreeTier[] {
  const { trunkHeight, tiers, tierOverlap, height, baseRadius, topRadiusFactor } = tree;

  // the cones are taller than their slot so each one overlaps the cone below
  const foliageHeight = height - trunkHeight;
  const slotHeight = foliageHeight / (1 + (tiers - 1) * (1 - tierOverlap));
  const step = slotHeight * (1 - tierOverlap);

  return Array.from({ length: tiers }, (_, i) => {
    const t = tiers === 1 ? 0 : i / (tiers - 1); // 0 = lowest cone, 1 = highest
    return {
      y: trunkHeight + i * step,
      radius: baseRadius * (1 - t * (1 - topRadiusFactor)),
      height: slotHeight,
    };
  });
}
