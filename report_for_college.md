# Project Report: Indochat Secure Messenger

## 1. Introduction
In an era where digital privacy is of paramount importance, secure communication platforms have become a necessity rather than a luxury. Indochat is a modern, real-time mobile messaging application designed with privacy as its foundational pillar. The primary objective of this project is to build a robust chat application that guarantees **End-to-End Encryption (E2EE)**, ensuring that user conversations remain completely confidential and inaccessible to any third parties, including the server itself.

This project demonstrates the practical implementation of complex cryptographic algorithms within a modern mobile tech stack, combining seamless user experience with military-grade security protocols.

## 2. Project Objectives
- **End-to-End Security:** To implement a zero-knowledge architecture where messages are encrypted on the sender's device and decrypted only on the intended receiver's device.
- **Real-Time Communication:** To facilitate instant message delivery with minimal latency using persistent WebSocket connections.
- **Cross-Platform Accessibility:** To develop a unified codebase capable of running smoothly on both Android and iOS devices.
- **Secure Authentication:** To establish a secure user onboarding and authentication flow using JSON Web Tokens (JWT) and robust password hashing.

## 3. Technology Stack
The application was developed using the MERN stack (adapted for mobile) alongside specialized cryptographic libraries:

### Frontend (Mobile Application)
- **Framework:** React Native & Expo (Expo Router for navigation)
- **State Management:** React Context API
- **Real-Time Client:** Socket.io-client
- **Secure Storage:** Expo SecureStore (for securely storing private cryptographic keys on the device hardware)

### Backend (Server & Database)
- **Runtime Environment:** Node.js
- **Web Framework:** Express.js
- **Database:** MongoDB with Mongoose ODM (Object Data Modeling)
- **Real-Time Server:** Socket.io
- **Authentication:** JSON Web Tokens (jsonwebtoken) and bcrypt for password hashing

### Cryptography & Security
- **Node-Forge:** A pure JavaScript implementation of TLS and various cryptographic tools. Used for generating RSA key pairs and performing robust AES-CBC payload encryption natively on the mobile device.
- **Polyfills:** `react-native-get-random-values` to provide hardware-level secure randomness (entropy) required for key generation within the React Native runtime.

## 4. System Architecture and Security Flow
The core innovation of Indochat lies in its hybrid encryption model, combining the speed of symmetric encryption with the security of asymmetric encryption.

### Registration and Key Generation
1. When a user registers, their device generates a unique **1024-bit RSA Key Pair** (Public and Private key).
2. The **Public Key** is sent to the backend database to be shared with other users.
3. The **Private Key** is securely locked inside the device's keychain using `expo-secure-store` and never leaves the user's phone.

### The End-to-End Encrypted Messaging Flow
When User A wants to send a message to User B:
1. **Symmetric Key Generation:** User A's device generates a random, one-time 256-bit AES key.
2. **Message Encryption:** The plaintext message is encrypted with this AES key.
3. **Key Exchange Encryption:** The AES key itself is then encrypted using User B's Public Key (fetched from the server).
4. **Transmission:** The encrypted message and the encrypted AES key are sent to the server. The server stores them but cannot read them, as it lacks User B's Private Key.
5. **Decryption:** Upon receiving the payload, User B uses their stored Private Key to decrypt the AES key, which is then used to decrypt the actual message text.

## 5. Key Features Implemented
- **Secure User Authentication:** Login and Sign-up flows protected by JWT.
- **Dynamic Networking:** IP-agnostic socket connections allowing physical devices to connect dynamically to local development servers.
- **Graceful Error Handling:** System gracefully handles un-decryptable messages (e.g., if a key is replaced or lost) without crashing the application.
- **Modern UI/UX:** A sleek, dark-mode focused chat interface with dynamic keyboard-avoiding views and smooth scrolling.

## 6. Conclusion
The Indochat project successfully bridges the gap between high-level application development and low-level cryptographic security. It proves that end-to-end encryption can be implemented efficiently in cross-platform frameworks like React Native without sacrificing performance or real-time capabilities. This project serves as a strong foundation for a production-ready secure messenger, with future scopes including push notifications, group chats, and multimedia encryption.











