import {useState, useEffect} from "react";
import { collection, onSnapshot, addDoc, where, query, getDocs } from "firebase/firestore";
import {db} from "../../firebase";

import styles from "./Sidebar.module.css";
import ProfileArea from "./ProfileArea"
import ContactsList from "./ContactsList"

export default function Sidebar({user, setChatId}) {
  const [chats, setChats] = useState([]);

  console.log("Sidebar props:", { user, setChatId });

  useEffect(() => {
  const unsubscribe = onSnapshot(
    query(
      collection(db, "chats"),
      where("participants", "array-contains", user.uid)
    ),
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

    const inviteEmail = prompt("Enter the email of the user to invite");
    if (!inviteEmail || !inviteEmail.trim()) return;

    try {
      const usersRef = collection(db, "users");
      const q = query(usersRef, where("email", "==", inviteEmail.trim()));
      const snapshot = await getDocs(q);

      if (snapshot.empty) {
        alert("No user found with that email");
        return;
      }

      const invitedUser = snapshot.docs[0].data();

      const docRef = await addDoc(collection(db, "chats"), {
        name: name.trim(),
        createdBy: user.uid,
        participants: [user.uid, invitedUser.uid],
        createdAt: Date.now()
      });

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