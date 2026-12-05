import { Link } from "react-router-dom";
import useAuth from "../features/auth/hooks/useAuth";
import LogoutButton from "../features/auth/components/LogoutButton";

const DashboardPage = () => {
  const { user } = useAuth();

  return (
    <div className="app-page">
      <header className="topbar">
        <h1 className="brand">
          Message<span>Hub</span>
        </h1>

        <nav>
          <Link to="/conversations" className="nav-link">
            Conversations
          </Link>
          <Link to="/profile" className="nav-link">
            Profile
          </Link>
        </nav>

        <div className="topbar-user">
          <span>{user?.name}</span>
          <LogoutButton />
        </div>
      </header>

      <main className="content-wrap">
        <section className="welcome-card">
          <p className="eyebrow">YOUR PRIVATE MESSAGING SPACE</p>

          <h1>Welcome back, {user?.name}!</h1>

          <p>
            Send and receive private messages with the other demo user.
          </p>

          <Link
            to="/conversations"
            className="button button-primary"
          >
            <span>Open Conversations</span>
            <span> →</span>
          </Link>
        </section>
      </main>
    </div>
  );
};

export default DashboardPage;