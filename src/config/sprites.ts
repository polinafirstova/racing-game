import car from "../assets/sprites/car.svg";
import fire from "../assets/sprites/fire.svg";
import gem from "../assets/sprites/gem.svg";
import rock from "../assets/sprites/rock.svg";
import star from "../assets/sprites/star.svg";
import sun from "../assets/sprites/sun.svg";
import tree from "../assets/sprites/tree.svg";
import type { ObjectType } from "../types";

export const SPRITES: Record<ObjectType, string> = {
  star,
  gem,
  sun,
  rock,
  fire,
  tree,
};

export const CAR_SPRITE = car;
