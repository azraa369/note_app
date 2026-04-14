import { useState } from "react";
import styles from "../styles/App.module.css";

function LoginRegister({ onAuthSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState("login");
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    try {
      const response = await fetch(`/api/auth/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Kimlik doğrulama başarısız.");
      }

      onAuthSuccess(data.user);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className={styles.authSection}>
      <h2>{mode === "login" ? "Giriş Yap" : "Kayıt Ol"}</h2>
      <form className={styles.authForm} onSubmit={handleSubmit}>
        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </label>

        <label>
          Şifre
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>

        {error && <p className={styles.errorText}>{error}</p>}

        <button type="submit" className={styles.primaryButton}>
          {mode === "login" ? "Giriş" : "Kayıt"}
        </button>
      </form>

      <button
        className={styles.toggleButton}
        type="button"
        onClick={() => setMode(mode === "login" ? "register" : "login")}
      >
        {mode === "login" ? "Hesabın yok mu? Kayıt ol" : "Hesabın var mı? Giriş yap"}
      </button>
    </section>
  );
}

export default LoginRegister;
