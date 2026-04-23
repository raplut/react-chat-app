import { useEffect, useState } from "react";

import './App.css'
import Sidebar from "./components/Sidebar/Sidebar";
import ChatArea from "./components/ChatArea/ChatArea";
import Auth from "./components/Auth/Auth";

import { auth } from "./firebase";
import { onAuthStateChanged } from "firebase/auth";

function App() {
  const [user, setUser] = useState({
    uid: "dev-user",
    email: "dev@test.com"
  });

  //useEffect(() => {
  //  const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
  //    setUser(currentUser);
  //});

  //  return () => unsubscribe();
  //}, []);

  //if (!user) {
   // return <Auth />;
  //}

  return (
    <div style={{ display: "flex", height: "100vh"}}>
      <Sidebar />
      <ChatArea user={user} chatId="ObVP398WqXi47RxpO3r" />
    </div>
  );
}

export default App
