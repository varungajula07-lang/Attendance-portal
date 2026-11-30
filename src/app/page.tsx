"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, User } from "lucide-react";
import { usePortal } from "@/context/PortalContext";
import { DEMO_USERS } from "@/data/mockData";
import { UserRole } from "@/types/attendance";

const ROLE_ROUTE: Record<UserRole, string> = {
  admin: "/admin",
  class_teacher: "/class-teacher",
  subject_teacher: "/subject-teacher",
  student: "/student",
};

export default function LoginPage() {
  const { loginAsRole } = usePortal();
  const router = useRouter();

  const [selectedRole, setSelectedRole] = useState<UserRole>("admin");
  const [username, setUsername] = useState(DEMO_USERS[0].username);
  const [password, setPassword] = useState("Demo@2026");

  const handleSelectRole = (role: UserRole) => {
    setSelectedRole(role);
    const user = DEMO_USERS.find((demoUser) => demoUser.role === role);
    if (user) {
      setUsername(user.username);
    }
  };

  const handleLogin = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    loginAsRole(selectedRole);
    router.push(ROLE_ROUTE[selectedRole]);
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-white px-4 py-8">
      <section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-md sm:p-8">
        <div
          aria-hidden="true"
          className="mb-8 flex flex-col items-center gap-2"
        >
          <div className="h-16 w-16" />
          <div className="h-8 w-64 max-w-full" />
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label
              htmlFor="role"
              className="mb-1.5 block text-sm font-medium text-slate-700"
            >
              Role
            </label>
            <select
              id="role"
              value={selectedRole}
              onChange={(event) =>
                handleSelectRole(event.target.value as UserRole)
              }
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-900 outline-none transition focus:border-[#0f294a] focus:ring-2 focus:ring-[#0f294a]/15"
            >
              <option value="admin">Admin</option>
              <option value="class_teacher">Class Teacher</option>
              <option value="subject_teacher">Subject Teacher</option>
              <option value="student">Student</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="username"
              className="mb-1.5 block text-sm font-medium text-slate-700"
            >
              Username / ID
            </label>
            <div className="relative">
              <User className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="username"
                name="username"
                type="text"
                autoComplete="username"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                required
                className="w-full rounded-xl border border-slate-300 bg-white py-3 pr-3.5 pl-10 text-sm text-slate-900 outline-none transition focus:border-[#0f294a] focus:ring-2 focus:ring-[#0f294a]/15"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-1.5 block text-sm font-medium text-slate-700"
            >
              Password
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
                className="w-full rounded-xl border border-slate-300 bg-white py-3 pr-3.5 pl-10 text-sm text-slate-900 outline-none transition focus:border-[#0f294a] focus:ring-2 focus:ring-[#0f294a]/15"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-[#0f294a] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#163761] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f294a]"
          >
            Login
          </button>
        </form>
      </section>
    </main>
  );
}
