import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { TiThMenuOutline, TiHomeOutline } from "react-icons/ti";
import { FaCar, FaArrowRight } from "react-icons/fa6";
import server from "../../api/server";
// adjust path if needed

function TopSection() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const nav = [
    { name: "Home", route: "/home", icon: <TiHomeOutline size={22} /> },
    { name: "My Post", route: "/allPost", icon: <FaCar size={22} /> },
  ];
  
 const [user,setUser] = useState(null)
  // Load user from localStorage (safe)
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser && setUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  // Logout
  const handleLogout = async () => {
    try {
      await server.post("/logout");
      localStorage.removeItem("user");
      navigate("/login");
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  return (
    <div className='relative bg-[url("/topimg.png")] lg:bg-[url("/bg.png")] bg-cover bg-center h-48 lg:h-64 w-full rounded-2xl m-2 p-4 lg:p-6'>

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/50 rounded-2xl" />

      {/* MOBILE MENU ICON */}
      <TiThMenuOutline
        onClick={() => setOpen(true)}
        className="absolute text-white top-4 left-4 lg:hidden cursor-pointer z-20 hover:text-red-400 transition-colors"
        size={30}
      />

      {/* SIDE MENU */}
      {open && (
        <>
          {/* BACKDROP */}
          <div
            onClick={() => setOpen(false)}
            className="fixed inset-0 bg-black/60 z-30"
          />

          {/* DRAWER */}
          <div className="fixed top-0 left-0 h-full w-72 bg-gray-900 border-r border-white/10 z-40 shadow-2xl overflow-y-auto no-scrollbar">

            {/* PROFILE */}
            <div className='p-6 bg-gradient-to-b from-gray-800 to-gray-900'>
              <div className="flex flex-col items-center bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                <img
                  src="/user.png"
                  className="h-20 w-20 rounded-full border-2 border-red-500 shadow-lg"
                  alt="user"
                />
                <p className="text-white font-bold text-lg mt-3">
                  {user?.userName || "Guest"}
                </p>

                <button
                  onClick={() => navigate("/profile")}
                  className="mt-4 w-full py-2 rounded-xl bg-red-600 hover:bg-red-700 transition-colors font-bold text-white text-sm"
                >
                  Edit Profile
                </button>
              </div>
            </div>

            {/* NAV LINKS */}
            <div className="flex flex-col gap-2 p-4 mt-2">
              {nav.map(item => (
                <Link
                  key={item.route}
                  to={item.route}
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-3 px-6 py-3 rounded-xl font-bold transition-all duration-300
                    ${
                      location.pathname === item.route
                        ? "bg-red-600 text-white shadow-lg"
                        : "text-gray-400 hover:bg-white/5 hover:text-white"
                    }`}
                >
                  {item.icon}
                  <span className="text-sm">{item.name}</span>
                </Link>
              ))}

              <div className="h-px bg-white/10 my-4"></div>

              <button
                onClick={handleLogout}
                className="flex items-center gap-3 px-6 py-3 rounded-xl font-bold text-gray-400 hover:bg-red-500/10 hover:text-red-500 transition-all duration-300"
              >
                <FaArrowRight size={20} />
                <span className="text-sm">Log out</span>
              </button>
            </div>
          </div>
        </>
      )}

      {/* HERO CONTENT */}
      <div className="relative z-10 flex flex-col justify-center h-full text-white">
        <div className="lg:w-4/5 text-center lg:text-left">
          <h1 className="font-extrabold text-xl lg:text-4xl">
            Welcome to{" "}
            <span className="text-red-500 text-3xl lg:text-6xl">
              Car World
            </span>
          </h1>

          <p className="font-semibold lg:text-2xl lg:ml-16 mt-2 text-gray-200">
            Share your passion for Cars!
          </p>
        </div>

        <div className="flex justify-center lg:justify-start gap-4 mt-4 lg:ml-16">
          <button
            onClick={() => navigate("/createPost")}
            className="px-5 py-2 rounded-2xl font-bold bg-gradient-to-r from-red-400 to-red-700 text-black hover:scale-105 transition"
          >
            Create Post
          </button>

          <button
            className="px-5 py-2 rounded-2xl font-bold bg-gradient-to-r from-blue-300 to-red-300 text-black hover:scale-105 transition"
          >
            Upload Photo
          </button>
        </div>
      </div>
    </div>
  );
}

export default TopSection;