import { Link, Outlet, useLocation } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { Fingerprint, ShieldCheck, LockKeyhole } from "lucide-react";
import { MotionConfig } from "framer-motion";

const RootLayout = () => {
  const { pathname } = useLocation();
  const dashboard = pathname === "/";
  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell">
        <header className="site-header">
          <Link to="/" className="brand" aria-label="Auth home"><span className="brand-mark"><Fingerprint size={22} /></span>auth<span className="brand-slash">/</span><span className="brand-caption">Your personal space</span></Link>
          {!dashboard && <Link className="header-link" to={pathname === "/signup" ? "/login" : "/signup"}>{pathname === "/signup" ? "Log in" : "Create an account"}</Link>}
          {dashboard && <span className="header-caption">Account console</span>}
        </header>
        {dashboard ? <main className="dashboard-main"><Outlet /></main> : (
          <main className="auth-layout">
            <section className="intro-panel">
              <div className="eyebrow"><span className="tiny-line" /> SIMPLE. SEAMLESS. YOURS.</div>
              <h1>Your next chapter.<br /><span>Starts here.</span></h1>
              <p>One account. A space of your own.<br />Sign in and pick up where you left off.</p>
              <div className="identity-art" aria-hidden="true"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" /><div className="identity-core"><Fingerprint size={58} strokeWidth={1} /></div><span className="art-label"><LockKeyhole size={13} /> YOUR IDENTITY, CONNECTED</span></div>
              <div className="intro-note"><ShieldCheck size={17} /><span>A simple way to access your account.</span></div>
            </section>
            <section className="form-panel" aria-label="Account access"><Outlet /></section>
          </main>
        )}
        <footer className="site-footer"><span>Auth / Account platform</span><span>Built for a seamless start.</span></footer>
        <Toaster toastOptions={{ style: { background: "#111", color: "#ededed", border: "1px solid #333" } }} />
      </div>
    </MotionConfig>
  );
};
export default RootLayout;
