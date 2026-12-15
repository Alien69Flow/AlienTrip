import { ReactNode } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import CommunityChat from "@/components/community/CommunityChat";

const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-16">{children}</main>
      <Footer />
      <CommunityChat />
    </div>
  );
};

export default Layout;
