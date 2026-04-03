import styles from "./ChatArea.module.css";
import ChatHeader from "./ChatHeader";
import MessageArea from "./MessageArea";
import MessageInput from "./MessageInput";

export default function ChatArea() {
  return (
    <div className={styles.ChatArea}>
      <ChatHeader/>
      <MessageArea/>
      <MessageInput/>
    </div>
  );
}