import {useEffect, useState} from "react"
import styles from "./ChatArea.module.css";
import ChatHeader from "./ChatHeader";
import MessageArea from "./MessageArea";
import MessageInput from "./MessageInput";

import { db } from "../../firebase"; // adjust path if needed
import {
  collection,
  addDoc,
  serverTimestamp,
  query,
  orderBy,
  onSnapshot,
  doc,
  getDoc,
} from "firebase/firestore";

export default function ChatArea({user, chatId}) {
  const [messages, setMessages] = useState([])
  const [chat, setChat] = useState(null)
  const [otherUserName, setOtherUserName] = useState("")

  useEffect(() => {
    if (!chatId) return;
    const fetchChat = async () => {
      const docSnap = await getDoc(doc(db, "chats", chatId));
      if (docSnap.exists()) {
        const chatData = docSnap.data();
        setChat(chatData);

        const otherUid = chatData.participants.find(uid => uid !== user.uid);

        if (otherUid) {
          const userSnap = await getDoc(doc(db, "users", otherUid));
          if (userSnap.exists()) {
            setOtherUserName(userSnap.data().name);
          }
        }
      }
    };
    fetchChat();
  }, [chatId]);


  useEffect(() => {
    if (!chatId) return;
    const q = query(
      collection(db, `chats/${chatId}/messages`),
      orderBy("createdAt", "asc")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const msgs = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setMessages(msgs);
    },
    (error) => {
      console.error("Firestore snapshot error:", error);
    }
  );

  return () => unsubscribe();
}, [chatId]);

const sendMessage = async (text) => {
  console.log("TRYING TO SEND:", text);
  if (!text.trim()) return;

  try{
  const ref = await addDoc(collection(db, `chats/${chatId}/messages`), {
    text,
    senderId: user.uid,
    createdAt: Date.now(),
    timestamp: serverTimestamp(),
  });
    console.log("MESSAGE WRITTEN:", ref.id);
  } catch (err) {
    console.error("Failed to send message:", err);
  }
};

  return (
    <div className={styles.ChatArea}>
      <ChatHeader name={otherUserName}/>
      <MessageArea messages={messages} user={user}/>
      <MessageInput onSend={sendMessage}/>
    </div>
  );
}