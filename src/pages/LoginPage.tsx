import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../api";
export function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    try {
      await login(email, password);
      navigate("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao entrar");
    }
  }
  return (
    <div style={{ maxWidth: 320, margin: "80px auto", padding: 24 }}>
      <h1>Entrar</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{
            display: "block",
            width: "100%",
            marginBottom: 12,
            padding: 8,
          }}
        />
        <input
          type="password"
          placeholder="Senha"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{
            display: "block",
            width: "100%",
            marginBottom: 12,
            padding: 8,
          }}
        />
        {error && <p style={{ color: "crimson" }}>{error}</p>}
        <button type="submit">Login</button>
      </form>
      <p>
        Não tem conta? <Link to="/register">Cadastrar</Link>
      </p>
    </div>
  );
}
