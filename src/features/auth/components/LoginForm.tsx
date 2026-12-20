import { useState, type FormEvent } from "react";
import { LoginUser } from "../../../api/auth.api";
import { saveAuthSession } from "../../../api/auth.storage";

interface LoginFormProps {
  onShowRegister: () => void;
  onLoginSuccess: () => void;
}

const LoginForm = ({ onShowRegister, onLoginSuccess }: LoginFormProps) => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const response = await LoginUser(formData);
      if (!response.access || !response.refresh) {
        throw new Error("The login response did not include both tokens.");
      }
      saveAuthSession(response);
      setFormData({ email: "", password: "" });
      onLoginSuccess();
    } catch (submitError: unknown) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Unable to sign in. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="auth-card" aria-labelledby="login-title">
      <p className="auth-eyebrow">Welcome back</p>
      <h1 id="login-title">Sign in to your account</h1>
      <p className="auth-description">Enter your details to continue.</p>

      <form className="auth-form" onSubmit={handleSubmit}>
        <label htmlFor="login-email">Email</label>
        <input
          autoComplete="email"
          id="login-email"
          name="email"
          onChange={(event) =>
            setFormData({ ...formData, email: event.target.value })
          }
          required
          type="email"
          value={formData.email}
        />

        <label htmlFor="login-password">Password</label>
        <input
          autoComplete="current-password"
          id="login-password"
          name="password"
          onChange={(event) =>
            setFormData({ ...formData, password: event.target.value })
          }
          required
          type="password"
          value={formData.password}
        />

        {error && (
          <p className="auth-message auth-message--error" role="alert">
            {error}
          </p>
        )}

        <button className="auth-submit" disabled={isSubmitting} type="submit">
          {isSubmitting ? "Signing in..." : "Sign in"}
        </button>
      </form>

      <p className="auth-switch">
        Don&apos;t have an account?{" "}
        <button className="auth-link" onClick={onShowRegister} type="button">
          Create one
        </button>
      </p>
      <h1>this is in login page</h1>
    </section>
  );
};

export default LoginForm;