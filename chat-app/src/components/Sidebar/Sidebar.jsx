import {useState, useEffect} from "react";
import {collection, onSnapshot, addDoc} from "firebase/firestore";
import {db} from "../../firebase";

import styles from "./Sidebar.module.css";
import ProfileArea from "./ProfileArea"
import ContactsList from "./ContactsList"

export default function Sidebar({user, setChatId}) {
  const [chats, setChats] = useState([]);

  console.log("Sidebar props:", { user, setChatId });

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, "chats"),
      (snapshot) => {
        const chatList = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setChats(chatList);
      }
    );

    return () => unsubscribe();
  }, []);

const createChat = async () => {
  const name = prompt("Enter chat name");
  if (!name || !name.trim()) return;

  try {
    const docRef = await addDoc(collection(db, "chats"), {
      name: name.trim(),
      createdBy: user.uid,
      createdAt: Date.now()
    });

    console.log("Chat created:", docRef.id);

    setChatId(docRef.id);

  } catch (err) {
    console.error("Error creating chat:", err);
  }
};

  return (
    <div className={styles.Sidebar}>
      <ProfileArea user={user}/>
      <button onClick={createChat} className={styles.NewChatBtn}>Create New Chat</button>
      <ContactsList chats={chats} setChatId={setChatId}/>
    </div>
  );
}