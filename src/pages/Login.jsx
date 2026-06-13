import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
export default function Login() {
  const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const navigate = useNavigate();
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F8F1E7]">

      <div className="bg-[#FFF9F2] p-10 rounded-3xl shadow-lg w-[420px]">

        <h1 className="text-3xl font-bold text-center mb-2">
          Welcome Back
        </h1>

        <p className="text-center text-gray-500 mb-8">
          Log in to continue managing your finances
        </p>

        <div className="space-y-4">

          <input
  type="email"
  placeholder="Email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  className="w-full p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-400"
/>

          <input
  type="password"
  placeholder="Password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
  className="w-full p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-400"
/>

          <button
  onClick={() => {
    fetch("http://localhost:5000/login", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    email,
    password,
  }),
})
  .then((response) => response.json())
  .then((data) => {
    console.log(data);

    if (data.success) {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userName", data.name);
      navigate("/dashboard");
    } else {
      alert("Invalid credentials");
    }
  });
  }}
  className="w-full p-3 rounded-xl text-white font-medium hover:opacity-90 transition"
  style={{ backgroundColor: "#D97757" }}
>
  Login
</button>
          <p className="text-center text-sm text-gray-500 mt-4">
            Don't have an account?

            <Link
                to="/signup"
                className="text-orange-500 font-medium ml-1"
            >
                Sign Up
            </Link>

          </p>

        </div>

      </div>

    </div>
  );
}