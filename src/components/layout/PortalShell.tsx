"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Layers,
  Users,
  UserCheck,
  BookOpen,
  ClipboardList,
  CalendarCheck,
  BarChart3,
  Settings,
  LogOut,
  Menu,
  X,
  CheckSquare,
  History,
  FileEdit,
  CalendarDays,
  Clock,
  UserCircle,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import { usePortal } from "@/context/PortalContext";
import { DEMO_USERS } from "@/data/mockData";
import { UserRole } from "@/types/attendance";
import { SchoolLogo } from "@/components/ui/SchoolLogo";

interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
}

const ROLE_NAV_ITEMS: Record<UserRole, NavItem[]> = {
  admin: [
    { label: "Dashboard", href: "/admin", icon: <LayoutDashboard className="h-4 w-4" /> },
    { label: "Classes & Sections", href: "/admin/classes", icon: <Layers className="h-4 w-4" /> },
    { label: "Students", href: "/admin/students", icon: <Users className="h-4 w-4" /> },
    { label: "Teachers", href: "/admin/teachers", icon: <UserCheck className="h-4 w-4" /> },
    { label: "Subjects", href: "/admin/subjects", icon: <BookOpen className="h-4 w-4" /> },
    { label: "Teacher Assignments", href: "/admin/assignments", icon: <ClipboardList className="h-4 w-4" /> },
    { label: "Attendance", href: "/admin/attendance", icon: <CalendarCheck className="h-4 w-4" /> },
    { label: "Reports", href: "/admin/reports", icon: <BarChart3 className="h-4 w-4" /> },
    { label: "Settings", href: "/admin/settings", icon: <Settings className="h-4 w-4" /> },
  ],
  subject_teacher: [
    { label: "Dashboard", href: "/subject-teacher", icon: <LayoutDashboard className="h-4 w-4" /> },
    { label: "My Classes", href: "/subject-teacher/classes", icon: <BookOpen className="h-4 w-4" /> },
    { label: "Mark Attendance", href: "/subject-teacher/mark-attendance", icon: <CheckSquare className="h-4 w-4" /> },
    { label: "Submission History", href: "/subject-teacher/history", icon: <History className="h-4 w-4" /> },
  ],
  class_teacher: [
    { label: "Dashboard", href: "/class-teacher", icon: <LayoutDashboard className="h-4 w-4" /> },
    { label: "My Class", href: "/class-teacher/my-class", icon: <Users className="h-4 w-4" /> },
    { label: "Subject Attendance", href: "/class-teacher/subject-attendance", icon: <CalendarCheck className="h-4 w-4" /> },
    { label: "Correction Requests", href: "/class-teacher/corrections", icon: <FileEdit className="h-4 w-4" /> },
    { label: "Attendance Reports", href: "/class-teacher/reports", icon: <BarChart3 className="h-4 w-4" /> },
  ],
  student: [
    { label: "Dashboard", href: "/student", icon: <LayoutDashboard className="h-4 w-4" /> },
    { label: "My Attendance", href: "/student/my-attendance", icon: <CalendarCheck className="h-4 w-4" /> },
    { label: "Daily Attendance", href: "/student/daily", icon: <CalendarDays className="h-4 w-4" /> },
    { label: "Period-wise Attendance", href: "/student/period-wise", icon: <Clock className="h-4 w-4" /> },
    { label: "Subject-wise Attendance", href: "/student/subject-wise", icon: <BookOpen className="h-4 w-4" /> },
    { label: "Attendance History", href: "/student/history", icon: <History className="h-4 w-4" /> },
    { label: "Correction Requests", href: "/student/corrections", icon: <FileEdit className="h-4 w-4" /> },
    { label: "My Profile", href: "/student/profile", icon: <UserCircle className="h-4 w-4" /> },
  ],
};

const ROLE_LABELS: Record<UserRole, string> = {
  admin: "Admin Portal",
  subject_teacher: "Subject Teacher Portal",
  class_teacher: "Class Teacher Portal",
  student: "Student Portal",
};

const ROLE_HOME: Record<UserRole, string> = {
  admin: "/admin",
  subject_teacher: "/subject-teacher",
  class_teacher: "/class-teacher",
  student: "/student",
};

