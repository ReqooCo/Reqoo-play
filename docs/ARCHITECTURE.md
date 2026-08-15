# Reqoo Play — Technical Architecture

## Product
Premium mobile-first Bahasa Melayu interactive learning game.

## V1 stack
- HTML/CSS/JavaScript
- Phaser.js
- PWA / static hosting
- GitHub Pages compatible
- JSON-driven learning content
- localStorage progress with a future sync adapter

## Core scenes
1. BootScene — boot, config, device checks
2. PreloadScene — load shared assets
3. HomeScene — player dashboard
4. WorldMapScene — Dunia 1 progression
5. LevelSelectScene — level cards and lock state
6. GameScene — reusable question gameplay
7. ResultScene — score, stars, mastery and rewards
8. ProfileScene — progress summary
9. SettingsScene — sound, accessibility and preferences

## Game state
`boot → home → worldMap → levelSelect → gameplay → result → worldMap`

Gameplay states:
`question → answering → feedback → nextQuestion → completed`

## Architecture rules
- Keep content separate from engine code.
- Keep visual assets separate from content JSON.
- Build one reusable gameplay engine; subjects/topics are data.
- Access/license control must remain outside the game engine behind an adapter.
- Never put secrets or payment credentials in client-side code.
- Prefer small compressed assets and lazy-load world-specific assets.

## Recommended tree
```text
/
├─ index.html
├─ manifest.webmanifest
├─ sw.js
├─ src/
│  ├─ main.js
│  ├─ config.js
│  ├─ scenes/
│  │  ├─ BootScene.js
│  │  ├─ PreloadScene.js
│  │  ├─ HomeScene.js
│  │  ├─ WorldMapScene.js
│  │  ├─ LevelSelectScene.js
│  │  ├─ GameScene.js
│  │  ├─ ResultScene.js
│  │  ├─ ProfileScene.js
│  │  └─ SettingsScene.js
│  ├─ systems/
│  │  ├─ QuestionEngine.js
│  │  ├─ ProgressStore.js
│  │  ├─ RewardSystem.js
│  │  ├─ AudioSystem.js
│  │  └─ AccessAdapter.js
│  └─ ui/
│     ├─ Button.js
│     ├─ ProgressBar.js
│     ├─ StarMeter.js
│     └─ FeedbackModal.js
├─ data/
│  ├─ worlds.json
│  └─ questions/
│     └─ dunia-1.json
├─ assets/
│  ├─ characters/
│  ├─ ui/
│  ├─ worlds/
│  ├─ particles/
│  └─ audio/
└─ docs/
```

## Content contract
Question records should contain:
`id, subject, topic, type, prompt, options, answer, explanation, difficulty, points, hint, asset, tags`.

## Progress contract
Store only non-sensitive player progress locally:
- completed levels
- best score
- stars
- XP
- mastery
- settings

A future server adapter can synchronize progress without rewriting gameplay scenes.

## V1 performance target
- Mobile-first layout
- Avoid unnecessary full-screen redraws
- Reuse textures and UI objects
- Lazy-load world assets
- Keep animations short and purposeful
- Test on iPhone/iPad Safari and Chrome mobile
