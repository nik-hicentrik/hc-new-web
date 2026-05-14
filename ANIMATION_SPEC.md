# HIcentrik — Animation & Micro-Interaction Specification

## File Map

```
hicentrik/
├── tailwind.config.js                  ← Brand tokens, custom animations, plugin utilities
└── src/
    ├── App.jsx                         ← Root: imports CSS, boots useScrollAnimations
    ├── animations/
    │   ├── keyframes.css               ← ALL @keyframe definitions (source of truth)
    │   ├── animations.css              ← Applied utility classes referencing keyframes
    │   ├── useScrollAnimations.js      ← Hooks: scroll reveal, counters, stagger, tilt, ripple
    │   └── useDelightSystem.js         ← Hooks: cursor trail, easter eggs, typewriter, particles
    └── components/
        ├── NavBar.jsx                  ← Glass nav, underline links, scroll-aware opacity
        ├── HeroSection.jsx             ← Full hero: orbs, particles, glitch, typewriter, CTA
        ├── ServiceCards.jsx            ← Rotating border glow, stagger entrance
        ├── StatsSection.jsx            ← Counter animation on scroll
        └── TestimonialCards.jsx        ← Glass cards with mouse tilt
```

---

## 1. Hero Section Animations

### Particle / Dot Field
- **Approach**: Two-layer system
  - CSS-only: 20 `.particle-dot` divs with `--x`, `--y`, `--duration`, `--delay` custom properties. Zero JS overhead.
  - Canvas fallback: `useParticleField()` hook renders to a `<canvas>` for richer motion when needed.
- **Keyframe**: `particle-drift` (diagonal upward float with fade in/out)
- **Performance**: `position: absolute`, no layout properties animated

### "HI + AI" Text Reveal
- **Strategy**: Glitch effect chosen for maximum impact — layered `::before` / `::after` pseudo-elements with `clip-path` slice animations run offset from the `::char` stagger entrance.
- **Sequence**:
  1. Each `.char` span runs `char-reveal` (Y + rotateX entrance) with `animation-delay: calc(var(--i) * 0.06s)`
  2. After 1.5s, `glitch-primary` and `glitch-secondary` begin on pseudo-elements
- **Keyframes**: `char-reveal`, `glitch-primary`, `glitch-secondary`

### Floating Orbs
- Three sizes: `.orb-primary` (400px), `.orb-secondary` (280px), `.orb-accent` (140px)
- Each runs `float` (or `float-slow`, `float-fast`) plus `orb-color-shift` simultaneously
- `mix-blend-mode: screen` ensures they blend additively against the dark background
- `filter: blur(60px)` creates the soft glow effect

### CTA Button Pulse Glow
- `btn-pulse-glow` expands two concentric box-shadow rings (blue outer, violet inner)
- Shimmer sweep via `::before` + `btn-shimmer` keyframe (skewed white gradient traverses the button every 3s)
- On hover: pulse pauses, gradient brightens, `translateY(-2px) scale(1.03)` lifts the button
- On click: `useRipple()` injects a `.ripple` span at cursor coordinates

---

## 2. Scroll-Triggered Animations

### IntersectionObserver Pattern
```js
// In useScrollAnimations.js
const observer = new IntersectionObserver(callback, {
  threshold: 0.15,
  rootMargin: '0px 0px -60px 0px'  // triggers slightly before bottom edge
});
// All .will-animate elements are observed
// Callback adds .animate-in → triggers fade-up animation
// once: true means observer disconnects after first trigger (performance)
```

### CSS State Machine
```
.will-animate          → opacity: 0; transform: translateY(40px)
.will-animate.animate-in → animation: fade-up 0.7s cubic-bezier(0.22,1,0.36,1) forwards
.will-animate[data-delay="N"] → staggered animation-delay
```

### Stats Counter
- `useStatCounter(target, options)` returns a `ref` to attach to the number `<span>`
- Uses `requestAnimationFrame` loop with `easeOutCubic` timing
- Triggers on `IntersectionObserver` at 50% visibility
- Parent `.stat-item` receives `.counting` class which triggers the CSS glow reveal

