# prince-bangladesh (Prince Bangladesh) — Free Animated Button Library for React, Next.js & Tailwind CSS by Prince (Bangladesh)

A unique animated button with a **glowing meteor orbiting its border** — the meteor travels around the button's radius with a light trail, like a shooting star circling your call-to-action.

Works with **React**, **Next.js**, **Tailwind CSS** and **plain JavaScript**. Zero dependencies, no CSS file to import. Developers can change the **text, colors, size and speed**.

## Install

```bash
npm install prince-bangladesh
```

## React / Next.js

```jsx
import { PrinceMeteor } from "prince-bangladesh";

export default function Page() {
  return (
    <PrinceMeteor onClick={() => alert("Welcome!")}>
      Enroll Now
    </PrinceMeteor>
  );
}
```

## Change text and colors

```jsx
<MeteorButton
  text="Buy Now"
  color="#059669"
  colorTo="#0ea5e9"
  textColor="#ffffff"
  meteorColor="#fde68a"
  size="lg"
  speed={2.5}
  radius={16}
>
  Buy Now
</MeteorButton>
```

## 🚀 Rocket button (second button)

Same button, but **only a rocket orbits the radius** — no meteor dot, no trail:

```jsx
import { PrinceRocket } from "prince-bangladesh";

<PrinceRocket>Enroll Now</PrinceRocket>
```

Or use the `icon` prop on the main button: `<MeteorButton icon="rocket">Enroll Now</MeteorButton>`

Plain JavaScript: `createRocketButton({ text: "Enroll Now" })` from `prince-bangladesh/vanilla`.

## 🛰️ Satellite button (third button)

Only a **satellite orbits the radius**:

```jsx
import { PrinceSatellite } from "prince-bangladesh";

<PrinceSatellite>Enroll Now</PrinceSatellite>
```

## ⭐ Star button (fourth button)

Only a **star orbits the radius**:

```jsx
import { PrinceStar } from "prince-bangladesh";

<PrinceStar>Enroll Now</PrinceStar>
```

## 🚗 Car button (fifth button)

Only a **car drives on top of the radius**. The developer can fully customize the car — `carColor`, `carSize`, `windowColor`, `wheelColor` and `speed`:

```jsx
import { PrinceCar } from "prince-bangladesh";

<PrinceCar
  carColor="#2563eb"
  carSize={1.3}
  windowColor="#e0f2fe"
  wheelColor="#111827"
  speed={4}
>
  Enroll Now
</PrinceCar>
```

## ✈️ Plane button (sixth button)

Only a **plane flies around the radius**:

```jsx
import { PrincePlane } from "prince-bangladesh";

<PrincePlane>Enroll Now</PrincePlane>
```

## 🎨 Customize text, size and model

Every button: change the **text, text color, size and model**:

```jsx
<PrinceCar
  textColor="#fef08a"
  textSize={20}
  size="lg"
  carModel="sports"
  carColor="#dc2626"
>
  Enroll Now
</PrinceCar>

{/* Change the whole button model */}
<PrinceMeteor model="plane">Enroll Now</PrinceMeteor>
```

- `textColor` — text color
- `size` — `"sm" | "md" | "lg"`, or `textSize={20}` for exact px
- `model` — `"meteor" | "rocket" | "satellite" | "star" | "car" | "plane" | "gun"`
- `carModel` — `"sedan" | "sports" | "truck" | "bmw"` (BMW-style luxury sedan)

## ↔️ Direction: left or right

Every button (all 19) can orbit in **any direction** the developer chooses — `right` / `clockwise` (default) or `left` / `counterclockwise` / `reverse`:

```jsx
<PrinceTrain direction="right">Enroll Now</PrinceTrain>
<PrinceTrain direction="left">Enroll Now</PrinceTrain>
```

## With Tailwind CSS

```jsx
<MeteorButton className="shadow-2xl tracking-wide uppercase">
  Get Started
</MeteorButton>
```

## As a link

```jsx
<MeteorButton href="/enroll">Enroll Now</MeteorButton>
```

## Plain JavaScript (no React)

```js
const { createMeteorButton } = require("prince-bangladesh/vanilla");

const btn = createMeteorButton({
  text: "Enroll Now",
  color: "#7c3aed",
  colorTo: "#db2777",
  onClick: () => alert("Welcome!"),
});
document.body.appendChild(btn);
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `text` / `children` | string / node | `"Enroll Now"` | Button label |
| `color` | string | `"#7c3aed"` | Background gradient start |
| `colorTo` | string | `"#db2777"` | Background gradient end |
| `textColor` | string | `"#ffffff"` | Label color |
| `meteorColor` | string | `"#fde68a"` | Meteor and trail color |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Button size |
| `speed` | number | `3` | Seconds for one full orbit |
| `radius` | number | `999` | Border radius in px (999 = pill) |
| `icon` | `"meteor" \| "rocket"` | `"meteor"` | Orbiting head: meteor dot or rocket |
| `href` | string | — | Render as a link instead of a button |
| `className` | string | — | Your own classes (Tailwind works) |
| `style` | object | — | Extra inline styles |
| `onClick`, `type`, `disabled`, … | — | — | All normal button props |

## Notes

- Respects `prefers-reduced-motion` — the meteor stops for users who ask for less motion.
- Keyboard focus ring included.
- TypeScript types included.

## License

MIT © Prince — Made in Bangladesh 🇧🇩


### 7. PrinceGun 🔫

A gun fires, its **bullet orbits the radius** (target is off by default; `showTarget` turns it on):

```jsx
import { PrinceGun } from "prince-bangladesh";

