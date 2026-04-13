import {useState} from "react"
import styles from "./ChatArea.module.css";
import ChatHeader from "./ChatHeader";
import MessageArea from "./MessageArea";
import MessageInput from "./MessageInput";

export default function ChatArea() {
  const [messages, setMessages] = useState([])

  const sendMessage = (text) => {
    if (!text.trim()) return;
    setMessages((prev) => [...prev, text])
  }

  return (
    <div className={styles.ChatArea}>
      <ChatHeader/>
      <MessageArea messages={messages}/>
      <MessageInput onSend={sendMessage}/>
    </div>
  );
}