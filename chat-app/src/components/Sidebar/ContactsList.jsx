import styles from "./ContactsList.module.css";

export default function ContactsList({chats, setChatId}) {
  return (
    <div className={styles.ContactsList}>
      {chats.map((chat) => (
        <div key={chat.id} onClick={() => setChatId(chat.id)} className={styles.ChatItem}>
          {chat.otherName}
        </div>
      ))}
    </div>
  );
}