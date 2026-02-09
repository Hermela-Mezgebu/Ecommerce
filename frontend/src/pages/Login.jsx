import { useState } from "react";
import { loginUser } from "../api/auth";
import { TextField, Button, Typography, Card } from "@mui/material";
import { useNavigate, Link } from "react-router-dom";

export default function Login({ setUser }) {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await loginUser(formData);

      localStorage.setItem("token", res.data.token);
      setUser(res.data.user);

      alert("✅ Login Successful!");
      navigate("/");
    } catch (error) {
      alert("❌ Invalid Email or Password");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <Card className="p-8 w-full max-w-md rounded-2xl shadow-lg">
        <Typography variant="h5" fontWeight="bold" align="center">
          Login to Ethiopian Market 🛒
        </Typography>

        <form onSubmit={handleLogin} className="mt-6 space-y-4">
          <TextField
            fullWidth
            label="Email"
            name="email"
            type="email"
            onChange={handleChange}
            required
          />

          <TextField
            fullWidth
            label="Password"
            name="password"
            type="password"
            onChange={handleChange}
            required
          />

          <Button type="submit" variant="contained" fullWidth>
            Login
          </Button>
        </form>

        <p className="text-center mt-4 text-sm">
          Don’t have an account?{" "}
          <Link to="/register" className="text-green-600 font-bold">
            Register
          </Link>
        </p>
      </Card>
    </div>
  );
}
