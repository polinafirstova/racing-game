export type BonusType = "star" | "gem" | "sun";
export type ObstacleType = "rock" | "fire" | "tree";
export type ObjectType = BonusType | ObstacleType;

export type ObjectKind = "bonus" | "obstacle";

export interface GameObject {
  id: number;
  type: ObjectType;
  kind: ObjectKind;
  x: number;
  y: number;
  size: number;
  vanishing?: boolean;
  vanishProgress?: number;
}
