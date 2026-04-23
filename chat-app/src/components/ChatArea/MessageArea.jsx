import styles from "./MessageArea.module.css";

export default function MessageArea({messages}) {
  return (
    <div className={styles.MessageArea}>
      {messages.map((msg) => (
        <div key={msg.id} className={styles.MessageBubble}>{msg.text}</div>
      ))}
    </div>
  );
}