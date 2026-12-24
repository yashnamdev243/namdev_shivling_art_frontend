import { useState } from "react";
import { Outlet } from "react-router-dom";
import { MenuOutlined } from "@ant-design/icons";
import AdminSidebar from "../components/admin/AdminSidebar";
import { useSelector } from "react-redux";

/**
 * Layout shell for every /admin/* route.
 * Uses min-w-0 + flex-1 on the content column (instead of fixed calc max-widths)
 * so wide tables scroll horizontally inside their wrappers without clipping
 * dashboard cards or forcing page-level overflow on mobile viewports.
 */
export default function AdminLayout() {
  const collapsed = useSelector((state) => state.ui.adminSidebarCollapsed);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="relative flex min-h-screen w-full bg-[#FAF8F3]">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-1/3 top-0 h-80 w-80 rounded-full bg-[#A8823C]/[0.04] blur-[140px]"
      />

      <AdminSidebar
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="relative flex min-w-0 flex-1 flex-col">
        {/* Mobile/tablet top bar — only visible below lg */}
        <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-[#1C1A17]/[0.06] bg-white/90 px-4 py-3 backdrop-blur-md lg:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#1C1A17]/10 text-[#1C1A17] transition-colors duration-200 hover:border-[#A8823C]/40 hover:text-[#A8823C]"
            aria-label="Open menu"
          >
            <MenuOutlined />
          </button>
          <div className="min-w-0">
            <p className="font-display truncate text-base font-bold leading-tight text-[#1C1A17]">
              Namdev Admin
            </p>
            <p className="truncate text-[11px] leading-tight text-[#8A8377]">
              Control Center
            </p>
          </div>
        </header>

        {/* <main className="w-full min-w-0 flex-1 px-3 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-8"> */}
         <main
          className={`themed-scrollbar min-w-0 flex-1 overflow-x-hidden px-4 py-6 transition-all duration-300 sm:px-6 lg:px-8 lg:py-8 ${
            collapsed
              ? "lg:max-w-[calc(100vw-5rem)]"
              : "lg:max-w-[calc(100vw-16rem)]"
          }`}
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
}
