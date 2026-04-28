import { useState } from 'react'
import { auth, db } from '../../firebase'
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile} from 'firebase/auth'
import { doc, setDoc } from 'firebase/firestore'
import './Auth.css'

function Auth() {
  const [isSignIn, setIsSignIn] = useState(true)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  const handleSignIn = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password)
    } catch (err) {
      setError(err.message)
    }
  }

    const handleSignUp = async () => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password)
      const user = userCredential.user

      await updateProfile(user, { displayName: name })
      await user.reload()

      await setDoc(doc(db, "users", user.uid), {
        name: name,
        email: email,
        uid: user.uid,
        createdAt: Date.now()
      })

    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <p className="auth-title">{isSignIn ? "Welcome back" : "Create account"}</p>
        <p className="auth-sub">{isSignIn ? "Sign in to continue" : "Sign up to get started"}</p>

        {!isSignIn && (
          <>
            <label className="auth-label">Display Name</label>
            <input className="auth-input" type="text" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
          </>
        )}

        <label className="auth-label">Email</label>
        <input className="auth-input" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
        <label className="auth-label">Password</label>
        <input className="auth-input" type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} />

        {error && <p style={{ color: "#ff6b6b", fontSize: "13px", marginBottom: "8px" }}>{error}</p>}

        <button className="auth-btn" onClick={isSignIn ? handleSignIn : handleSignUp}>
          {isSignIn ? "Sign in" : "Sign up"}
        </button>

        <p className="auth-toggle">
          {isSignIn ? "Don't have an account? " : "Already have an account? "}
          <span onClick={() => { setIsSignIn(!isSignIn); setError("") }}>
            {isSignIn ? "Sign up" : "Sign in"}
          </span>
        </p>
      </div>
    </div>
  )
}

export default Auth;  