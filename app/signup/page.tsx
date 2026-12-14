
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
} from "lucide-react";

export default function SignupPage() {
  const [userType, setUserType] = useState<"employee" | "employer">("employee");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    alert("Signup form submitted successfully!");
  };

  return (
    <main className="min-h-screen bg-[#000c2a] flex items-center justify-center px-4 pt-28 pb-12">
      <div className="w-full max-w-lg bg-[#00418d] rounded-lg shadow-xl p-8 md:p-10 text-white">

        <h1 className="text-3xl font-bold text-center mb-2">
          Create Your Account
        </h1>

        <p className="text-center text-gray-200 mb-8">
          Sign up to get started with SkillKwiz
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* User Type */}
          <div>
            <label className="block mb-2 font-medium">
              Register as
            </label>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setUserType("employee")}
                className={`py-3 rounded-md font-semibold transition ${
                  userType === "employee"
                    ? "bg-[#f73e5d] text-white"
                    : "bg-white text-[#00418d]"
                }`}
              >
                Employee
              </button>

              <button
                type="button"
                onClick={() => setUserType("employer")}
                className={`py-3 rounded-md font-semibold transition ${
                  userType === "employer"
                    ? "bg-[#f73e5d] text-white"
                    : "bg-white text-[#00418d]"
                }`}
              >
                Employer
              </button>
            </div>
          </div>

          {/* Full Name */}
          <div>
            <label className="block mb-2 font-medium">
              Full Name
            </label>

            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={20} />

              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Enter your full name"
                required
                className="w-full pl-11 pr-4 py-3 rounded-md bg-gray-200 text-gray-800 outline-none focus:ring-2 focus:ring-[#4ECDC4]"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block mb-2 font-medium">
              Email Address
            </label>

            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={20} />

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="w-full pl-11 pr-4 py-3 rounded-md bg-gray-200 text-gray-800 outline-none focus:ring-2 focus:ring-[#4ECDC4]"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block mb-2 font-medium">
              Password
            </label>

            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={20} />

              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
                className="w-full pl-11 pr-12 py-3 rounded-md bg-gray-200 text-gray-800 outline-none focus:ring-2 focus:ring-[#4ECDC4]"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block mb-2 font-medium">
              Confirm Password
            </label>

            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={20} />

              <input
                type={showConfirmPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm your password"
                required
                className="w-full pl-11 pr-12 py-3 rounded-md bg-gray-200 text-gray-800 outline-none focus:ring-2 focus:ring-[#4ECDC4]"
              />

              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
              >
                {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-[#f73e5d] hover:bg-[#e52e4e] text-white font-semibold py-3 rounded-md transition"
          >
            Create Account
          </button>

        </form>

        {/* Login Link */}
        <p className="text-center mt-6 text-gray-200">
          Already have an account?{" "}
          <Link
            href="/login"
            className="text-white font-bold underline hover:text-[#4ECDC4]"
          >
            Login
          </Link>
        </p>

      </div>
    </main>
  );
}
