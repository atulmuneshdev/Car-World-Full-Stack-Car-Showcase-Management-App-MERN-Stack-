// React core
import React, { useState } from "react";

// React Router
import { useNavigate } from "react-router-dom";

// Axios instance
import server from "../../api/server";

function Register() {
  const navigate = useNavigate();

  // ✅ Local state (Redux removed)
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // UI state
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);

  // Submit handler
  const handlingSubmit = async () => {
    if (!name || !email || !password) {
      setErrorMsg("All fields are required");
      return;
    }

    if (password.length < 7) {
      setErrorMsg("Password must be at least 7 characters");
      return;
    }

    setErrorMsg("");
    setLoading(true);

    try {
      const res = await server.post("/register", {
        userName: name.trim(),
        email: email.trim(),
        password,
      });

      // ✅ Cookie is already stored by backend
      console.log("Registered user:", res.data.user);
      // Save user to localStorage
      localStorage.setItem("user", JSON.stringify(res.data.user));

      navigate("/home");
    } catch (error) {
      setErrorMsg(
        error.response?.data?.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='bg-[url("dest.png")] bg-cover bg-center h-[100vh] w-screen flex justify-center items-center'>
      <div className="bg-gradient-to-t to-gray-400/10 from-red-200/40 lg:h-[90vh] h-[70%] w-[90%] shadow-xl/30 inset-shadow-sm border-l-white/20 rounded-2xl flex flex-col items-center backdrop-blur-xl">

        {/* Heading */}
        <p className="font-black text-lg lg:text-xl text-amber-50 text-shadow-lg/30 mt-3 mb-2">
          <h1 className="font-extrabold text-xl lg:text-4xl">
            Welcome to{" "}
            <span className="text-red-500 text-3xl lg:text-6xl">
              Car World
            </span>
          </h1>

        </p>

        <p className="border w-[90%] opacity-9"></p>

        <div className="flex flex-row h-[70%] items-center justify-center gap-5">

          {/* LEFT SECTION */}
          <div className="lg:h-[100%] lg:w-[80vh] mt-2 flex items-center">
            {name.length >= 3 && (
              <img
                src="fun-3d.png"
                alt="3d"
                className="boximg lg:h-[90%] hidden lg:block"
              />
            )}

            <div className="line h-full w-full flex items-center relative">
              <img
                src="img1.png"
                alt=""
                className={`absolute ${
                  name.length >= 3
                    ? "rotate-cw h-[125px] ml-[8px] mt-[7px]"
                    : "rotate-cw1 h-[200px] ml-[8px] mt-[7px]"
                }`}
              />

              <img
                src="img1.png"
                alt=""
                className={`absolute ${
                  name.length >= 3
                    ? "rotate-ccw h-[160px] ml-[109px] mt-[100px]"
                    : "rotate-ccw1 h-[260px] ml-[144px] mt-[252px]"
                }`}
              />

              <img
                src="img1.png"
                alt=""
                className={`absolute ${
                  name.length >= 3
                    ? "rotate-cw h-[125px] ml-[245px] mt-2"
                    : "rotate-cw1 h-[200px] ml-[340px]"
                }`}
              />
            </div>
          </div>

          {/* DIVIDER */}
          <p className="line lg:h-[98%] w-1 bg-linear-to-t from-red-400 to-gray-300 rounded-2xl"></p>

          {/* RIGHT SECTION */}
          <div className="mt-4 lg:h-[70%] flex flex-col items-center justify-center gap-3 px-16 rounded-2xl">

            {/* ERROR MESSAGE */}
            {errorMsg && (
              <p className="text-red-600 font-bold bg-red-100/70 px-4 py-2 rounded-xl text-center">
                {errorMsg}
              </p>
            )}

            {/* NAME */}
            <input
              type="text"
              value={name}
              disabled={loading}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your Name"
              className="font-bold bg-linear-to-t from-gray-300 to-pink-200/20 px-9 py-2 rounded-2xl shadow-lg/30 outline-none"
            />

            {/* EMAIL */}
            {name.length >= 3 && (
              <input
                type="email"
                value={email}
                disabled={loading}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="animate-input font-bold bg-gradient-to-t from-gray-300 to-pink-200/20 px-9 py-2 rounded-2xl shadow-lg outline-none"
              />
            )}

            {/* PASSWORD */}
            {/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && (
              <input
                type="password"
                value={password}
                disabled={loading}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="animate-input font-bold bg-linear-to-t from-gray-300 to-pink-200/20 px-9 py-2 rounded-2xl shadow-lg/30 outline-none"
              />
            )}

            {/* BUTTON */}
            {password.length >= 7 && (
              <button
                onClick={handlingSubmit}
                disabled={loading}
                className={`animate-input px-6 py-3 rounded-2xl font-bold transition-all ${
                  loading
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-linear-to-r from-gray-500 to-pink-400 hover:shadow-xl/30"
                }`}
              >
                {loading ? "Creating..." : "Create Account"}
              </button>
            )}

            {/* FOOTER */}
            <div className="flex flex-col items-center justify-center">
              <p className="font-bold font-mono text-lg">
                You have an account?{" "}
                <span
                  onClick={() => navigate("/login")}
                  className="hover:text-blue-900 cursor-pointer text-xl"
                >
                  Login
                </span>
              </p>
              <p className="font-bold font-mono text-lg">
                Your information is safe with us
              </p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;