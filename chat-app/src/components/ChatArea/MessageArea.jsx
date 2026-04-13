import styles from "./MessageArea.module.css";

export default function MessageArea({messages}) {
  return (
    <div className={styles.MessageArea}>
      {messages.map((msg, index) => (
        <div key={index} className={styles.MessageBubble}>{msg}</div>
      ))}
    </div>
  );
}