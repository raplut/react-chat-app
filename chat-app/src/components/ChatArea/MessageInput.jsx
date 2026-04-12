import styles from "./MessageInput.module.css";

export default function MessageInput() {
  return (
    <div className={styles.MessageInput}>
      <input type="text" className={styles["user-input"]} placeholder="Type your message..."></input>
      <button className={styles["send-btn"]} onclick="sendMessage()"> 
        <img src="src/assets/send-icon.png" alt="send"></img>
      </button>
    </div>
  );
}