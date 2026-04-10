import type { ReactNode } from "react";
import Navbar from "../Navbar";

interface AppLayoutProps {
  children: ReactNode;
}

const AppLayout = ({ children }: AppLayoutProps) => {
  return (
    <div className="min-h-screen bg-background-dark text-slate-100">
      <Navbar />
      {children}
    </div>
  );
};

export default AppLayout;
