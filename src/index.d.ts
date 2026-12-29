/**
 * prince-bangladesh
 * Developer: Prince — Bangladesh (npm: prince-on-github)
 * Made in Bangladesh
 */
import * as React from "react";

export interface MeteorButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "color"> {
  /** Button label. Default: "Enroll Now" */
  text?: React.ReactNode;
  children?: React.ReactNode;
  /** Background gradient start color. Default "#7c3aed" */
  color?: string;
  /** Background gradient end color. Default "#db2777" */
  colorTo?: string;
  /** Label color. Default "#ffffff" */
  textColor?: string;
  /** Meteor + trail color. Default "#fde68a" */
  meteorColor?: string;
  /** "sm" | "md" | "lg". Default "md" */
  size?: "sm" | "md" | "lg";
  /** Seconds for one full meteor orbit. Default 3 */
  speed?: number;
  /** Border radius in px. Default 999 (pill) */
  radius?: number;
  /** If set, renders an <a> link instead of a <button> */
  /** Orbiting head: glowing meteor dot or a rocket. Default "meteor" */
  icon?: "meteor" | "rocket" | "satellite" | "star" | "car" | "plane" | "gun" | "train" | "ship" | "heart" | "fire" | "moon" | "sun" | "crown" | "ball" | "butterfly" | "tomjerry" | "sparkle" | "santa" | "king" | "kingcrown" | "planets" | "dino" | "moonlight" | "saturn" | "moonstar" | "earth" | "jupiter" | "galaxy" | "stone" | "zigzag" | "torn" | "dogwalk" | "rain" | "spider" | "forest";
  /** Change the button model: "meteor" | "rocket" | "satellite" | "star" | "car" | "plane" | "gun" | "train" | "ship" | "heart" | "fire" | "moon" | "sun" | "crown" | "ball" | "butterfly" | "tomjerry" | "sparkle" | "santa" | "king" | "kingcrown" | "planets" | "dino" | "moonlight" | "saturn" | "moonstar" | "earth" | "jupiter" | "galaxy" | "stone" | "zigzag" | "torn" | "dogwalk" | "rain" | "spider" | "forest" */
  model?: "meteor" | "rocket" | "satellite" | "star" | "car" | "plane" | "gun" | "train" | "ship" | "heart" | "fire" | "moon" | "sun" | "crown" | "ball" | "butterfly" | "tomjerry" | "sparkle" | "santa" | "king" | "kingcrown" | "planets" | "dino" | "moonlight" | "saturn" | "moonstar" | "earth" | "jupiter" | "galaxy" | "stone" | "zigzag" | "torn" | "dogwalk" | "rain" | "spider" | "forest";
  /** Car model for PrinceCar: "sedan" | "sports" | "truck" | "bmw". Default "sedan" */
  carModel?: "sedan" | "sports" | "truck" | "bmw";
  /** Custom text size in px (overrides size) */
  textSize?: number;
  /** Car color for PrinceCar — any CSS color. Default "#ef4444" (red) */
  carColor?: string;
  /** Alias of carColor */
  iconColor?: string;
  /** Car size: 0.7 small, 1 normal, 1.4 big. Default 1 */
  carSize?: number;
  iconSize?: number;
  /** Car window color. Default "#bae6fd" */
  windowColor?: string;
  /** Car wheel color. Default "#111827" */
  wheelColor?: string;
  /** Bullet color for PrinceGun. Default "#fbbf24" */
  bulletColor?: string;
  /** Gun color for PrinceGun. Default "#111827" */
  gunColor?: string;
  /** Gun size: 0.8 small, 1 normal, 1.3 big. Default 1 */
  gunSize?: number;
  /** Show the target the bullet hits. Default false */
  showTarget?: boolean;
  /** Orbit direction: "right" (clockwise, default) or "left" */
  animal?: string;
  design?: "real" | "classic" | "night" | "static" | "orbit" | "plain" | "smooth" | "radius";
  direction?: "left" | "right" | "clockwise" | "counterclockwise" | "ccw" | "reverse";
  /** Click sound (jingle bells). Default ON for PrinceSanta (jingle), PrinceSpider (thwip) and PrinceForest (soft nature), OFF for others */
  sound?: boolean | string;
  /** Developer's own music file URL — plays instead of jingle bells */
  music?: string;
  musicUrl?: string;
  soundUrl?: string;
  /** Try to start music automatically on load (browser may block until click) */
  autoMusic?: boolean;
  /** Loop the custom music */
  loopMusic?: boolean;
  /** PrinceKing crown (mukut) color */
  crownColor?: string;
  /** PrinceSpider web (jal) color. Default "#ffffff" */
  webColor?: string;
  /** PrinceSpider walking spider body color. Default "#b91c1c" */
  spiderColor?: string;
  /** PrinceForest tree color. Default "#15803d" */
  treeColor?: string;
  /** PrinceForest tiger (bagh) color. Default "#f59e0b" */
  tigerColor?: string;
  href?: string;
  /** Your own classes — Tailwind CSS works */
  className?: string;
  style?: React.CSSProperties;
}

export declare function MeteorButton(props: MeteorButtonProps): JSX.Element;
export declare const PrinceMeteorButton: typeof MeteorButton;
export default MeteorButton;

