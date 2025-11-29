// src/pages/Login.jsx
import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function Login() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    let newErrors = {};

    if (!form.email.trim()) {
      newErrors.email = "Email cannot be empty.";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "Invalid email format.";
    }

    if (!form.password.trim()) {
      newErrors.password = "Password cannot be empty.";
    } else if (form.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validate()) {
      console.log("Data login valid:", form);
      // nanti tinggal fetch() ke backend
    }
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-white">
        <div className="pb-0 relative min-h-screen overflow-hidden flex items-center justify-center">

          {/* Card Login */}
          <div className="bg-white rounded-3xl shadow-xl px-10 py-10 border border-slate-200 w-full max-w-md">

            <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-500 to-sky-400 bg-clip-text text-transparent">
              Log In
            </h1>
            <p className="text-black block text-lg font-normal mt-1">
              Acne Detection
            </p>

            {/* Form Login */}
            <form onSubmit={handleSubmit} className="mt-8 space-y-5">

              {/* Email */}
              <div>
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={form.email}
                  onChange={handleChange}
                  className={`w-full rounded-xl bg-slate-50 border px-4 py-3 text-sm focus:outline-none focus:ring-2 ${
                    errors.email ? "border-red-400 ring-red-200" : "border-slate-200 ring-blue-400"
                  }`}
                />
                {errors.email && (
                  <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                )}
              </div>

              {/* Password */}
              <div>
                <input
                  type="password"
                  name="password"
                  placeholder="Password"
                  value={form.password}
                  onChange={handleChange}
                  className={`w-full rounded-xl bg-slate-50 border px-4 py-3 text-sm focus:outline-none focus:ring-2 ${
                    errors.password ? "border-red-400 ring-red-200" : "border-slate-200 ring-blue-400"
                  }`}
                />
                {errors.password && (
                  <p className="text-red-500 text-xs mt-1">{errors.password}</p>
                )}
              </div>

              {/* Button Login */}
              <button
                type="submit"
                className="w-full mt-2 px-4 py-3 rounded-xl text-sm font-medium text-white bg-gradient-to-r from-blue-500 to-sky-400 hover:opacity-90 transition shadow-md"
              >
                Login
              </button>
            </form>

            {/* Back to home */}
            <div className="mt-6 text-center">
              <Link to="/" className="text-sm text-blue-600 hover:underline">
                Back to home
              </Link>
            </div>
          </div>

          {/* Wave background */}
          <img
            src="/auth-wave.svg"
            alt=""
            className="pointer-events-none select-none absolute bottom-0 left-0 w-full object-cover"
          />
        </div>
      </div>
    </>
  );
}