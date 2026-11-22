# Kaboom — Kids Task Dashboard (iPad PWA)

An iPad-friendly task dashboard built with React, TypeScript, and Vite where kids and parents set up tasks with deadlines—and watch hilarious custom cartoon illustrations react as time runs out!

## Features

- **4 Funny Countdown Buddies** (3 custom storybook cartoon stages each — *Chill → Almost Time! → Time's Up!*):
  - **💣 Silly Fuse Bomb**: Butterfly resting on the fuse → sweating bomb with sizzling fuse → comical soot-hair POOF!
  - **🛁 Overflowing Bathtub**: Sunglasses ducky relaxing → panicked splashing overflow → snorkel ducky in a bubble ocean!
  - **🌋 Sneezing Volcano**: Peaceful heart-cloud puffs → puffed cheeks holding a sneeze → hilarious lava ACHOOO!
  - **🦖 Sleepy T-Rex**: Cozy nightcap nap → jolted wide awake roaring → bunny-slipper dino chasing a runaway alarm clock!
- **Urgent Spotlight & Full-Screen iPad Focus Timer**: Tap any card illustration to open a giant desk/countertop countdown timer with an interactive **Peek Funny Stages** bar so kids and parents can preview every illustration immediately.
- **Star Jar, Confetti & Rewards Shelf**: Completing tasks launches confetti, plays cheerful Web Audio chimes, and adds stars toward parent-defined prizes.
- **Optional PIN-Protected Parent Mode**: Toggle **Parent Lock** on/off (default PIN: `1234`). When locked, kids can still view tasks, open Focus Mode, and check off completed missions while task editing, deletion, and prize claiming require the Parent PIN.

## Running Locally

```bash
npm install
npm run dev
```

## Installing on an iPad (Home Screen App)

1. Deploy the app (e.g., Vercel, Netlify, or GitHub Pages) or open your local network dev URL in **Safari** on your iPad.
2. Tap the **Share** button in Safari.
3. Tap **Add to Home Screen** — Kaboom will launch fullscreen like a native iPad app!
