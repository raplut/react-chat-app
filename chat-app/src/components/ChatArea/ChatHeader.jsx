import styles from "./ChatHeader.module.css";

export default function ChatHeader({name}) {
  return (
    <div className={styles.ChatHeader}>
      <img className={styles.ProfilePic} src="src/assets/profile-icon.png" alt="profile"></img>
      <p className={styles.ProfileName}>{name}</p>
    </div>
  );
}