### Card Stagger
- `useCardStagger('.card-stagger', { staggerMs: 90 })` observes the container
- When container enters viewport, cards receive `.animate-in` with `setTimeout(fn, index * 90)`
- Keyframe: `card-enter` (translateY + scale entrance)

---

## 3. Hover Micro-Interactions

### Service Cards
```css
/* 1. Transform lift */
.service-card:hover {
  transform: translateY(-6px) scale(1.02);
}
/* 2. Rotating conic gradient border */
.service-card:hover::before {
  opacity: 1;
  animation: border-glow-rotate 3s linear infinite;
}
/* 3. Box shadow glow */
box-shadow: 0 0 20px rgba(37,99,235,0.35), 0 20px 50px rgba(37,99,235,0.15);
```
- Card icon `.card-icon` scales 1.15 and rotates -5deg independently

### CTA Button
- Ripple: JS-injected `.ripple` span at click coordinates → `ripple-expand` keyframe
- Shimmer: continuous `btn-shimmer` on `::before` every 3s
- Sonar ping: `useCTASonarPing()` adds 3 staggered `.glow-ring` elements on hover

### Nav Links
- `::after` pseudo-element: `width: 100%`, `scaleX(0)` → `scaleX(1)` on hover
- `transform-origin: left center` for directional slide
- Transition: `cubic-bezier(0.22, 1, 0.36, 1)` for snappy deceleration

### Testimonial Cards (3D Tilt)
```js
// useCardTilt — maps mouse position to CSS rotateX/rotateY
const rotateX = ((y - centerY) / centerY) * -maxTilt;  // maxTilt: 8deg
const rotateY = ((x - centerX) / centerX) * maxTilt;
el.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(0)`;
// On leave: smooth return via transition: 0.4s ease
```

---

## 4. Continuous Ambient Animations

| Element | Keyframe | Duration | Notes |
|---|---|---|---|
| Orbs | `float` + `orb-color-shift` | 8–10s | Three instances, offset delays |
| Background radial gradient | `gradient-breathe` | 10s | Scale + opacity pulse on `::before` |
| Background conic | `gradient-shift` | 20s | Hue rotation on `::after` |
| Glow rings | `glow-pulse` + `glow-pulse-secondary` | 2.5–3.5s | 3 rings, each 0.8s delay offset |
| Scan line | `scan-line` | 4s | `translateY(-100% → 1000%)` |
| Scroll progress bar | JS scaleX | — | `transform: scaleX(progress)` on scroll event |

---

## 5. All CSS Keyframes Reference

| Name | File | Purpose |
|---|---|---|
| `float` | keyframes.css:14 | Orb vertical bob |
| `float-slow` | keyframes.css:22 | Slow orb variation |
| `float-fast` | keyframes.css:30 | Fast orb variation |
| `glow-pulse` | keyframes.css:40 | Expanding ring fade |
| `glow-pulse-secondary` | keyframes.css:51 | Offset secondary ring |
| `particle-drift` | keyframes.css:62 | Diagonal particle float |
| `particle-drift-reverse` | keyframes.css:75 | Reverse diagonal |
| `gradient-shift` | keyframes.css:86 | Hue + position shift |
| `gradient-breathe` | keyframes.css:97 | Radial scale + opacity |
| `fade-up` | keyframes.css:104 | Section scroll entrance |
| `fade-up-hero` | keyframes.css:111 | Hero dramatic entrance |
| `fade-left` | keyframes.css:118 | Slide from left |
| `fade-right` | keyframes.css:125 | Slide from right |
| `glitch-primary` | keyframes.css:133 | Blue ghost clip-path |
| `glitch-secondary` | keyframes.css:148 | Violet ghost clip-path |
| `cursor-blink` | keyframes.css:162 | Typewriter cursor |
| `char-reveal` | keyframes.css:169 | Per-character entrance |
| `btn-pulse-glow` | keyframes.css:178 | CTA dual ring pulse |
| `btn-shimmer` | keyframes.css:187 | Button surface sweep |
| `ripple-expand` | keyframes.css:196 | Click ripple |
| `count-up` | keyframes.css:203 | Stat counter entrance |
| `digit-roll` | keyframes.css:210 | Slot-machine digit |
| `card-enter` | keyframes.css:217 | Card scroll entrance |
| `border-glow-rotate` | keyframes.css:224 | Conic border spin |
| `orb-color-shift` | keyframes.css:230 | Orb hue drift |
| `scan-line` | keyframes.css:238 | Sci-fi scan effect |
| `breathe` | keyframes.css:248 | Subtle scale pulse |
| `underline-slide` | keyframes.css:255 | Nav underline |
| `emoji-cosmic-rise` | keyframes.css:264 | Easter egg emojis |
| `cursor-spark` | keyframes.css:278 | Cursor trail dot |
| `progress-fill` | keyframes.css:286 | Scroll bar fill |

---

## 6. Tailwind Custom Classes Quick Reference

### Glass Morphism
```html
<!-- Dark glass -->
<div class="glass-navy rounded-2xl p-8">...</div>

