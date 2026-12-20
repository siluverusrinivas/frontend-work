import type { User } from "../../../types/auth.types";

interface DashboardPageProps {
  user: User | null;
  onLogout: () => void;
}

const DashboardPage = ({ user, onLogout }: DashboardPageProps) => (
  <main className="dashboard-page">
    <section className="dashboard-card" aria-labelledby="dashboard-title">
      <header className="dashboard-header">
        <div>
          <p className="auth-eyebrow">
            {user?.role ? `${user.role} account` : "Account"}
          </p>
          <h1 id="dashboard-title">Dashboard</h1>
        </div>
        <button className="auth-link" onClick={onLogout} type="button">
          Sign out
        </button>
      </header>
      <p className="dashboard-welcome">
        {user?.name ? `Welcome, ${user.name}.` : "You are signed in."}
      </p>
      {user?.email && (
        <p className="auth-description">You are signed in as {user.email}.</p>
      )}
      <h1>hi hello testing the  reset</h1>
    </section>
  </main>
);

export default DashboardPage;
