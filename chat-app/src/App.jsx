import { useEffect, useState } from "react";

import './App.css'
import Sidebar from "./components/Sidebar/Sidebar";
import ChatArea from "./components/ChatArea/ChatArea";
import Auth from "./components/Auth/Auth";

import { auth } from "./firebase";
import { onAuthStateChanged } from "firebase/auth";

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [chatId, setChatId] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
    if (currentUser) {
      await currentUser.reload();
        setUser(auth.currentUser);
      } else {
        setUser(null);
      }
      setLoading(false);
    });

   return () => unsubscribe();
  }, []);

  if (loading) {
    return null;
  }

  if (!user) {
    return <Auth />;
  }

  onAuthStateChanged(auth, async (currentUser) => {
  if (currentUser) {
    await currentUser.reload();
    setUser(auth.currentUser);
  } else {
    setUser(null);
  }
});

  return (
    <div style={{ display: "flex", height: "100vh"}}>
      <Sidebar user={user} setChatId={setChatId}/>
      <ChatArea user={user} chatId={chatId} />
    </div>
  );
}

export default App
