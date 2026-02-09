import { useState } from "react";
import { registerUser } from "../api/auth";
import { TextField, Button, Typography, Card } from "@mui/material";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      await registerUser(formData);
      alert("✅ Registration Successful!");
      navigate("/login");
    } catch (error) {
      alert("❌ Registration Failed");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <Card className="p-8 w-full max-w-md rounded-2xl shadow-lg">
        <Typography variant="h5" fontWeight="bold" align="center">
          Create Account 🇪🇹
        </Typography>

        <form onSubmit={handleRegister} className="mt-6 space-y-4">
          <TextField
            fullWidth
            label="Full Name"
            name="name"
            onChange={handleChange}
            required
          />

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
            Register
          </Button>
        </form>

        <p className="text-center mt-4 text-sm">
          Already have an account?{" "}
          <Link to="/login" className="text-green-600 font-bold">
            Login
          </Link>
        </p>
      </Card>
    </div>
  );
}
