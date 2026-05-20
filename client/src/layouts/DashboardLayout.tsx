import { useState } from "react";
import { Outlet } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

function DashboardLayout() {
  const [mobileOpen, setMobileOpen] =
    useState(false);

  return (
    <div className="app-shell flex min-h-screen">
      <Sidebar
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col lg:pl-0">
        <Topbar
          onMenu={() => setMobileOpen(true)}
        />
        <main className="flex-1 overflow-auto px-4 py-4 md:px-8 md:py-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;
