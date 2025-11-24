import Link from "next/link";
import page from "./../app/page";

const Navbar = () => {
  return (
    <header className="w-full fixed top-0 left-0 z-50">
      <nav
        className="
          mx-auto w-full
          flex justify-between items-center
          px-8 py-4
          bg-black/20 backdrop-blur-lg
          border-b border-white/10
          shadow-[0_4px_20px_rgba(0,0,0,0.2)]
        "
      >
        <Link href="/home" className="flex items-center gap-2 group">
          <p className="text-xl font-semibold text-white tracking-wide">
            Dev Event
          </p>
        </Link>

        <ul className="flex items-center gap-8 text-white font-medium">
          <Link href="/home" className="hover:text-gray-300 transition">
            Home
          </Link>

          <Link href="/events" className="hover:text-gray-300 transition">
            Events
          </Link>

          <Link
            href="/create-event"
            className="
            px-4 py-2 rounded-full 
            bg-white text-black 
            hover:bg-gray-200 
            transition-all
            font-semibold
          "
          >
            Create Event
          </Link>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
