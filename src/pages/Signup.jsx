import { Link } from "react-router-dom";
import { useState } from "react";
export default function Signup() {
  const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F8F1E7]">

      <div className="bg-[#FFF9F2] p-10 rounded-3xl shadow-lg w-[420px]">

        <h1 className="text-3xl font-bold text-center mb-2">
          Create Account
        </h1>

        <p className="text-center text-gray-500 mb-8">
          Start your financial journey today
        </p>

        <div className="space-y-4">

          <input
  type="text"
  placeholder="Full Name"
  value={name}
  onChange={(e) => setName(e.target.value)}
  className="w-full p-3 rounded-xl border"
/>

          <input
  type="email"
  placeholder="Email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  className="w-full p-3 rounded-xl border"
/>

          <input
  type="password"
  placeholder="Password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
  className="w-full p-3 rounded-xl border"
/>

          <button
  onClick={() => {
    const newUser = {
      name,
      email,
      password,
    };

    fetch("http://localhost:5000/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newUser),
    })
      .then((response) => response.json())
      .then((data) => {
        alert(data.message);
      });
  }}
  className="w-full p-3 rounded-xl text-white font-medium"
  style={{ backgroundColor: "#D97757" }}
>
  Create Account
</button>

        </div>
        <p className="text-center text-sm text-gray-500 mt-4">
            Already have an account?

            <Link
                to="/login"
                className="text-orange-500 font-medium ml-1"
            >
                Login
            </Link>
        </p>
      </div>

    </div>
  );
}