import { NavLink, Link } from "react-router-dom";
import logo from "../assets/talrop_logo.jpg";

export default function Navbar() {
  return (
    <header className="w-full bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center py-6 px-8">
        
        {/* LOGO (BIGGER) */}
        <Link to="/">
          <img src={logo} alt="Talrop Logo" className="h-30" />
        </Link>

        {/* NAV LINKS (BIGGER TEXT + SPACING) */}
        <nav className="flex gap-10 text-xl font-semibold">
          {["Home","About","Ecosystem","Projects","Community","Careers","Contact"].map((item) => (
            <NavLink
              key={item}
              to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
              className={({ isActive }) =>
                `hover:text-green-600 transition-all duration-200 ${
                  isActive ? "text-green-600 font-bold" : "text-gray-800"
                }`
              }
            >
              {item}
            </NavLink>
          ))}
        </nav>

      </div>
    </header>
  );
}