<!-- Blue-tinted glass -->
<div class="glass-blue rounded-xl p-6">...</div>

<!-- Neutral glass -->
<div class="glass rounded-xl p-6">...</div>
```

### Neon Text
```html
<h2 class="text-glow-blue">Electric headline</h2>
<span class="text-glow-violet">Accent word</span>
<span class="text-glow-cyan">Highlight</span>
<span class="text-gradient">Gradient text</span>
```

### Box Shadow Glow
```html
<div class="shadow-glow-blue">Blue card</div>
<div class="shadow-glow-violet">Violet card</div>
<div class="shadow-glow-brand">Brand dual glow</div>
```

### Animation Utilities
```html
<div class="animate-float">Floating element</div>
<div class="animate-breathe">Breathing element</div>
<div class="animate-glow-pulse">Expanding ring</div>
<div class="animate-gradient-shift">Shifting gradient</div>
```

---

## 7. Delight Moments

### Cursor Trail (Active by default)
- `useCursorTrail()` creates 1 spark particle per movement event
- Particles are 3–7px colored dots (blue/violet/cyan) that fade over 600ms
- Throttled with `requestAnimationFrame` for zero jank
- Automatically disabled when `prefers-reduced-motion: reduce` is set

### Triple-Click Logo Easter Egg
- Triple-clicking the HI logo within 800ms launches 12 AI/thinking emojis
- Emojis float upward with randomised `--drift-x` and spin values
- Keyframe: `emoji-cosmic-rise`
- 3-second cooldown prevents spam

### Konami Code — "Synapse Mode"
- Input: Up Up Down Down Left Right Left Right B A
- Effect: Full-page `hue-rotate` animation cycles for 8 seconds
- Toast banner appears: "SYNAPSE MODE: ACTIVE" in monospace
- Also launches a 20-emoji burst from screen center

### Typewriter Tagline
- `useTypewriter()` cycles through 3 brand phrases
- Types at 55ms/char, deletes at 25ms/char
- Cursor blink via `.typewriter-cursor::after` CSS pseudo-element
- Loop: true (cycles indefinitely)

---

## 8. Performance Notes

- All transitions animate only `transform` and `opacity` (GPU composited, no layout reflow)
- `will-change: transform, opacity` applied to all animated elements
- `backface-visibility: hidden` on all elements prevents subpixel blur artifacts
- Particle canvas uses `requestAnimationFrame` with `ctx.clearRect` — no DOM manipulation per frame
- IntersectionObserver disconnects after first trigger (`once: true`) to avoid continuous observation overhead
- `prefers-reduced-motion: reduce` disables all animations globally via a single media query block
- Orb `filter: blur()` is GPU-accelerated on modern browsers; contained within `overflow: hidden` sections
- CSS custom properties (`--duration`, `--delay`, `--x`, `--y`) allow 20 particles from a single class definition
