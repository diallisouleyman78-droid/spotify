# Spotify Clone - React Native with Supabase

A full-featured Spotify clone built with React Native and TypeScript, using Supabase as the backend. The app is designed to look and feel exactly like Spotify, with a dark theme, smooth navigation, and all the core features.

## Features

- **Authentication**: Login and signup with email/password using Supabase Auth
- **Home Screen**: Recently played, personalized playlists, and recommendations
- **Search Screen**: Browse music by categories with Spotify-style category cards
- **Library Screen**: Manage your playlists, artists, and albums
- **Music Player**: Full-featured player with playback controls, progress bar, and shuffle/repeat
- **Spotify Design**: Authentic Spotify dark theme with exact color scheme and styling
- **TypeScript**: Fully typed for better development experience

## Tech Stack

- **React Native**: Mobile app framework
- **TypeScript**: Type-safe development
- **Supabase**: Backend (Authentication, Database)
- **React Navigation**: Navigation (Stack and Bottom Tabs)
- **React Native Vector Icons**: Icons
- **React Native Reanimated**: Smooth animations
- **React Native Gesture Handler**: Touch gestures
- **React Native Linear Gradient**: Beautiful gradients

## Prerequisites

- Node.js >= 16
- npm or yarn
- React Native CLI
- Android Studio (for Android development)
- Xcode (for iOS development - macOS only)
- Supabase account

## Setup Instructions

### 1. Install Dependencies

```bash
cd SpotifyClone
npm install
```

### 2. Set Up Supabase

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Navigate to your project settings
3. Copy your Supabase URL and anon key
4. Update the Supabase configuration in `src/config/supabase.ts`:

```typescript
const supabaseUrl = 'YOUR_SUPABASE_URL';
const supabaseAnonKey = 'YOUR_SUPABASE_ANON_KEY';
```

### 3. Set Up Database

Run the SQL schema provided in `supabase-schema.sql` in your Supabase SQL editor to create the necessary tables.

### 4. Configure Android

1. Create a debug keystore:

```bash
cd android/app
keytool -genkeypair -v -storetype PKCS12 -keystore debug.keystore -storepass android -alias androiddebugkey -keypass android -keyalg RSA -keysize 2048 -validity 10000
```

2. The keystore is already configured in `android/app/build.gradle`

### 5. Configure iOS (macOS only)

1. Install CocoaPods dependencies:

```bash
cd ios
pod install
cd ..
```

### 6. Run the App

**Android:**
```bash
npm run android
```

**iOS:**
```bash
npm run ios
```

**Start Metro bundler (if not auto-started):**
```bash
npm start
```

## Project Structure

```
SpotifyClone/
├── android/                 # Android native code
├── ios/                     # iOS native code
├── src/
│   ├── config/             # Configuration files (Supabase)
│   ├── navigation/         # Navigation setup
│   ├── screens/            # App screens
│   │   ├── auth/           # Login, Signup
│   │   ├── home/           # Home screen
│   │   ├── search/         # Search screen
│   │   ├── library/        # Library screen
│   │   └── player/         # Music player
│   └── theme/              # Theme configuration (colors, typography, spacing)
├── App.tsx                 # Main app component
├── package.json            # Dependencies
└── tsconfig.json          # TypeScript configuration
```

## Database Schema

The app uses the following Supabase tables:

- `profiles` - User profiles
- `playlists` - User playlists
- `tracks` - Music tracks
- `playlist_tracks` - Playlist-track relationships
- `saved_tracks` - User's saved tracks

See `supabase-schema.sql` for the complete schema.

## Features Implementation Status

- ✅ Authentication (Login/Signup)
- ✅ Home Screen with playlists and recommendations
- ✅ Search Screen with category browsing
- ✅ Library Screen with playlists, artists, albums
- ✅ Music Player UI with controls
- ✅ Spotify Dark Theme
- ✅ Bottom Navigation
- ✅ TypeScript Configuration
- ⏳ Real music playback (needs audio implementation)
- ⏳ Playlist creation and management
- ⏳ Search functionality with Supabase
- ⏳ Real-time data synchronization

## Customization

### Theme Colors

Edit `src/theme/colors.ts` to customize the app's color scheme.

### Typography

Edit `src/theme/typography.ts` to customize fonts and text styles.

### Navigation

Edit `src/navigation/Navigation.tsx` to modify the navigation structure.

## Troubleshooting

### Metro bundler issues

```bash
npm start -- --reset-cache
```

### Android build issues

```bash
cd android
./gradlew clean
cd ..
npm run android
```

### iOS build issues

```bash
cd ios
pod deintegrate
pod install
cd ..
npm run ios
```

### TypeScript errors

Make sure all dependencies are installed:

```bash
npm install
```

## Contributing

This is a learning project. Feel free to fork and modify it for your own use.

## License

This project is for educational purposes only. It is not affiliated with Spotify AB.

## Acknowledgments

- Design inspired by Spotify
- Built with React Native and Supabase
- Icons from Material Community Icons
# spotify
