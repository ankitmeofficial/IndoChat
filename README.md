# Indochat - Secure Messaging App

Indochat is a secure, real-time messaging mobile application built with React Native (Expo) and a Node.js/Socket.io backend. It features end-to-end encryption (E2EE) using RSA and AES to ensure that your messages are kept completely private.

## Architecture Highlights
- **React Native (Expo)**: Cross-platform mobile development (using `expo-router`).
- **Node.js & MongoDB**: Robust backend with Express.js and Mongoose.
- **Socket.io**: Real-time communication for messaging and online status.
- **End-to-End Encryption**: 
  - Each user generates an RSA public/private key pair upon registration.
  - Public keys are stored on the server; Private keys are kept securely on the local device using `expo-secure-store`.
  - When sending a message, a random AES key is generated, encrypts the payload, and then the AES key itself is encrypted with the receiver's RSA public key. Only the receiver can decrypt it using their private key.

## Folder Structure
- `indochat-app/` - The Expo frontend
- `indochat-backend/` - The Express backend

## Setup Instructions

### 1. Backend Setup
1. Navigate to the backend folder:
   ```bash
   cd indochat-backend
   ```
2. Start your local MongoDB server (or provide a `MONGO_URI` in an `.env` file).
3. Run the development server:
   ```bash
   node server.js
   ```
   *(Server runs on port 5000 by default)*

### 2. Frontend Setup
1. Navigate to the frontend folder:
   ```bash
   cd indochat-app
   ```
2. Ensure you have the backend running. The app connects to `localhost:5000` (iOS simulator) or `10.0.2.2:5000` (Android emulator). You can adjust this in `services/api.ts` or the chat screen if needed.
3. Start the Expo development server:
   ```bash
   npx expo start
   ```

## Key Features
- **User Authentication**: Secure JWT and bcrypt-based login/signup.
- **Real-time Chat**: Powered by WebSockets for instant message delivery.
- **End-to-End Encryption**: `react-native-rsa-native` + `crypto-js` handle encryption so that even the server cannot read your messages.
- **Modern UI**: Smooth React Native components styled similarly to modern messaging apps with a dark mode base.

## Notes on Dependencies
- **react-native-rsa-native**: Native module required for RSA keys. You will need a custom dev client (`npx expo run:android` or `npx expo run:ios`) or use EAS Build, as this module includes native code and may not work perfectly in standard Expo Go without prebuilding.
- **crypto-js**: Pure JS library used for the symmetric AES encryption payload.
