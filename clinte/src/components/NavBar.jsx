import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { TiHomeOutline } from "react-icons/ti";
import { FaCar } from "react-icons/fa6";
import { FaArrowRight } from "react-icons/fa";
import server from "../api/server";

function NavBar() {
  const location = useLocation();
  const navigate = useNavigate();

  // Local state instead of Redux
  const [user, setUser] = useState(null);

  // Load user from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogout = async () => {
    try {
      await server.post("logout");

      // Clear localStorage
      localStorage.removeItem("user");

      navigate("/login");
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  const nav = [
    { name: "Home", route: "/home", icon: <TiHomeOutline size={24} /> },
    { name: "My Post", route: "/allPost", icon: <FaCar size={24} /> },
  ];

  return (
    <div>
      {/* Desktop */}
      <div className="hidden lg:flex flex-col h-screen w-64 bg-linear-to-t from-gray-700/60">
        
        {/* Profile Card */}
        <div className="p-3">
          <div className='border h-60 rounded-2xl bg-[url("/profile.png")] bg-cover bg-center flex flex-col justify-center items-center'>
            <img
              src="/user.png"
              alt="user"
              className="h-24 w-24 rounded-full bg-gray-400/60"
            />

            <p className="text-white font-bold text-xl mt-2">
              {user?.userName || "Guest"}
            </p>

            <button onClick={()=>navigate("/profile")}
             className="cursor-pointer px-7 py-2 rounded-xl mt-3 shadow-xl bg-gradient-to-t from-red-600 to-red-200 text-lg font-extrabold">
              Edit Profile
            </button>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex flex-col items-center gap-4 mt-6 flex-1 bg-linear-to-t from-gray-500">
          {nav.map((item) => (
            <Link
              key={item.route}
              to={item.route}
              className={`flex items-center gap-2 px-8 py-3 w-56 rounded-xl font-bold text-white transition
                ${
                  location.pathname === item.route
                    ? "bg-red-600"
                    : "bg-gradient-to-l from-red-500 hover:bg-red-600"
                }`}
            >
              {item.icon}
              {item.name}
            </Link>
          ))}
        </div>

        {/* Logout */}
        <div className="mb-3 mt-2 flex justify-center">
          <p
            onClick={handleLogout}
            className="cursor-pointer px-3 py-2 rounded-xl flex text-xl font-bold text-white gap-2 items-center"
          >
            Log out
            <FaArrowRight size={20} />
          </p>
        </div>
      </div>

      {/* Mobile */}
      <div className="lg:hidden bg-gray-900/90 backdrop-blur-md border-t border-white/10 h-16 fixed bottom-0 left-0 right-0 shadow-2xl z-50">
        <div className="flex items-center justify-around h-full px-4">
          {nav.map((item) => (
            <Link
              key={item.route}
              to={item.route}
              className={`flex flex-col items-center gap-1 transition-all duration-300 ${
                location.pathname === item.route
                  ? "text-red-500 scale-110"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              {item.icon}
              <p className="font-bold text-[10px] uppercase tracking-wider">{item.name}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default NavBar;