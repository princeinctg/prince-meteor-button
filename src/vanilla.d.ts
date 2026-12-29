/**
 * prince-bangladesh
 * Developer: Prince — Bangladesh (npm: prince-on-github)
 * Made in Bangladesh
 */
export interface MeteorButtonOptions {
  text?: string;
  color?: string;
  colorTo?: string;
  textColor?: string;
  meteorColor?: string;
  size?: "sm" | "md" | "lg";
  speed?: number;
  radius?: number;
  icon?: "meteor" | "rocket" | "satellite" | "star" | "car" | "plane" | "gun" | "train" | "ship" | "heart" | "fire" | "moon" | "sun" | "crown" | "ball" | "butterfly" | "tomjerry" | "sparkle" | "santa" | "king" | "kingcrown" | "planets" | "dino" | "moonlight" | "saturn" | "moonstar" | "earth" | "jupiter" | "galaxy" | "stone" | "zigzag" | "torn" | "dogwalk" | "rain" | "spider" | "forest";
  model?: "meteor" | "rocket" | "satellite" | "star" | "car" | "plane" | "gun" | "train" | "ship" | "heart" | "fire" | "moon" | "sun" | "crown" | "ball" | "butterfly" | "tomjerry" | "sparkle" | "santa" | "king" | "kingcrown" | "planets" | "dino" | "moonlight" | "saturn" | "moonstar" | "earth" | "jupiter" | "galaxy" | "stone" | "zigzag" | "torn" | "dogwalk" | "rain" | "spider" | "forest";
  carModel?: "sedan" | "sports" | "truck" | "bmw";
  textSize?: number;
  carColor?: string;
  iconColor?: string;
  carSize?: number;
  iconSize?: number;
  windowColor?: string;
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
  type?: string;
  disabled?: boolean;
  className?: string;
  onClick?: (event: Event) => void;
}

export declare function createMeteorButton(
  options?: MeteorButtonOptions
): HTMLButtonElement | HTMLAnchorElement;

export default createMeteorButton;

export declare function createRocketButton(
  options?: MeteorButtonOptions
): HTMLButtonElement | HTMLAnchorElement;

export declare function createSatelliteButton(
  options?: MeteorButtonOptions
): HTMLButtonElement | HTMLAnchorElement;

export declare function createStarButton(
  options?: MeteorButtonOptions
): HTMLButtonElement | HTMLAnchorElement;

export declare function createCarButton(
  options?: MeteorButtonOptions
): HTMLButtonElement | HTMLAnchorElement;

export declare function createPlaneButton(
  options?: MeteorButtonOptions
): HTMLButtonElement | HTMLAnchorElement;
export declare function createGunButton(
  options?: MeteorButtonOptions
): HTMLButtonElement | HTMLAnchorElement;

export declare function createTrainButton(
  options?: MeteorButtonOptions
): HTMLButtonElement | HTMLAnchorElement;

export declare function createShipButton(
  options?: MeteorButtonOptions
): HTMLButtonElement | HTMLAnchorElement;

export declare function createHeartButton(
  options?: MeteorButtonOptions
): HTMLButtonElement | HTMLAnchorElement;

export declare function createFireButton(
  options?: MeteorButtonOptions
): HTMLButtonElement | HTMLAnchorElement;

export declare function createMoonButton(
  options?: MeteorButtonOptions
): HTMLButtonElement | HTMLAnchorElement;

export declare function createSunButton(
  options?: MeteorButtonOptions
): HTMLButtonElement | HTMLAnchorElement;

export declare function createCrownButton(
  options?: MeteorButtonOptions
): HTMLButtonElement | HTMLAnchorElement;

export declare function createBallButton(
  options?: MeteorButtonOptions
): HTMLButtonElement | HTMLAnchorElement;

export declare function createButterflyButton(
  options?: MeteorButtonOptions
): HTMLButtonElement | HTMLAnchorElement;

export declare function createTomJerryButton(
  options?: MeteorButtonOptions
): HTMLButtonElement | HTMLAnchorElement;

export declare function createSparkleButton(
  options?: MeteorButtonOptions
): HTMLButtonElement | HTMLAnchorElement;

export declare function createSantaButton(
  options?: MeteorButtonOptions
): HTMLButtonElement | HTMLAnchorElement;

export declare function createKingButton(
  options?: MeteorButtonOptions
): HTMLButtonElement | HTMLAnchorElement;

export declare function createWaveButton(
  options?: MeteorButtonOptions
): HTMLButtonElement | HTMLAnchorElement;

export declare function createPrinceKingButton(
  options?: MeteorButtonOptions
): HTMLButtonElement | HTMLAnchorElement;

export declare function createPlanetsButton(
  options?: MeteorButtonOptions
): HTMLButtonElement | HTMLAnchorElement;

export declare function createDinoButton(
  options?: MeteorButtonOptions
): HTMLButtonElement | HTMLAnchorElement;

export declare function createMoonlightButton(
  options?: MeteorButtonOptions
): HTMLButtonElement | HTMLAnchorElement;

export declare function createSaturnButton(
  options?: MeteorButtonOptions
): HTMLButtonElement | HTMLAnchorElement;

export declare function createMoonStarButton(
  options?: MeteorButtonOptions
): HTMLButtonElement | HTMLAnchorElement;

export declare function createEarthButton(
  options?: MeteorButtonOptions
): HTMLButtonElement | HTMLAnchorElement;

export declare function createJupiterButton(
  options?: MeteorButtonOptions
): HTMLButtonElement | HTMLAnchorElement;

export declare function createGalaxyButton(
  options?: MeteorButtonOptions
): HTMLButtonElement | HTMLAnchorElement;

export declare function createStoneButton(
  options?: MeteorButtonOptions
): HTMLButtonElement | HTMLAnchorElement;

export declare function createZigzagButton(
  options?: MeteorButtonOptions
): HTMLButtonElement | HTMLAnchorElement;

export declare function createTornButton(
  options?: MeteorButtonOptions
): HTMLButtonElement | HTMLAnchorElement;

export declare function createDogWalkButton(
  options?: MeteorButtonOptions
): HTMLButtonElement | HTMLAnchorElement;

export declare function createRainButton(
  options?: MeteorButtonOptions
): HTMLButtonElement | HTMLAnchorElement;

/** PrinceSpider: code-drawn spider walks ON the radius like on a web; click shoots a web (jal) + thwip sound. */
export declare function createSpiderButton(
  options?: MeteorButtonOptions
): HTMLButtonElement | HTMLAnchorElement;

/** PrinceForest: premium deep-green forest full of code-drawn trees inside; click korle sundor bagh (tiger) border/radius borabor hete ghure ekbar + soft nature sound. */
export declare function createForestButton(
  options?: MeteorButtonOptions
): HTMLButtonElement | HTMLAnchorElement;