interface PortalShellProps {
  requiredRole: UserRole;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export function PortalShell({
  requiredRole,
  title,
  subtitle,
  children,
}: PortalShellProps) {
  const { currentUser, loginAsRole, logout, settings, correctionRequests } =
    usePortal();
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const pendingCorrectionsCount = correctionRequests.filter(
    (r) => r.status === "Pending"
  ).length;

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  const handleDemoSwitch = (role: UserRole) => {
    loginAsRole(role);
    router.push(ROLE_HOME[role]);
  };

  // If directly opened without logging in or under a different role, offer instant 1-click demo entry
  if (!currentUser || currentUser.role !== requiredRole) {
    const targetDemo = DEMO_USERS.find((u) => u.role === requiredRole)!;
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f4f6fa] p-6">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="flex items-center gap-3">
            <SchoolLogo className="h-11 w-11" variant="dark" />
            <div>
              <p className="text-xs font-semibold tracking-wide text-blue-700 uppercase">
                {ROLE_LABELS[requiredRole]}
              </p>
              <h1 className="text-lg font-bold text-slate-900">
                {settings.schoolName}
              </h1>
            </div>
          </div>

          <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs font-semibold text-slate-500 uppercase">
              Demo Session Required
            </p>
            <p className="mt-1 text-sm text-slate-700">
              Sign in as <span className="font-semibold">{targetDemo.name}</span>{" "}
              ({targetDemo.title}) to preview this portal.
            </p>
          </div>

          <div className="mt-6 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => loginAsRole(requiredRole)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0f294a] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#163761]"
            >
              <span>Continue as {targetDemo.name}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => router.push("/")}
              className="inline-flex w-full items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
            >
              Back to Login Page
            </button>
          </div>
        </div>
      </div>
    );
  }

  const navItems = ROLE_NAV_ITEMS[requiredRole];

  const SidebarContent = (
    <div className="flex h-full flex-col bg-[#0f294a] text-white">
      {/* Brand header */}
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
        <div className="flex items-center gap-3">
          <SchoolLogo className="h-9 w-9 shrink-0" variant="light" />
          <div className="min-w-0">
            <p className="truncate text-sm font-bold tracking-tight text-white">
              {settings.schoolName}
            </p>
            <p className="truncate text-[11px] font-medium text-blue-200">
              {ROLE_LABELS[requiredRole]}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setMobileMenuOpen(false)}
          className="rounded-lg p-1 text-blue-200 hover:bg-white/10 lg:hidden"
          aria-label="Close navigation"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Navigation links */}
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const showBadge =
            requiredRole === "class_teacher" &&
            item.href === "/class-teacher/corrections" &&
            pendingCorrectionsCount > 0;

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-white text-[#0f294a] shadow-xs font-semibold"
                  : "text-blue-100/85 hover:bg-white/10 hover:text-white"
              }`}
            >
              <span className="flex items-center gap-3 truncate">
                <span className={isActive ? "text-blue-700" : "text-blue-200"}>
                  {item.icon}
                </span>
                <span className="truncate">{item.label}</span>
              </span>
              {showBadge && (
                <span
                  className={`ml-2 rounded-full px-2 py-0.5 text-[11px] font-bold tabular-nums ${
                    isActive
                      ? "bg-amber-100 text-amber-800"
                      : "bg-amber-400 text-slate-950"
                  }`}
                >
                  {pendingCorrectionsCount}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Active user + Logout */}
      <div className="border-t border-white/10 p-4">
        <div className="flex items-center gap-3 rounded-xl bg-white/8 px-3 py-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-500/30 text-xs font-bold text-white">
            {currentUser.avatarInitials}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-semibold text-white">
              {currentUser.name}
            </p>
            <p className="truncate text-[11px] text-blue-200">
              {currentUser.title}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-blue-100 transition-colors hover:bg-white/15 hover:text-white"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span>Logout & Switch Role</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#f4f6fa]">
      {/* Desktop sidebar */}
      <aside className="hidden w-64 shrink-0 lg:fixed lg:inset-y-0 lg:left-0 lg:block">
        {SidebarContent}
      </aside>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-[1px]"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative w-72 max-w-[85vw]">{SidebarContent}</div>
        </div>
      )}

      {/* Main content area */}
      <div className="flex min-w-0 flex-1 flex-col lg:pl-64">
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-xs">
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 lg:hidden"
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" />
              </button>
              <div>
                <h1 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
                  {title}
                </h1>
                {subtitle && (
                  <p className="text-xs text-slate-500">{subtitle}</p>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <span className="hidden items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600 sm:inline-flex">
                <ShieldCheck className="h-3.5 w-3.5 text-[#0f294a]" />
                <span>AY {settings.academicYear}</span>
              </span>

              {/* Quick Demo Role Switcher for smooth management presentation */}
              <div className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1">
                <span className="hidden text-[11px] font-semibold text-slate-500 md:inline">
                  Demo Role:
                </span>
                <select
                  aria-label="Switch demo role"
                  value={requiredRole}
                  onChange={(e) => handleDemoSwitch(e.target.value as UserRole)}
                  className="bg-transparent text-xs font-semibold text-[#0f294a] focus:outline-none"
                >
                  <option value="admin">Admin</option>
                  <option value="class_teacher">Class Teacher</option>
                  <option value="subject_teacher">Subject Teacher</option>
                  <option value="student">Student</option>
                </select>
              </div>

              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl space-y-6">{children}</div>
        </main>
      </div>
    </div>
  );
}
