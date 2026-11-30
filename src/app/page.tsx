"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Shield,
  UserCheck,
  BookOpenCheck,
  GraduationCap,
  Lock,
  User,
  ArrowRight,
  CheckCircle2,
  Info,
} from "lucide-react";
import { usePortal } from "@/context/PortalContext";
import { DEMO_USERS } from "@/data/mockData";
import { UserRole } from "@/types/attendance";
import { SchoolLogo } from "@/components/ui/SchoolLogo";

const ROLE_ROUTE: Record<UserRole, string> = {
  admin: "/admin",
  class_teacher: "/class-teacher",
  subject_teacher: "/subject-teacher",
  student: "/student",
};

const ROLE_ICON: Record<UserRole, React.ReactNode> = {
  admin: <Shield className="h-4 w-4 text-[#0f294a]" />,
  class_teacher: <UserCheck className="h-4 w-4 text-blue-700" />,
  subject_teacher: <BookOpenCheck className="h-4 w-4 text-emerald-700" />,
  student: <GraduationCap className="h-4 w-4 text-indigo-700" />,
};

const ROLE_DESC: Record<UserRole, string> = {
  admin: "School-wide setup, classes, assignments & reports",
  class_teacher: "Class 8-A supervision, subject records & corrections",
  subject_teacher: "Assigned subject roll call, submit & lock workflow",
  student: "Personal daily, period-wise & calendar attendance",
};

