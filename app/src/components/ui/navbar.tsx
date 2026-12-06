"use client";

import { useEffect, useState } from "react";
import { Button } from "./button";
import { usePathname, useRouter } from "next/navigation";

const Navbar = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY === 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handlePageNavigation = (pagename: string): void => {
    router.push(pagename);
    setIsMenuOpen(false);
  };

  return (
    <div className="flex">
      <div
        className={`transition-all duration-300 ${
          isVisible ? "h-[65px]" : "h-0"
        }`}
      >
        <div
          className={`fixed top-0 left-0 w-full z-50 bg-black transition-all duration-300 ${
            isVisible ? "h-[64px] opacity-100" : "h-0 opacity-0"
          }`}
        >
          <div
            className={`flex justify-start gap-2 items-center p-5 text-white ${
              isVisible ? "h-[64px]" : "h-0"
            }`}
          >
            {/* Logo */}
            <span
              className="font-bold font-mono text-2xl cursor-pointer"
              onClick={() => handlePageNavigation("/")}
            >
              AlgoViz
            </span>

            {/* Hamburger */}
            <div className="lg:hidden justify-end w-full flex">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-white"
                aria-label="Open menu"
              >
                ☰
              </button>
            </div>

            {/* Desktop Nav */}
            <div className="hidden lg:flex gap-2">
              <Button
                className={`font-bold rounded-3xl hover:text-black hover:bg-gray-200 ${
                  pathname === "/Algorithms" ? "bg-gray-600" : "bg-transparent"
                }`}
                onClick={() => handlePageNavigation("/Algorithms")}
              >
                Algorithm Selector
              </Button>
              <Button
                className={`font-bold rounded-3xl hover:text-black hover:bg-gray-200 ${
                  pathname === "/HowTo" ? "bg-gray-600" : "bg-transparent"
                }`}
                onClick={() => handlePageNavigation("/HowTo")}
              >
                How to use
              </Button>
            </div>
          </div>

          {/* Mobile Menu */}
          <div
            className={`lg:hidden absolute top-0 left-0 w-full bg-black text-white transition-transform duration-300 ${
              isMenuOpen ? "translate-y-0" : "-translate-y-full"
            }`}
          >
            <div className="flex flex-col p-4 gap-2">
              <button
                onClick={() => setIsMenuOpen(false)}
                className="absolute top-4 right-4"
                aria-label="Close menu"
              >
                ✕
              </button>

              <span
                className="font-bold font-mono text-2xl cursor-pointer"
                onClick={() => handlePageNavigation("/")}
              >
                AlgoViz
              </span>

              <Button onClick={() => handlePageNavigation("/Algorithms")}>
                Algorithm Selector
              </Button>

              <Button disabled className="opacity-60">
                Online IDE (Coming Soon)
              </Button>

              <Button onClick={() => handlePageNavigation("/HowTo")}>
                How to use
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;