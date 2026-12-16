# React Chat App

A real-time one-to-one messaging web app built with **React** and **Firebase**. Users sign up, start a private chat with anyone by email, and see messages appear instantly without refreshing.

**🔗 Live demo: [chat-app-b53f5.web.app](https://chat-app-b53f5.web.app/)**

> You can sign up with any email address; it doesn't need to be real. Open the app in two browsers (or one normal and one private window) with two accounts to see messages sync in real time.

## Features

- **Email/password authentication** with sign-up, sign-in and sign-out (Firebase Authentication)
- **Private one-to-one chats:** start a conversation by entering another user's email
- **Real-time messaging:** messages sync instantly through Firestore listeners
- **Live contacts list** showing the other person's name for each conversation
- **Persistent sessions:** users stay signed in across page refreshes
- Dark-themed UI built with reusable components and CSS Modules

## Tech Stack

| Area      | Technology                      |
|-----------|---------------------------------|
| Frontend  | React 19 (functional components, Hooks), Vite |
| Styling   | CSS Modules                     |
| Auth      | Firebase Authentication         |
| Database  | Cloud Firestore                 |
| Hosting   | Firebase Hosting                |

## How It Works

### Data model (Firestore)

```
users/{uid}
  name, email, uid, createdAt

chats/{chatId}
  participants: [uid1, uid2]
  createdBy, createdAt
  messages/{messageId}        ← subcollection
    text, senderId, createdAt, timestamp
```

### Real-time updates

- The **sidebar** subscribes to every chat whose `participants` array contains the current user, so new conversations appear automatically.
- The **chat area** subscribes to the selected chat's `messages` subcollection, ordered by time. Each new message re-renders immediately for both participants.
- Listeners are unsubscribed in `useEffect` cleanup functions so nothing leaks when switching chats or signing out.

## Getting Started

### Prerequisites

- Node.js 18+
- A Firebase project with **Authentication (Email/Password)** and **Cloud Firestore** enabled

### Installation

```bash
git clone https://github.com/raplut/react-chat-app.git
cd react-chat-app/chat-app
npm install
```

### Configure Firebase

Replace the `firebaseConfig` object in `src/firebase.js` with your own project's config (Firebase Console → Project settings → Your apps).

### Run locally

```bash
npm run dev
```

Then open the URL Vite prints, usually `http://localhost:5173`.

### Deploy

```bash
npm run build
firebase deploy
```

## Project Structure

```
chat-app/src/
├── App.jsx                  # Auth state handling and main layout
├── firebase.js              # Firebase initialisation
└── components/
    ├── Auth/
    │   └── Auth.jsx         # Sign-in / sign-up form
    ├── Sidebar/
    │   ├── Sidebar.jsx      # Chat list subscription and new-chat modal
    │   ├── ContactsList.jsx # List of conversations
    │   └── ProfileArea.jsx  # Current user and sign-out
    └── ChatArea/
        ├── ChatArea.jsx     # Message subscription and sending
        ├── ChatHeader.jsx   # Other participant's name
        ├── MessageArea.jsx  # Message bubbles
        └── MessageInput.jsx # Text input and send button
```

## Contributors

Built as a two-person project by [@raplut](https://github.com/raplut) and [@jcq-hcr](https://github.com/jcq-hcr).

## Future Improvements

- Auto-scroll to the newest message, and message timestamps
- Prevent duplicate chats with the same person
- Unread-message indicators
- Group chats
