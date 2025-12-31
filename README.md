# Ecosense Mobile App

A WebView-based mobile application that wraps the Ecosense web platform into a native Android/iOS app.

## Overview

This app uses React Native WebView to display the Ecosense website (https://ecosense.ducbinh203.tech) in a native mobile application shell.

## Features

- Full-screen WebView displaying Ecosense web platform
- Native splash screen with Ecosense branding
- Optimized for Android and iOS
- Safe area handling for notch and status bar
- Loading indicator during page load

## Development

### Install dependencies

```bash
npm install
```

### Start development server

```bash
npm start
```

### Run on Android

```bash
npm run android
```

### Run on iOS

```bash
npm run ios
```

## Building APK

### Using EAS Build (Recommended)

```bash
# Install EAS CLI
npm install -g eas-cli

# Login to Expo
eas login

# Build APK for preview/testing
eas build --platform android --profile preview

# Build APK for production
eas build --platform android --profile production
```

### Local Build

```bash
# Build locally (requires Android Studio)
eas build --platform android --profile preview --local
```

## App Configuration

- **App Name**: Ecosense
- **Package ID**: com.ducbinh203.ecosense
- **Website**: https://ecosense.ducbinh203.tech
- **Version**: 1.0.0

## Project Structure

```
ecosense-app/
├── app/                    # App screens and routing
│   ├── (tabs)/
│   │   ├── index.tsx      # Main WebView screen
│   │   └── _layout.tsx    # Tab layout
│   └── _layout.tsx        # Root layout
├── assets/
│   └── images/            # App icons and splash screens
├── components/            # Reusable components
├── app.json              # Expo configuration
└── eas.json              # EAS Build configuration
```

## Assets

- **App Icon**: Green leaf icon on emerald background (#10b981)
- **Splash Screen**: Full-screen green background with centered logo
- **Adaptive Icon**: Android Material Design adaptive icon

## License

Private
