import {useState, useEffect} from "react";
import { collection, onSnapshot, addDoc, where, query, getDocs, getDoc, doc } from "firebase/firestore";
import {db} from "../../firebase";

import styles from "./Sidebar.module.css";
import ProfileArea from "./ProfileArea"
import ContactsList from "./ContactsList"

export default function Sidebar({user, setChatId}) {
  const [chats, setChats] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [inviteEmail, setInviteEmail] = useState("");
  const [modalError, setModalError] = useState("");

  console.log("Sidebar props:", { user, setChatId });

  useEffect(() => {
  const unsubscribe = onSnapshot(
    query(
      collection(db, "chats"),
      where("participants", "array-contains", user.uid)
    ),
    async (snapshot) => {
      const chatList = await Promise.all(snapshot.docs.map(async (document) => {
        const chatData = document.data();
        const otherUid = chatData.participants.find(uid => uid !== user.uid);
        let otherName = "Unknown";

        if (otherUid) {
          const userSnap = await getDoc(doc(db, "users", otherUid));
          if (userSnap.exists()) {
            otherName = userSnap.data().name;
          }
        }

        return {
          id: document.id,
          ...chatData,
          otherName
        };
      }));
      setChats(chatList);
    }
  );
  return () => unsubscribe();
  }, []);

  const openModal = () => {
    setInviteEmail("");
    setModalError("");
    setShowModal(true);
  };

  const createChat = async () => {
    if (!inviteEmail.trim()) {
      setModalError("Please enter an email");
      return;
    }

    try {
      const usersRef = collection(db, "users");
      const q = query(usersRef, where("email", "==", inviteEmail.trim()));
      const snapshot = await getDocs(q);

      if (snapshot.empty) {
        setModalError("No user found with that email");
        return;
      }

      const invitedUser = snapshot.docs[0].data();

      const docRef = await addDoc(collection(db, "chats"), {
        name: invitedUser.name,
        createdBy: user.uid,
        participants: [user.uid, invitedUser.uid],
        createdAt: Date.now()
      });

      setChatId(docRef.id);
      setShowModal(false);

    } catch (err) {
      console.error("Error creating chat:", err);
      setModalError("Something went wrong, try again");
    }
  };

  return (
  <div className={styles.Sidebar}>
    <ProfileArea user={user}/>
    <button onClick={openModal} className={styles.NewChatBtn}>Create New Chat</button>
    <ContactsList chats={chats} setChatId={setChatId} user={user}/>
    

    {showModal && (
      <div onClick={() => setShowModal(false)} style={{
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
          width: "400px",
          display: "flex",
          flexDirection: "column",
          gap: "16px"
        }}>
          <p style={{ color: "white", fontSize: "18px", fontWeight: 500 }}>New Chat</p>
          <p style={{ color: "#888", fontSize: "13px" }}>Enter the email of the person you want to chat with</p>

          <input
            type="email"
            placeholder="you@example.com"
            value={inviteEmail}
            onChange={(e) => setInviteEmail(e.target.value)}
            style={{
              background: "#2b2b2b",
              border: "0.5px solid rgba(255,255,255,0.15)",
              borderRadius: "8px",
              padding: "10px 12px",
              color: "white",
              fontSize: "15px"
            }}
          />

          {modalError && <p style={{ color: "#ff6b6b", fontSize: "13px" }}>{modalError}</p>}

          <div style={{ display: "flex", gap: "10px" }}>
            <button onClick={() => setShowModal(false)} style={{
              flex: 1, padding: "10px", borderRadius: "8px",
              background: "transparent", border: "0.5px solid rgba(255,255,255,0.15)",
              color: "white", cursor: "pointer", fontSize: "14px"
            }}>Cancel</button>
            <button onClick={createChat} style={{
              flex: 1, padding: "10px", borderRadius: "8px",
              background: "#5865f2", border: "none",
              color: "white", cursor: "pointer", fontSize: "14px", fontWeight: 500
            }}>Start Chat</button>
          </div>
        </div>
      </div>
    )}
  </div>
);
}