import styles from "./MessageArea.module.css";

export default function MessageArea({messages, user}) {
  return (
    <div className={styles.MessageArea}>
      {messages.map((msg) => {
        const isOwn = msg.senderId === user.uid;
        return (
          <div key={msg.id} className={isOwn ? styles.MessageBubble : styles.MessageBubbleOther}>
            {msg.text}
          </div>
        )
      })}
    </div>
  );
}