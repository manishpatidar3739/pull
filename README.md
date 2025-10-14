# Pull - React Native App

A modern React Native application following industry best practices with a scalable folder structure.

## 📁 Project Structure

```
Pull/
├── App.tsx                      # Root component
├── rootNavigation.tsx           # Navigation reference for programmatic navigation
├── app/
│   ├── assets/                  # Images, fonts, and other static assets
│   ├── components/              # Reusable UI components
│   │   ├── Button/
│   │   ├── Input/
│   │   ├── Modal/
│   │   ├── Header/
│   │   └── showAlertMessage.tsx
│   ├── config/                  # Configuration files
│   ├── contexts/                # React Context providers
│   │   ├── Auth.tsx
│   │   └── authService.ts
│   ├── navigation/              # Navigation setup
│   │   ├── navigation.tsx       # Main navigation container
│   │   ├── tabBar.tsx          # Custom tab bar
│   │   └── styles.tsx
│   ├── screens/                 # Application screens
│   │   ├── authService/        # Authentication screens
│   │   │   ├── signin/
│   │   │   ├── signup/
│   │   │   └── welcomeScreen/
│   │   └── appService/         # Main app screens
│   │       ├── home/
│   │       └── profile/
│   ├── services/               # API services
│   │   └── config/
│   │       └── index.tsx       # API base URL and configuration
│   ├── theme/                  # Theme configuration
│   │   ├── colors.tsx
│   │   ├── Dimensions.tsx
│   │   ├── Fonts.tsx
│   │   └── constantImages.tsx
│   └── utils/                  # Utility functions
│       ├── apiEndPoints.tsx    # API endpoint definitions
│       ├── httpClient.tsx      # HTTP client for API calls
│       ├── UserContext.tsx     # User state management
│       ├── Loader.tsx          # Loading indicator component
│       └── scale.tsx           # Responsive scaling utilities
├── android/                    # Android native code
├── ios/                       # iOS native code
└── package.json

```

## 🚀 Getting Started

### Prerequisites

- Node.js >= 20
- React Native development environment set up
- For iOS: Xcode and CocoaPods
- For Android: Android Studio and SDK

### Installation

1. **Clone the repository**
   ```bash
   cd Pull
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Install iOS dependencies (Mac only)**
   ```bash
   cd ios && pod install && cd ..
   ```

4. **Update API Configuration**
   
   Edit `app/services/config/index.tsx` to set your API base URL:
   ```typescript
   export const BASEURL = 'https://your-api-url.com';
   ```

### Running the App

#### iOS
```bash
npm run ios
# or
yarn ios
```

#### Android
```bash
npm run android
# or
yarn android
```

## 🏗️ Architecture

### Key Features

- **Modular Structure**: Organized by feature with clear separation of concerns
- **Navigation**: React Navigation with Stack and Tab navigators
- **State Management**: Context API for authentication and user state
- **API Integration**: Axios-based HTTP client with error handling
- **Form Validation**: Formik + Yup for form management
- **Theme System**: Centralized colors, fonts, and dimensions
- **Responsive Design**: Scale utilities for device-independent UI

### Core Technologies

- React Native 0.82.0
- React Navigation 7.x
- TypeScript
- Axios for API calls
- AsyncStorage for local persistence
- Formik & Yup for forms

## 📝 Development Guidelines

### Adding New Screens

1. Create a folder in `app/screens/authService/` or `app/screens/appService/`
2. Create a `components/` subfolder for screen-specific components
3. Create `index.tsx` as the main screen component
4. Add navigation in `app/navigation/navigation.tsx`

Example:
```
app/screens/appService/newScreen/
├── components/
│   ├── NewScreenView.tsx
│   └── styles.tsx
└── index.tsx
```

### Adding API Endpoints

1. Add endpoint to `app/utils/apiEndPoints.tsx`
2. Use `apiCall()` from `app/utils/httpClient.tsx` to make requests

Example:
```typescript
// In apiEndPoints.tsx
export default {
  GET_DATA: '/api/v1/data',
};

// In your component
import { apiCall } from '../utils/httpClient';
import endpoints from '../utils/apiEndPoints';

const response = await apiCall('GET', endpoints.GET_DATA, null, {
  Authorization: `Bearer ${token}`,
});
```

### Styling

- Use centralized colors from `app/theme/colors.tsx`
- Use font sizes from `app/theme/Fonts.tsx`
- Use scale utilities from `app/utils/scale.tsx` for responsive design

## 🎨 Customization

### Theme Colors

Edit `app/theme/colors.tsx` to customize the app's color scheme:
```typescript
export const colors = {
  primaryButtonColor: '#FF6900',
  commonWhiteColor: '#FFFFFF',
  // ... add your colors
};
```

### Fonts

Place custom fonts in `app/assets/fonts/` and update `app/theme/Fonts.tsx`

## 🔐 Authentication Flow

1. User opens app → Shows Welcome Screen
2. User signs in → Token saved in AsyncStorage via Auth Context
3. App navigates to Main Tabs
4. User logs out → Token cleared, returns to Auth Stack

## 📱 Navigation Structure

```
Root Stack
├── Auth Stack (Not authenticated)
│   ├── Welcome Screen
│   └── Sign In Screen
└── App Stack (Authenticated)
    └── Tab Navigator
        ├── Home
        └── Profile
```

## 🐛 Troubleshooting

### Metro Bundler Issues
```bash
npm start -- --reset-cache
```

### iOS Build Issues
```bash
cd ios && pod deintegrate && pod install && cd ..
```

### Android Build Issues
```bash
cd android && ./gradlew clean && cd ..
```

## 📄 License

This project is private and proprietary.

## 🤝 Contributing

Please follow the existing folder structure and coding patterns when contributing.
