// pages/Login.tsx
export default function Login() {

// (To be implemented )
  const handleLogin = () => {
    if (email && password) {
      localStorage.setItem("auth", "true");
      window.location.href = "/dashboard";
    }
  };
  return <div className="p-4">Login (To be implemented)</div>;
}