<PrinceGun
  gunColor="#dc2626"
  gunSize={1.2}
  bulletColor="#fbbf24"
  showTarget={false}
  speed={3}
>
  Enroll Now
</PrinceGun>
```


### 8. PrinceTrain 🚂

A train with two bogies runs around the radius:

```jsx
import { PrinceTrain } from "prince-bangladesh";

<PrinceTrain>Enroll Now</PrinceTrain>
```


### 9–12. PrinceShip 🚢 · PrinceHeart ❤️ · PrinceFire 🔥 · PrinceMoon 🌙

```jsx
import { PrinceShip, PrinceHeart, PrinceFire, PrinceMoon } from "prince-bangladesh";

<PrinceShip>Enroll Now</PrinceShip>
<PrinceHeart>Enroll Now</PrinceHeart>
<PrinceFire>Enroll Now</PrinceFire>
<PrinceMoon>Enroll Now</PrinceMoon>
```


### 13–16. PrinceSun ☀️ · PrinceCrown 👑 · PrinceBall ⚽ · PrinceButterfly 🦋

```jsx
import { PrinceSun, PrinceCrown, PrinceBall, PrinceButterfly } from "prince-bangladesh";

<PrinceSun>Enroll Now</PrinceSun>
<PrinceCrown>Enroll Now</PrinceCrown>
<PrinceBall>Enroll Now</PrinceBall>
<PrinceButterfly>Enroll Now</PrinceButterfly>
```


### 17. PrinceTomJerry 🐱🐭

Tom chases Jerry around the radius:

```jsx
import { PrinceTomJerry } from "prince-bangladesh";

<PrinceTomJerry>Enroll Now</PrinceTomJerry>
```


### 18. PrinceSparkle ✨

Sparkles twinkle around the radius:

```jsx
import { PrinceSparkle } from "prince-bangladesh";

<PrinceSparkle>Enroll Now</PrinceSparkle>
```


### 19. PrinceSanta 🎅

A reindeer pulls Santa Claus in his sleigh car 🛷 around the radius:

Click korle **jingle-bell sound** ashbe 🔔 Developer chaile **nijer music** dite parbe, **auto music**-o on korte parbe:

```jsx
<PrinceSanta music="https://example.com/my-music.mp3">Enroll Now</PrinceSanta>
<PrinceSanta music="https://example.com/my-music.mp3" autoMusic loopMusic>Enroll Now</PrinceSanta>
<PrinceSanta sound={false}>Enroll Now</PrinceSanta>
```

Note: browser auto music majhe majhe block kore — prothom click er por theke bajbe.

```jsx
import { PrinceSanta } from "prince-bangladesh";

<PrinceSanta>Enroll Now</PrinceSanta>
```


### 20. PrinceWave 🌊

Radius light keeps changing color and the button wobbles like water 🌊 (no crown, no star). Developer can select any color (then it stays that color):

```jsx
<PrinceWave color="#2563eb" colorTo="#7c3aed" textColor="#ffffff">Enroll Now</PrinceWave>
```

```jsx
import { PrinceWave } from "prince-bangladesh";

<PrinceWave>Enroll Now</PrinceWave>
```


### 21. PrinceKing 👑

Crown (mukut) orbits the radius. Developer can change button color, size, direction and crown color:

```jsx
import { PrinceKing } from "prince-bangladesh";

<PrinceKing crownColor="#f59e0b">Enroll Now</PrinceKing>
```


### 22. PrincePlanets 🪐

Sun, Earth, Saturn, Mars, Moon and star all move around the radius:

```jsx
import { PrincePlanets } from "prince-bangladesh";

<PrincePlanets>Enroll Now</PrincePlanets>
```


### 23. PrinceDino 🦖🥚

Dinosaur egg design inside the button, dinosaur orbits the radius:

```jsx
import { PrinceDino } from "prince-bangladesh";

<PrinceDino>Enroll Now</PrinceDino>
```


### 24. PrinceMoonlight 🌙

Moon design inside the button (craters), moon + star orbit the radius:

```jsx
import { PrinceMoonlight } from "prince-bangladesh";

<PrinceMoonlight>Enroll Now</PrinceMoonlight>
```


### 25. PrinceSaturn 🪐

Saturn-color (golden) button, ring planet orbits. Developer can change color:

```jsx
import { PrinceSaturn } from "prince-bangladesh";

<PrinceSaturn>Enroll Now</PrinceSaturn>
```


### 26. PrinceMoonStar 🌙⭐

Moon + stars inside the button — they twinkle, they do not orbit:

```jsx
import { PrinceMoonStar } from "prince-bangladesh";

