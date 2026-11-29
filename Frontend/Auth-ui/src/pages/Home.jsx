import { useState } from "react";
import { Link } from "react-router-dom";
import { LogOut, Mail, ShieldCheck, Fingerprint, KeyRound, User, Clock } from "lucide-react";
import { useAuthStore } from "../store/authStore";
import toast from "react-hot-toast";

const Home = () => {
  const { user, logout, isLoading } = useAuthStore();
  const [tab, setTab] = useState("Overview");
  const lastLogin = user?.lastlogin ? new Date(user.lastlogin) : null;
  const loginDate = lastLogin && !Number.isNaN(lastLogin.getTime()) ? lastLogin.toLocaleString() : "Not available yet";
  const handleLogout = async () => { try { await logout(); } catch { toast.error("Couldn't sign out. Please try again."); } };
  return (
    <div className="dashboard">
      <nav className="dashboard-tabs" aria-label="Account sections">{["Overview", "Profile", "Security"].map(item => <button key={item} aria-current={tab === item ? "page" : undefined} onClick={() => setTab(item)}>{item}</button>)}</nav>
      <div className="dashboard-heading"><div><div className="eyebrow">YOUR WORKSPACE</div><h1>{tab === "Overview" ? `Welcome back${user?.name ? `, ${user.name.split(" ")[0]}` : ""}.` : tab === "Profile" ? "Your profile." : "Account security."}</h1><p>{tab === "Overview" ? "Everything you need to know about your account, in one place." : tab === "Profile" ? "The details that make this space yours." : "Keep your account verified and your access up to date."}</p></div><button className="secondary-button" onClick={handleLogout} disabled={isLoading}><LogOut size={16} />{isLoading ? "Signing out..." : "Sign out"}</button></div>
      {tab === "Overview" && <div className="stats-grid"><article className="stat-card"><Mail size={19} /><span>Email address</span><strong>{user?.email || "Not available"}</strong><small>Your account email</small></article><article className="stat-card"><ShieldCheck size={19} /><span>Verification</span><strong className={user?.isVerified ? "verified-text" : ""}>{user?.isVerified ? "Verified" : "Pending verification"}</strong><small>{user?.isVerified ? "Your email is confirmed" : "Confirm your email to finish setup"}</small></article><article className="stat-card"><Clock size={19} /><span>Last sign in</span><strong>{loginDate}</strong><small>Your most recent account access</small></article></div>}
      {tab !== "Security" && <section className="detail-card"><div className="section-heading"><User size={19} /><div><h2>Profile details</h2><p>Your personal account information.</p></div><span className="subtle-badge">Personal account</span></div><dl className="profile-list"><div><dt>Full name</dt><dd>{user?.name || "Not available"}</dd></div><div><dt>Email address</dt><dd>{user?.email || "Not available"}</dd></div><div><dt>Account ID</dt><dd className="mono">{user?._id || "Not available"}</dd></div></dl></section>}
      {tab !== "Profile" && <section className="security-grid"><article className="detail-card security-card"><KeyRound size={22} /><h2>Password & access</h2><p>To reset your password, sign out and select Forgot password on the login screen.</p></article><article className="detail-card security-card"><Fingerprint size={22} /><h2>Your account, connected</h2><p>{user?.isVerified ? "Your email is verified. You're ready to make this space your own." : "Verify your email address to complete your account setup."}</p>{!user?.isVerified && <Link className="text-link" to="/verify-email">Verify email</Link>}</article></section>}
    </div>
  );
};
export default Home;
