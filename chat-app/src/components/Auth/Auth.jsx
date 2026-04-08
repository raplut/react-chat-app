import './Auth.css'

function Auth() {
  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <p className="auth-title">Welcome back</p>
        <p className="auth-sub">Sign in to continue</p>
        <label className="auth-label">Email</label>
        <input className="auth-input" type="email" placeholder="you@example.com" />
        <label className="auth-label">Password</label>
        <input className="auth-input" type="password" placeholder="••••••••" />
        <button className="auth-btn">Sign in</button>
        <p className="auth-toggle">
          Don't have an account? <span>Sign up</span>
        </p>
      </div>
    </div>
  )
}

export default Auth;