import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { logout, me, type User } from "../api";
export function HomePage() {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    me()
      .then((data) => setUser(data.user))
      .catch(() => navigate("/login"))
      .finally(() => setLoading(false));
  }, [navigate]);
  async function handleLogout() {
    await logout();
    navigate("/login");
  }
  if (loading) return <p style={{ padding: 24 }}>Carregando...</p>;
  return (
    <div style={{ maxWidth: 400, margin: "80px auto", padding: 24 }}>
      <h1>Olá, {user?.name}</h1>
      <p>{user?.email}</p>
      <button type="button" onClick={handleLogout} style={{ marginTop: 16 }}>
        Sair
      </button>
    </div>
  );
}
