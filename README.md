# Koodr (كودر) 🇲🇦📱

A Mimo-style learn-to-code mobile app built with **Expo (SDK 58) + React Native + Expo Router + TypeScript**.

## Features

- 🐍 **Python path** & 🌐 **HTML/CSS path** — chapters of bite-sized lessons
- 🧠 **3 exercise types**: multiple choice, fill-in-the-blank, arrange-the-code
- 🔥 **Streaks**, ⚡ **XP**, 🎯 **daily goal**, lesson locking & progress bars
- 🌍 **Bilingual**: Arabic (Darija) + English — switchable at any time
- 🌗 Light / Dark / Auto theme
- 💾 Progress saved on-device with AsyncStorage

## Run it

```bash
npm install
npx expo start
```

Scan the QR code with **Expo Go** (Android/iOS) to try it on your phone.

## Build an APK

```bash
npm install -g eas-cli
eas login
eas build --platform android --profile preview
```

## Structure

```
src/
  app/        # screens (Expo Router): index, path, lesson, profile
  content/    # bilingual curriculum (Python, HTML/CSS)
  components/ # exercise engine (MCQ, fill-blank, arrange)
  state/      # settings (lang/theme) + progress (XP, streak)
  i18n/       # UI strings
```

## Add lessons

Edit `src/content/curriculum.ts` — every lesson is `{ id, title, theory, exercises[] }` with both `ar` and `en` text.
