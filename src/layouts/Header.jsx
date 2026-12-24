// import { useEffect, useState } from "react";
// import Navbar from "./Navbar";

// export default function Header() {
//   const [scrolled, setScrolled] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => {
//       setScrolled(window.scrollY > 40);
//     };

//     handleScroll();
//     window.addEventListener("scroll", handleScroll, { passive: true });
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   return (
//     <header
//       className={`fixed inset-x-0 top-10 z-50 transition-shadow duration-300 ${
//         scrolled ? "shadow-[0_12px_32px_rgba(28,26,23,0.10)]" : "shadow-none"
//       }`}
//     >
//       <Navbar />
//     </header>
//   );
// }



import { useEffect, useState } from "react";
import Navbar from "./Navbar";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-10 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#FBF7EF]/95 shadow-[0_10px_35px_rgba(28,26,23,0.12)]"
          : "bg-[#FBF7EF]/85 shadow-none"
      }`}
    >
      {/* Top Golden Line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D4AF6A]/60 to-transparent"
      />

      <Navbar scrolled={scrolled} />

      {/* Bottom Golden Border */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#C29C54] to-transparent transition-opacity duration-500 ${
          scrolled ? "opacity-70" : "opacity-25"
        }`}
      />
    </header>
  );
}