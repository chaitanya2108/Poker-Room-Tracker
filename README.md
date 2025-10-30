# Poker Room Tracker

A comprehensive React Native mobile application for poker room management, built with Expo. This app provides players with a complete suite of tools to manage their poker room experience, from session tracking to balance management, food ordering, and real-time communication.

## Features

### 🎮 Game Management
- **Live Cash Tables**: Browse and join available cash game tables with real-time player counts
- **Tournament Management**: View and register for upcoming tournaments
- **Table Information**: See game types, stakes, and seat availability

### 💰 Balance & Transactions
- **Dual Balance Display**: Track both real balance and credit balance separately
- **Transaction History**: View detailed history of all deposits, withdrawals, buy-ins, and cash-outs
- **Credit System**: Manage credit limits and track credit usage
- **Real-time Updates**: Balance and transaction data refreshes automatically

### 🎁 Offers & Promotions
- **Offer Carousel**: Browse special promotions and bonuses with an interactive carousel
- **Banner Offers**: View highlighted promotional offers
- **Targeted Promotions**: See offers specific to your player profile

### 🍕 Food & Beverage
- **Menu Browsing**: Browse food and beverage items by category
- **Search Functionality**: Quickly find menu items
- **Shopping Cart**: Add items to cart with quantity controls
- **Order Placement**: Place orders directly from the app

### ⏱️ Session Tracking
- **Playtime Tracker**: Monitor active game sessions with live timer
- **Session Phases**: Track minimum play time, call time, and cash-out windows
- **Phase Indicators**: Visual feedback for current session status
- **Quick Actions**: Start call time and cash out directly from the tracker

### 📱 Communication
- **Chat System**: Real-time chat with support staff
- **Feedback Submission**: Send feedback to management
- **Message History**: View past conversations
- **Unread Indicators**: Never miss important messages

### 🔔 Notifications
- **Notification History**: View all notifications from the last 24 hours
- **Categorized Notifications**: Different types (login, seat waiting, tournaments, payments)
- **Unread Status**: Track which notifications you haven't seen yet
- **Time-based Display**: See when notifications were received

### ⭐ VIP Points System
- **Points Display**: View your total VIP points
- **Points Breakdown**: See how points are calculated (big blind, rs played, visit frequency)
- **Redemption Options**: Redeem points for tournament tickets, buy-in discounts, and premium products
- **Formula Display**: Understand how VIP points are calculated

### 👤 Profile Management
- **User Profile**: View and manage your account information
- **KYC Status**: Check your verification status
- **Account Details**: Access email, phone, and other account information

## Tech Stack

- **Framework**: React Native with Expo (SDK 54)
- **Navigation**: Expo Router (file-based routing)
- **UI Components**: React Native Core Components + Custom Components
- **Icons**: Expo Vector Icons (Ionicons)
- **Video**: Expo Video (replacing deprecated expo-av)
- **State Management**: React Hooks (useState, useEffect, useRef)
- **Styling**: React Native StyleSheet

## Project Structure

```
poker-room-tracker/
├── app/
│   ├── _layout.tsx          # Root layout with navigation configuration
│   ├── index.tsx             # Entry point - handles loading screen and auth
│   └── dashboard.tsx         # Main dashboard with tab navigation
├── components/
│   ├── LoadingScreen.tsx     # Welcome video screen
│   ├── AuthScreen.tsx        # Login/Signup screen
│   ├── PlaytimeTracker.tsx   # Session tracking component
│   ├── PlayerTransactionHistory.tsx  # Transaction list
│   ├── OfferCarousel.tsx     # Promotional offers carousel
│   ├── FoodBeverageTab.tsx   # Food ordering interface
│   ├── PlayerChatSystem.tsx  # Chat/feedback system
│   ├── NotificationHistoryTab.tsx  # Notifications display
│   └── VipPointsDisplay.tsx  # VIP points component
├── assets/
│   ├── images/               # App icons and images
│   └── videos/               # Welcome video
└── package.json
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Expo CLI (installed globally or via npx)
- Expo Go app on your mobile device (for testing)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd poker-room-tracker
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npx expo start
   ```

4. **Run on your device**
   - **iOS**: Scan the QR code with Camera app (or Expo Go app)
   - **Android**: Scan the QR code with Expo Go app
   - **Web**: Press `w` in the terminal
   - **iOS Simulator**: Press `i` (requires Xcode)
   - **Android Emulator**: Press `a` (requires Android Studio)

### Development Commands

```bash
# Start development server
npm start

# Start for iOS
npm run ios

# Start for Android
npm run android

# Start for web
npm run web

# Run linter
npm run lint
```

## App Flow

1. **Loading Screen**: Displays welcome video on app launch
2. **Authentication**: Sign in or create new account
3. **Dashboard**: Main interface with 8 tabs:
   - **Game**: View tables and tournaments
   - **Offers**: Browse promotions
   - **Food**: Order food and beverages
   - **Session**: Track active sessions
   - **Balance**: View balances and transactions
   - **Profile**: Manage account and view VIP points
   - **Feedback**: Chat with support
   - **Notifications**: View notification history

## Key Components

### LoadingScreen
- Plays welcome video on app launch
- Includes skip functionality
- Fallback UI if video fails to load

### AuthScreen
- Dual-mode: Sign In and Sign Up
- Form validation
- Password visibility toggle
- Remember password option

### Dashboard
- Tab-based navigation
- Real-time data updates
- Floating action buttons for quick access (chat, session tracker)

### PlaytimeTracker
- Floating action button for active sessions
- Modal interface with session details
- Live timer and phase tracking
- Call time and cash-out actions

## Customization

### Styling
All styles use React Native's StyleSheet. The app follows a dark theme with:
- Primary background: `#0F172A`
- Card background: `#1E293B`
- Accent colors for different features

### Mock Data
The app currently uses mock data. To connect to a backend:
1. Replace mock data in components with API calls
2. Update endpoints in component files
3. Add authentication token handling

## Future Enhancements

- [ ] Backend API integration
- [ ] Real-time table updates via WebSocket
- [ ] Push notifications
- [ ] In-app payments
- [ ] Social features (friends, leaderboards)
- [ ] Advanced filtering and search
- [ ] Multi-language support
- [ ] Offline mode

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is private and proprietary.

## Support

For issues or questions, please contact the development team.

---

Built with ❤️ using React Native and Expo
