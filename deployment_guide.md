# Berachain Yield Farming App - Deployment Guide

## 1. Prerequisites

- Node.js (v16 or higher)
- Expo CLI (`npm install -g expo-cli`)
- Expo account (for publishing)
- Apple Developer account (for iOS deployment)
- Google Play Developer account (for Android deployment)

## 2. Environment Setup

### Development Environment
```bash
# Install dependencies
npm install

# Start development server
npm start
```

### Production Environment
```bash
# Install EAS CLI
npm install -g eas-cli

# Login to Expo
eas login

# Configure EAS build
eas build:configure
```

## 3. Building for Production

### iOS Build
```bash
# Create iOS build
eas build --platform ios
```

### Android Build
```bash
# Create Android build
eas build --platform android
```

### Web Build
```bash
# Create web build
expo build:web
```

## 4. App Store Submission

### Apple App Store
1. Create an app record in App Store Connect
2. Configure app metadata, screenshots, and descriptions
3. Upload the iOS build using Application Loader or EAS Submit
4. Complete the App Review Information section
5. Submit for review

### Google Play Store
1. Create a new application in the Google Play Console
2. Configure store listing, screenshots, and descriptions
3. Upload the Android build (.aab file)
4. Complete the content rating questionnaire
5. Set up pricing and distribution
6. Submit for review

## 5. Post-Deployment

### Monitoring
- Set up crash reporting
- Configure analytics to track user engagement
- Monitor API usage and performance

### Updates
- Use Expo's OTA (Over-The-Air) updates for minor changes
- Plan regular updates to add features and fix bugs
- Maintain version control for all releases

## 6. Troubleshooting

### Common Issues
- API rate limiting: Implement proper caching and request throttling
- App performance: Optimize rendering and data fetching
- Device compatibility: Test on various device models and OS versions

### Support Channels
- Create a support email for user feedback
- Set up a bug reporting system
- Consider implementing in-app feedback mechanisms

## 7. Future Enhancements

- Real-time price alerts
- Portfolio tracking functionality
- Push notifications for yield changes
- Advanced analytics and reporting
- Multi-chain support beyond Berachain
