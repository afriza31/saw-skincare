"use client";

import { ReactNode, useEffect, useState } from "react";
import Sidebar from "@/components/layout/Sidebar";
import Topbar from "@/components/layout/Topbar";

const KEY = "saw_sidebar_collapsed";

export default function AppShell({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    const v = localStorage.getItem(KEY);
    if (v === "1") setCollapsed(true);
  }, []);

  const toggle = () => {
    setCollapsed((c) => {
      const next = !c;
      localStorage.setItem(KEY, next ? "1" : "0");
      return next;
    });
  };

  return (
    <div className="app-shell flex">
      <Sidebar collapsed={collapsed} />
      <div className="flex-1 min-w-0">
        <Topbar collapsed={collapsed} onToggleSidebar={toggle} />
        <main className="p-6">{children}</main>
      </div>
    </div>
  );
}
