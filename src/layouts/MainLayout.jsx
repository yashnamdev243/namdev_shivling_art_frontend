import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import PageLoader from "../components/common/PageLoader";
import FloatingContactWidget from "../components/common/FloatingContactWidget";
import AnnouncementBar from "../components/common/AnnouncementBar";
import BackgroundMusic from "../components/common/BackgroundMusic";

export default function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-[#FBF7EF]">
      <div className="fixed inset-x-0 top-0 z-50">
        <AnnouncementBar />
        <Header />
      </div>

      <main className="flex-1 pt-[40px]">
        <PageLoader />
        <Outlet />
      </main>

      <Footer />
      <FloatingContactWidget />
      <BackgroundMusic />
    </div>
  );
}
