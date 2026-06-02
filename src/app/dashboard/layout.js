"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Sidebar from "@/components/dashboard/Sidebar";
import TopNavbar from "@/components/dashboard/TopNavbar";
import { isLoggedIn } from "@/lib/auth";

export default function DashboardLayout({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hasUser, setHasUser] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);

  useEffect(() => {
    const user = isLoggedIn();
    setHasUser(user);
    setCheckingAuth(false);

    if (!user) {
      router.replace(`/login?next=${encodeURIComponent(pathname || "/dashboard")}`);
    }
  }, [pathname, router]);

  return (
    <div className="app-gradient-bg min-h-screen w-full">
      <Sidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />
      <div className="flex min-h-screen flex-col lg:pl-64">
        <TopNavbar onMenuClick={() => setMobileOpen(true)} />
        <main className="flex-1 px-4 py-6 sm:px-6">{children}</main>
      </div>

      {(checkingAuth || !hasUser) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/20 p-6">
          <div className="glass-panel rounded-[1.75rem] px-8 py-6 text-center backdrop-blur-xl">
            <p className="text-sm font-semibold text-slate-700">Checking your workspace access...</p>
            <p className="mt-1 text-xs text-slate-400">Redirecting you to the correct page.</p>
          </div>
        </div>
      )}
    </div>
  );
}
