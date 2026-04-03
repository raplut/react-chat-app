import styles from "./Sidebar.module.css";
import ProfileArea from "./ProfileArea"
import ContactsList from "./ContactsList"

export default function Sidebar() {
  return (
    <div className={styles.Sidebar}>
      <ProfileArea/>
      <ContactsList/>
    </div>
  );
}