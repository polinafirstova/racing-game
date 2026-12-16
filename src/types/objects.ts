export type BonusType = "star" | "gem" | "sun";
export type ObstacleType = "rock" | "fire" | "tree";
export type ObjectType = BonusType | ObstacleType;

export interface BaseGameObject {
  id: number;
  x: number;
  y: number;
  size: number;
  vanishing?: boolean;
  vanishProgress?: number;
}

export interface BonusGameObject extends BaseGameObject {
  kind: "bonus";
  type: BonusType;
}

export interface ObstacleGameObject extends BaseGameObject {
  kind: "obstacle";
  type: ObstacleType;
}

export type GameObject = BonusGameObject | ObstacleGameObject;
