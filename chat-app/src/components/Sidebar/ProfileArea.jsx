import styles from "./ProfileArea.module.css";

export default function ProfileArea() {
  return (
    <div className={styles.ProfileArea}>
      <img className={styles.ProfilePic} src="src/assets/profile-icon.png" alt="profile"></img>
      <p className={styles.ProfileName}>User</p>
    </div>
  );
}