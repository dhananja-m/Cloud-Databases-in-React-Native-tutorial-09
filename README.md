# CampusLostAndFound

A React Native (Expo) mobile application built for **Practical Tutorial 09: Cloud Databases in React Native** (Department of Statistics & Computer Science, University of Kelaniya)[cite: 1]. The app connects to **Firebase Cloud Firestore** using the Firebase Modular Web SDK to provide real-time lost and found item notices across devices[cite: 1].

## Features

* **Real-Time Cloud Sync (`onSnapshot`)**: Automatically synchronizes lost and found items with Firestore so additions, edits, status changes, and deletions appear immediately without manual refresh[cite: 1, 10, 12].
* **Live Summary Dashboard**: Displays real-time counts of **Lost Items** and **Found Items** in a fixed top header[cite: 13, 18].
* **Status Filtering**: Filter notices by **All**, **Lost**, or **Found**[cite: 13].
* **Full CRUD Operations**:
  * **Create**: Add new lost or found notices with item title, location, contact number, and status (`addDoc` with `serverTimestamp`)[cite: 9, 11].
  * **Read**: Stream ordered notices (`orderBy("createdAt", "desc")`) from the `lost_items` collection[cite: 11].
  * **Update**: Edit existing notices in a modal (`Edit Notice`) or quickly toggle status between **Lost** and **Found** (`updateDoc`)[cite: 12, 13, 18].
  * **Delete**: Remove notices with a confirmation alert (`deleteDoc`)[cite: 12, 13, 18].

## Project Structure

```text
CampusLostAndFound/
├── app/ (or src/app/)
│   ├── _layout.tsx
│   └── index.tsx
├── config/
│   └── firebaseConfig.ts
├── services/
│   └── itemService.ts
├── Output_Screens/
├── package.json
└── app.json
```

## Setup & Running Locally

1. **Install dependencies**:
   ```bash
   npx expo install firebase @expo/vector-icons
   ```
2. **Configure Firebase**:
   * Create a Firebase project and enable **Cloud Firestore** (test mode for lab development)[cite: 3, 5, 6].
   * Register a **Web** app in Firebase Console and add your `firebaseConfig` values to `config/firebaseConfig.ts`[cite: 6, 7, 8, 9].
3. **Start the Expo server**:
   ```bash
   npx expo start
   ```
   Open the app in **Expo Go** on an emulator or physical device[cite: 1].

## Output Screenshots

Application and Firestore database screenshots are saved in the `Output_Screens/` directory[cite: 18, 21].