<PrinceMoonStar>Enroll Now</PrinceMoonStar>
```


### 27. PrinceEarth 🌍

Earth-like button — blue ocean, green continents inside, Earth + Moon orbit:

```jsx
import { PrinceEarth } from "prince-bangladesh";

<PrinceEarth>Enroll Now</PrinceEarth>
```


### 28. PrinceJupiter 🟠

Jupiter-color button — cream/orange/brown bands + Great Red Spot, satellite light orbits:

```jsx
import { PrinceJupiter } from "prince-bangladesh";

<PrinceJupiter>Enroll Now</PrinceJupiter>
```


### 29. PrinceGalaxy 🌌

Galaxy effect inside — purple/pink nebula + stars, star orbits:

```jsx
import { PrinceGalaxy } from "prince-bangladesh";

<PrinceGalaxy>Enroll Now</PrinceGalaxy>
```


Earth alternate designs: `<PrinceEarth design="real" />` (default), `design="classic"` (green), `design="night"` (dark).


### 30. PrinceStone 🪨

Stone-shaped irregular button with cracks, rock orbits:

```jsx
import { PrinceStone } from "prince-bangladesh";

<PrinceStone>Enroll Now</PrinceStone>
```


Stone alternate: `<PrinceStone design="static" />` — stone does not orbit.
Stone plain: `<PrinceStone design="plain" />` — no stone inside, only stone shape.
Stone smooth: `<PrinceStone design="smooth" />` — broken removed, normal shape.


### 31. PrinceZigzag ⚡

Zigzag-edge button, lightning orbits:

```jsx
import { PrinceZigzag } from "prince-bangladesh";

<PrinceZigzag>Enroll Now</PrinceZigzag>
```


### 32. PrinceTorn ✂️

Torn-paper edge button, scissors orbit:

```jsx
import { PrinceTorn } from "prince-bangladesh";

<PrinceTorn>Enroll Now</PrinceTorn>
```
Torn alter: `<PrinceTorn design="radius" />` — dashed radius line visible, scissors cut along it.


### 33. PrinceDogWalk 🐕

Man walks holding dog leash around the radius:

```jsx
import { PrinceDogWalk } from "prince-bangladesh";

<PrinceDogWalk>Enroll Now</PrinceDogWalk>
```

Any animal instead of dog: `<PrinceDogWalk animal="🐱" />` (cat, rabbit 🐰, horse 🐴 — any emoji).


### 34. PrinceRain 🌧️

Rain falls inside, lightning flashes:

```jsx
import { PrinceRain } from "prince-bangladesh";

<PrinceRain>Enroll Now</PrinceRain>
```
Rain alternate: `<PrinceRain design="static" />` — clouds stay still.


### 35. PrinceSpider 🕷️

Spider-Man effect button — red/blue gradient, a proper radial web inside
(hub, spokes, sagging concentric arcs, dew-drop dots, blue-to-red glow,
clipped inside the button), and a premium glossy code-drawn spider
(red abdomen with highlight/pattern, blue cephalothorax, big shiny eyes,
fangs, jointed segmented legs),
and a **code-drawn spider (not the common emoji) walks ON the button
radius/border, like on a web strand** — glowing web strands run along the
radius, its 8 legs stepping, face toward travel direction all the way round.
**Click korle jal (web) shoot hoy + thwip sound baje**
(synthesized, no audio file needed):

```jsx
import { PrinceSpider } from "prince-bangladesh";

<PrinceSpider>Enroll Now</PrinceSpider>
```

Customize: `color` / `colorTo` (red/blue default), `webColor`, `spiderColor`, `textColor`,
`size`, `direction="left|right"`. Sound off: `<PrinceSpider sound={false} />`
(web still shoots). Own sound: `music="https://.../thwip.mp3"`.
Plain JS: `createSpiderButton({ text: "Enroll Now" })`.

### 36. PrinceForest 🌲🐅

Premium deep-green forest button — button er vitore **onek gach**
(pine + gol gach, jhop, ghas, pata, jonaki, sob code-drawn).
Bagh constant ghure na — **button click korle sundor bagh (tiger)**
hete jay ekbar + **realistic tiger roar/growl sound** (WebAudio
synthesized low growl ~70–120Hz + harmonics + breath noise, ~1.2s;
code diye banano, real recording na):

```jsx
import { PrinceForest } from "prince-bangladesh";

<PrinceForest>Enroll Now</PrinceForest>
```

Likha clear dekhanor jonno lekhar pichone norom dark backdrop +
strong text shadow ache (gach thakleo pora jay).
Customize: `color` / `colorTo` (deep green default), `treeColor`,
`tigerColor`, `textColor`, `textSize`, `size`, `direction="left|right"`
(bagh radius e kon dike hatbe), `speed` (hatar somoy).
Sound off: `<PrinceForest sound={false} />` (bagh tokhono ashbe).
Own sound: `music="https://.../forest.mp3"`.
Plain JS: `createForestButton({ text: "Enroll Now" })`.
