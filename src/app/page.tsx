"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Eye,
  EyeOff,
  GraduationCap,
  LockKeyhole,
  Presentation,
  ShieldCheck,
  UserRound,
  UsersRound,
} from "lucide-react";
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
  const [showPassword, setShowPassword] = useState(false);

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
    <main className="login-page">
      <div className="login-backdrop" aria-hidden="true">
        <div className="login-orb login-orb-one" />
        <div className="login-orb login-orb-two" />
        <div className="login-curve login-curve-one" />
        <div className="login-curve login-curve-two" />
        <div className="login-dots" />
      </div>

      <section className="login-shell" aria-label="School attendance login">
        <div className="academic-visual" aria-hidden="true">
          <div className="academic-glow" />
          <div className="school-building">
            <div className="building-roof" />
            <div className="building-wing building-wing-left">
              {[0, 1, 2].map((row) => (
                <div className="building-row" key={`left-${row}`}>
                  {[0, 1].map((column) => (
                    <span key={`left-${row}-${column}`} />
                  ))}
                </div>
              ))}
            </div>
            <div className="building-main">
              {[0, 1].map((row) => (
                <div className="building-row" key={`main-${row}`}>
                  {[0, 1, 2].map((column) => (
                    <span key={`main-${row}-${column}`} />
                  ))}
                </div>
              ))}
              <div className="building-door" />
            </div>
          </div>

          <div className="book-stack">
            <div className="book book-blue-top" />
            <div className="book book-white" />
            <div className="book book-blue-bottom" />
            <div className="graduation-cap">
              <div className="cap-board" />
              <div className="cap-crown" />
              <div className="cap-tassel" />
            </div>
          </div>

          <div className="pencil-cup">
            <span className="pencil pencil-one" />
            <span className="pencil pencil-two" />
            <span className="pencil pencil-three" />
            <div className="cup" />
          </div>
        </div>

        <div className="login-card-wrap">
          <section className="login-card">
            <div className="brand-slots" aria-label="School identity">
              <div className="school-logo-slot" aria-hidden="true" />
              <div className="school-name-slot" aria-hidden="true" />
            </div>

            <div className="role-divider">
              <span />
              <GraduationCap aria-hidden="true" />
              <span />
            </div>

            <form onSubmit={handleLogin}>
              <div className="role-grid" role="radiogroup" aria-label="Role">
                {([
                  { role: "admin", label: "Admin", Icon: ShieldCheck },
                  { role: "class_teacher", label: "Class Teacher", Icon: UsersRound },
                  { role: "subject_teacher", label: "Subject Teacher", Icon: Presentation },
                  { role: "student", label: "Student", Icon: GraduationCap },
                ] as const).map(({ role, label, Icon }) => (
                  <button
                    key={role}
                    type="button"
                    role="radio"
                    aria-checked={selectedRole === role}
                    className={`role-option ${selectedRole === role ? "active" : ""}`}
                    onClick={() => handleSelectRole(role)}
                  >
                    <Icon strokeWidth={2.2} aria-hidden="true" />
                    <span>{label}</span>
                  </button>
                ))}
              </div>

              <div className="login-fields">
                <label className="login-field" htmlFor="username">
                  <UserRound aria-hidden="true" />
                  <input
                    id="username"
                    name="username"
                    type="text"
                    autoComplete="username"
                    placeholder="Username / ID"
                    value={username}
                    onChange={(event) => setUsername(event.target.value)}
                    required
                  />
                </label>

                <label className="login-field" htmlFor="password">
                  <LockKeyhole aria-hidden="true" />
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder="Password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    required
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword((visible) => !visible)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff /> : <Eye />}
                  </button>
                </label>

                <button type="submit" className="login-button">
                  <span>Login</span>
                  <ArrowRight aria-hidden="true" />
                </button>
              </div>
            </form>
          </section>
        </div>
      </section>
    </main>
  );
}
