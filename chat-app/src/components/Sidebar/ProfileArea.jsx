import { useState } from "react";
import styles from "./ProfileArea.module.css";
import { auth } from "../../firebase";
import { signOut } from "firebase/auth";

export default function ProfileArea({user}) {
export default function ProfileArea({ user }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleSignOut = async () => {
    await signOut(auth);
  };

  return (
    <div className={styles.ProfileArea}>
      <img className={styles.ProfilePic} src="src/assets/profile-icon.png" alt="profile"></img>
      <p className={styles.ProfileName}>{user?.uid}</p>
    </div>
    <>
      <div className={styles.ProfileArea} onClick={() => setIsOpen(true)} style={{ cursor: "pointer" }}>
        <img className={styles.ProfilePic} src="src/assets/profile-icon.png" alt="profile"></img>
        <p className={styles.ProfileName}>{user?.email}</p>
      </div>

      {isOpen && (
        <div onClick={() => setIsOpen(false)} style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0,0,0,0.5)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 100
        }}>
          <div onClick={(e) => e.stopPropagation()} style={{
            background: "#1e1e1e",
            border: "0.5px solid rgba(255,255,255,0.15)",
            borderRadius: "14px",
            padding: "2rem",
            width: "300px",
            display: "flex",
            flexDirection: "column",
            gap: "16px"
          }}>
            <p style={{ color: "white", fontSize: "16px", fontWeight: 500 }}>{user?.email}</p>
            <button onClick={handleSignOut} style={{
              background: "#ff4444",
              border: "none",
              borderRadius: "8px",
              color: "white",
              padding: "10px",
              cursor: "pointer",
              fontSize: "14px",
              fontWeight: 500
            }}>
              Sign out
            </button>
          </div>
        </div>
      )}
    </>
  );
}