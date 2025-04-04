# Berachain Yield Farming App - README

## Overview

The Berachain Yield Farming App is a mobile application that helps users discover and analyze yield farming opportunities on the Berachain blockchain. The app features a clean, intuitive interface with Berachain-inspired styling, comprehensive protocol information, and an integrated chatbot for answering user questions.

## Features

- **Home Screen**: Overview of Berachain market data and top yield farming opportunities
- **Yield List**: Comprehensive list of protocols with filtering and sorting capabilities
- **Protocol Details**: In-depth information about each protocol, including APY, TVL, risk assessment, and strategies
- **Educational Content**: Articles about Berachain basics and yield farming strategies
- **Chatbot**: AI assistant to answer questions about Berachain and yield farming

## Technology Stack

- **Frontend**: React Native with Expo
- **UI Components**: React Native Paper
- **Navigation**: React Navigation
- **Charts**: React Native Chart Kit
- **Data Fetching**: Axios
- **API Integration**: DefiLlama API for protocol data

## Project Structure

```
berachain_yield_app/
├── app/
│   ├── assets/           # Images and static assets
│   ├── components/       # Reusable UI components
│   ├── context/          # React context providers
│   ├── hooks/            # Custom React hooks
│   ├── navigation/       # Navigation configuration
│   ├── screens/          # Screen components
│   ├── services/         # API and data services
│   ├── utils/            # Utility functions
│   └── theme.js          # App styling and theming
├── research/             # Research documentation
├── App.js                # Main application entry point
├── package.json          # Dependencies and scripts
├── testing_plan.md       # Testing documentation
└── deployment_guide.md   # Deployment instructions
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)

### Installation

1. Clone the repository
2. Install dependencies:
   ```
   npm install
   ```
3. Start the development server:
   ```
   npm start
   ```
4. Use the Expo Go app on your mobile device to scan the QR code, or run in a simulator

## Data Integration

The app integrates with the DefiLlama API to fetch real-time data about Berachain protocols, including:

- Total Value Locked (TVL)
- Protocol categories
- Historical performance
- Risk assessments

## Chatbot Feature

The integrated chatbot can answer questions about:

- Berachain basics and architecture
- Proof-of-Liquidity consensus mechanism
- BERA, BGT, and HONEY token system
- Yield farming strategies and opportunities
- Risk assessment and management
- Specific protocols and their features

## Deployment

See `deployment_guide.md` for detailed instructions on building and deploying the app to app stores.

## Testing

See `testing_plan.md` for the comprehensive testing strategy for the application.

## Future Enhancements

- Portfolio tracking functionality
- Real-time price alerts
- Push notifications for yield changes
- Advanced analytics and reporting
- Multi-chain support beyond Berachain

## License

This project is licensed under the MIT License - see the LICENSE file for details.
