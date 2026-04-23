import { useEffect, useState } from "react"
import styles from "./MessageInput.module.css"

export default function MessageInput({onSend}) {
  const [text, setText] = useState("")

  const sendMessage = () => {
    onSend(text);
    setText(""); 
  }

  return (
    <div className={styles.MessageInput}>
      <input type="text" className={styles["user-input"]} value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === "Enter" && sendMessage()} placeholder="Type your message..."></input>
      <button className={styles["send-btn"]} onClick={sendMessage}> 
        <img src="src/assets/send-icon.png" alt="send"></img>
      </button>
    </div>
  );
}