import { useState } from "react";
import { motion } from "framer-motion";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";


function Header() {
     const [menuOpen, setMenuOpen] = useState(false);
  return (
   
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed top-0 left-0 z-50 w-full bg-black/80 backdrop-blur-md"
    >
  
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-8">

        {/* Logo */}
        <h1 className="text-3xl font-bold tracking-[0.3em] text-white">
          LØREN
        </h1>

         {/* PC Menu */}
<nav className="hidden md:block">
  <ul className="flex gap-10 text-white uppercase">



    <li>
      <a href="#gallery" className="hover:text-gray-400 transition">
        GALLERY
      </a>
    </li>

    <li>
      <a href="#schedule" className="hover:text-gray-400 transition">
        SCHEDULE
      </a>
    </li>

    <li>
      <a href="#ticket" className="hover:text-gray-400 transition">
        TICKET
      </a>
    </li>

  </ul>
</nav>

        {/* SP Menu Button */}
        <button
          className="text-white md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <HiOutlineX size={32} /> : <HiOutlineMenu size={32} />}
        </button>
      </div>

      {/* SP Menu */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, x: 300 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-black md:hidden"
        >
<ul className="flex flex-col text-center text-white">

  <li className="border-b border-gray-700 py-6">
    <a
      href="#about"
      onClick={() => setMenuOpen(false)}
      className="block"
    >
      ABOUT
    </a>
  </li>

  <li className="border-b border-gray-700 py-6">
    <a
      href="#gallery"
      onClick={() => setMenuOpen(false)}
      className="block"
    >
      GALLERY
    </a>
  </li>

  <li className="border-b border-gray-700 py-6">
    <a
      href="#schedule"
      onClick={() => setMenuOpen(false)}
      className="block"
    >
      SCHEDULE
    </a>
  </li>

  <li className="border-b border-gray-700 py-6">
    <a
      href="#ticket"
      onClick={() => setMenuOpen(false)}
      className="block"
    >
      TICKET
    </a>
  </li>

  <li className="py-6">
    <a
      href="#contact"
      onClick={() => setMenuOpen(false)}
      className="block"
    >
      CONTACT
    </a>
  </li>

</ul>
        </motion.div>
      )}
    </motion.header>
  );
}

export default Header;