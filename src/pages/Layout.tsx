import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";

const Layout = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 1000);
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [setScrolled]);
  return (
    <div className="w-full min-h-dvh flex flex-col relative">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      {scrolled && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="
      fixed bottom-8 left-8 z-50
      w-12 h-12 rounded-lg
      bg-linear-to-br from-rose-400 to-rose-500
      shadow-[0_8px_25px_rgba(249,45,74,0.35)]
      flex items-center justify-center
      text-white text-xl font-bold
      transition-all
      hover:scale-110 hover:shadow-[0_10px_35px_rgba(249,45,74,0.45)]
      active:scale-95
      backdrop-blur-xl
    "
          aria-label="Back to top"
        >
          ↑
        </button>
      )}
    </div>
  );
};

export default Layout;