export default function LoginPage() {
  const { loginAsRole, settings } = usePortal();
  const router = useRouter();

  const [selectedRole, setSelectedRole] = useState<UserRole>("admin");
  const [username, setUsername] = useState(DEMO_USERS[0].username);
  const [password, setPassword] = useState("Demo@2026");
  const [forgotOpen, setForgotOpen] = useState(false);

  const handleSelectDemo = (role: UserRole) => {
    setSelectedRole(role);
    const user = DEMO_USERS.find((u) => u.role === role);
    if (user) {
      setUsername(user.username);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    loginAsRole(selectedRole);
    router.push(ROLE_ROUTE[selectedRole]);
  };

  const handleQuickEnter = (role: UserRole) => {
    loginAsRole(role);
    router.push(ROLE_ROUTE[role]);
  };

  return (
    <div className="min-h-screen bg-[#f4f6fa] lg:grid lg:grid-cols-12">
      {/* Left Institutional Brand Panel */}
      <div className="relative flex flex-col justify-between bg-gradient-to-br from-[#0a1b33] via-[#0f294a] to-[#173e73] px-8 py-10 text-white lg:col-span-5 lg:px-12 lg:py-12">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-blue-100">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span>Interactive Management Presentation Demo</span>
          </div>

          <div className="mt-8 flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10 shadow-sm">
              <SchoolLogo className="h-11 w-11" variant="light" />
            </div>
            <div>
              <p className="text-[11px] font-semibold tracking-wider text-blue-200 uppercase">
                School Name Placeholder
              </p>
              <h1 className="text-2xl font-bold tracking-tight text-white">
                {settings.schoolName}
              </h1>
              <p className="text-xs text-blue-200/90">
                School Logo &amp; Branding Ready · AY {settings.academicYear}
              </p>
            </div>
          </div>

          <div className="mt-10 space-y-4">
            <h2 className="text-xl leading-snug font-semibold text-white">
              Period-wise School Attendance &amp; Accountability System
            </h2>
            <p className="text-sm leading-relaxed text-blue-100/85">
              A focused attendance management experience connecting school
              administration, subject teachers, class teachers, and students
              with clear submission locking and audited correction approvals.
            </p>
          </div>

          <div className="mt-8 space-y-3 rounded-2xl border border-white/12 bg-white/6 p-5">
            <p className="text-xs font-bold tracking-wider text-blue-200 uppercase">
              Key Demo Workflows Included
            </p>
            {[
              "Admin school-wide classes, teacher assignments & attendance analytics",
              "Subject Teacher period roll call with post-submission locking",
              "Class Teacher supervision & audited correction approvals",
              "Student self-only daily, period-wise & monthly calendar views",
            ].map((point) => (
              <div key={point} className="flex items-start gap-2.5 text-xs text-blue-50">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>{point}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-5 text-xs text-blue-200/80">
          Mock authentication &amp; sample data only · Designed for school
          management approval
        </div>
      </div>

      {/* Right Login & Demo Role Panel */}
      <div className="flex items-center justify-center px-4 py-10 sm:px-8 lg:col-span-7">
        <div className="w-full max-w-xl space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-5">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Sign in to Attendance Portal
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Enter credentials or choose a demo role below to preview.
                </p>
              </div>
              <SchoolLogo className="h-10 w-10 shrink-0 lg:hidden" variant="dark" />
            </div>

            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Demo Portal Role
                </label>
                <select
                  value={selectedRole}
                  onChange={(e) => handleSelectDemo(e.target.value as UserRole)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-semibold text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none"
                >
                  <option value="admin">1. Admin (Dr. Meera Nair)</option>
                  <option value="class_teacher">
                    2. Class Teacher (Mr. Rajesh Kulkarni · Class 8-A)
                  </option>
                  <option value="subject_teacher">
                    3. Subject Teacher (Ms. Ananya Sharma)
                  </option>
                  <option value="student">
                    4. Student (Aarav Verma · Class 8-A)
                  </option>
                </select>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Username
                  </label>
                  <div className="relative">
                    <User className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      required
                      placeholder="Enter username"
                      className="w-full rounded-xl border border-slate-200 py-2.5 pr-3.5 pl-10 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      placeholder="Enter password"
                      className="w-full rounded-xl border border-slate-200 py-2.5 pr-3.5 pl-10 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <span className="text-xs text-slate-500">
                  Mock session · Any password works for demo
                </span>
                <button
                  type="button"
                  onClick={() => setForgotOpen((prev) => !prev)}
                  className="text-xs font-semibold text-blue-700 hover:text-[#0f294a] hover:underline"
                >
                  Forgot password?
                </button>
              </div>

              {forgotOpen && (
                <div className="flex items-start gap-2.5 rounded-xl border border-blue-200 bg-blue-50 px-3.5 py-3 text-xs text-[#0f294a]">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
                  <p>
                    In the production release, password recovery will connect to
                    the school&apos;s verified email/directory service. For this
                    interactive demo, pick any role below to sign in directly.
                  </p>
                </div>
              )}

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0f294a] px-5 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#163761]"
              >
                <span>Login to Selected Portal</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>

          {/* One-Click Demo Role Cards */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-xs font-bold tracking-wide text-slate-600 uppercase">
                Quick Demo Accounts (One-Click Access)
              </p>
              <span className="text-[11px] font-medium text-slate-400">
                4 Roles
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {DEMO_USERS.map((demo) => {
                const isSelected = demo.role === selectedRole;
                return (
                  <button
                    key={demo.id}
                    type="button"
                    onClick={() => handleQuickEnter(demo.role)}
                    className={`group flex flex-col justify-between rounded-xl border p-3.5 text-left transition-all hover:border-blue-400 hover:bg-blue-50/40 ${
                      isSelected
                        ? "border-[#0f294a] bg-blue-50/30"
                        : "border-slate-200 bg-white"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 text-xs font-bold text-slate-900">
                        {ROLE_ICON[demo.role]}
                        <span>
                          {demo.role === "admin"
                            ? "Admin"
                            : demo.role === "class_teacher"
                            ? "Class Teacher"
                            : demo.role === "subject_teacher"
                            ? "Subject Teacher"
                            : "Student"}
                        </span>
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-blue-700" />
                    </div>

                    <p className="mt-2 text-xs font-semibold text-slate-800">
                      {demo.name}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-500">
                      {ROLE_DESC[demo.role]}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
