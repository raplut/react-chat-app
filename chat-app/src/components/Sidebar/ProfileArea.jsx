import styles from "./ProfileArea.module.css";

export default function ProfileArea({user}) {
  return (
    <div className={styles.ProfileArea}>
      <img className={styles.ProfilePic} src="src/assets/profile-icon.png" alt="profile"></img>
      <p className={styles.ProfileName}>{user?.uid}</p>
    </div>
  );
}