/** Second button: a rocket orbits the radius instead of the meteor dot. */
export declare function RocketButton(props: MeteorButtonProps): JSX.Element;
export declare const PrinceRocketButton: typeof RocketButton;
export declare const PrinceRocket: typeof RocketButton;

/** Third button: only a satellite orbits the radius. */
export declare function SatelliteButton(props: MeteorButtonProps): JSX.Element;
export declare const PrinceSatellite: typeof SatelliteButton;
export declare const PrinceMeteor: typeof MeteorButton;

/** Fourth button: only a star orbits the radius. */
export declare function StarButton(props: MeteorButtonProps): JSX.Element;
export declare const PrinceStar: typeof StarButton;

/** Fifth button: only a car drives around the radius. */
export declare function CarButton(props: MeteorButtonProps): JSX.Element;
export declare const PrinceCar: typeof CarButton;

/** Sixth button: only a plane flies around the radius. */
export declare function PlaneButton(props: MeteorButtonProps): JSX.Element;
export declare const PrincePlane: typeof PlaneButton;

export declare function ShipButton(props: MeteorButtonProps): JSX.Element;
export declare const PrinceShip: typeof ShipButton;

export declare function HeartButton(props: MeteorButtonProps): JSX.Element;
export declare const PrinceHeart: typeof HeartButton;

export declare function FireButton(props: MeteorButtonProps): JSX.Element;
export declare const PrinceFire: typeof FireButton;

export declare function MoonButton(props: MeteorButtonProps): JSX.Element;
export declare const PrinceMoon: typeof MoonButton;

export declare function SunButton(props: MeteorButtonProps): JSX.Element;
export declare const PrinceSun: typeof SunButton;

export declare function CrownButton(props: MeteorButtonProps): JSX.Element;
export declare const PrinceCrown: typeof CrownButton;

export declare function BallButton(props: MeteorButtonProps): JSX.Element;
export declare const PrinceBall: typeof BallButton;

export declare function ButterflyButton(props: MeteorButtonProps): JSX.Element;
export declare const PrinceButterfly: typeof ButterflyButton;

export declare function TomJerryButton(props: MeteorButtonProps): JSX.Element;
export declare const PrinceTomJerry: typeof TomJerryButton;

export declare function SparkleButton(props: MeteorButtonProps): JSX.Element;
export declare const PrinceSparkle: typeof SparkleButton;

export declare function SantaButton(props: MeteorButtonProps): JSX.Element;
export declare const PrinceSanta: typeof SantaButton;

export declare function KingButton(props: MeteorButtonProps): JSX.Element;

export declare const PrinceWave: typeof KingButton;
export declare const WaveButton: typeof KingButton;

export declare function CrownKingButton(props: MeteorButtonProps): JSX.Element;
export declare const PrinceKing: typeof CrownKingButton;

export declare function PlanetsButton(props: MeteorButtonProps): JSX.Element;
export declare const PrincePlanets: typeof PlanetsButton;

export declare function DinoButton(props: MeteorButtonProps): JSX.Element;
export declare const PrinceDino: typeof DinoButton;

export declare function MoonlightButton(props: MeteorButtonProps): JSX.Element;
export declare const PrinceMoonlight: typeof MoonlightButton;

export declare function SaturnButton(props: MeteorButtonProps): JSX.Element;
export declare const PrinceSaturn: typeof SaturnButton;

export declare function MoonStarButton(props: MeteorButtonProps): JSX.Element;
export declare const PrinceMoonStar: typeof MoonStarButton;

export declare function EarthButton(props: MeteorButtonProps): JSX.Element;
export declare const PrinceEarth: typeof EarthButton;

export declare function JupiterButton(props: MeteorButtonProps): JSX.Element;
export declare const PrinceJupiter: typeof JupiterButton;

export declare function GalaxyButton(props: MeteorButtonProps): JSX.Element;
export declare const PrinceGalaxy: typeof GalaxyButton;

export declare function StoneButton(props: MeteorButtonProps): JSX.Element;
export declare const PrinceStone: typeof StoneButton;

export declare function ZigzagButton(props: MeteorButtonProps): JSX.Element;
export declare const PrinceZigzag: typeof ZigzagButton;

export declare function TornButton(props: MeteorButtonProps): JSX.Element;
export declare const PrinceTorn: typeof TornButton;

export declare function DogWalkButton(props: MeteorButtonProps): JSX.Element;
export declare const PrinceDogWalk: typeof DogWalkButton;

export declare function RainButton(props: MeteorButtonProps): JSX.Element;
export declare const PrinceRain: typeof RainButton;

/** PrinceSpider: code-drawn spider walks ON the radius like on a web; click shoots a web (jal) + thwip sound. */
export declare function SpiderButton(props: MeteorButtonProps): JSX.Element;
export declare const PrinceSpider: typeof SpiderButton;

/** PrinceForest: premium deep-green forest full of code-drawn trees inside; click korle sundor bagh (tiger) border/radius borabor hete ghure ekbar + soft nature sound. */
export declare function ForestButton(props: MeteorButtonProps): JSX.Element;
export declare const PrinceForest: typeof ForestButton;
