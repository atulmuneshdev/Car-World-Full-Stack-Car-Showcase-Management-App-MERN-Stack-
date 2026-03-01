// React core + state hook
import React, { useState } from "react";

// React Router hook for navigation
import { useNavigate } from "react-router-dom";
import server from "../../api/server";


function Login() {
  // Navigation handler
  const navigater = useNavigate();

  // Local state (Redux removed)
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const handlingSubmit = async () => {
    setErrorMsg("");
    setLoading(true);

    try {
      const res = await server.post("login",{email,password});

      console.log(res.data);
      // Save user to localStorage
      localStorage.setItem("user", JSON.stringify(res.data.user));

      // Navigate on success
      navigater("/home");
    } catch (error) {
      console.error(error);
      if (error.response && error.response.data?.message) {
        setErrorMsg(error.response.data.message);
      } else {
        setErrorMsg("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    // Full screen background container with image
    <div className='bg-[url("dest.png")] bg-cover bg-center h-[100vh] w-screen flex justify-center items-center'>
      {/* Glassmorphism card */}
      <div className="bg-gradient-to-t to-gray-400/10 from-red-200/40 lg:h-[90vh] h-[70%] w-[90%] shadow-xl/30 inset-shadow-sm border-l-white/20 rounded-2xl flex flex-col items-center backdrop-blur-xl">
        
        {/* Heading */}
        <p className="font-black text-lg lg:text-xl text-amber-50 text-shadow-lg/30 mt-3 mb-2">
          Please enter your credentials to continue
        </p>

        <p className="border w-[90%] opacity-9"></p>

        <div className="flex flex-row h-[70%] items-center justify-center gap-5">
          
          {/* Left Section */}
          <div className="lg:h-[100%] lg:w-[80vh] mt-2 flex items-center">
            {email.length >= 3 && (
              <img
                src="fun-3d.png"
                alt=""
                className="boximg lg:h-[90%] hidden lg:block"
              />
            )}

            <div className="line h-full w-full flex items-center relative">
              <img
                src="img1.png"
                alt=""
                className={`absolute h-[125px] ml-[8px] mt-[7px] rotate-base ${
                  email.length >= 3 ? "rotate-cw" : "rotate-cw1 rotate-base1"
                }`}
              />

              <img
                src="img1.png"
                alt=""
                className={`absolute h-[160px] ml-[109px] mt-[100px] rotate-base ${
                  email.length >= 3 ? "rotate-ccw" : "rotate-ccw1 rotate-base1"
                }`}
              />

              <img
                src="img1.png"
                alt=""
                className={`absolute h-[125px] ml-[245px] mt-2 rotate-base ${
                  email.length >= 3 ? "rotate-cw" : "rotate-cw1 rotate-base1"
                }`}
              />
            </div>
          </div>

          {/* Divider */}
          <p className="line lg:h-[98%] w-1 bg-linear-to-t from-red-400 to-gray-300 rounded-2xl"></p>

          {/* Right Section */}
          <div className="mt-4 lg:h-[70%] flex flex-col items-center justify-center gap-3 lg:shadow-amber-50 lg:shadow-2xl px-16 rounded-2xl">

            {errorMsg && (
              <p className="text-red-600 font-bold bg-red-100/70 px-4 py-2 rounded-xl text-center">
                {errorMsg}
              </p>
            )}

            <input
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="animate-input font-bold bg-gradient-to-t from-gray-300 to-pink-200/20 px-9 py-2 rounded-2xl shadow-lg outline-none"
            />

            {email.includes("@gmail.com") && (
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="animate-input font-bold bg-linear-to-t from-gray-300 to-pink-200/20 px-9 py-2 rounded-2xl shadow-lg/30 outline-none"
              />
            )}

            {password.length > 6 && (
              <button
                onClick={handlingSubmit}
                disabled={loading}
                className={`animate-input px-3 py-3 rounded-2xl font-bold ${
                  loading
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-linear-to-r from-gray-500 to-pink-400 hover:shadow-xl/30"
                }`}
              >
                {loading ? "Logging in..." : "Login"}
              </button>
            )}

            <div className="flex flex-col items-center justify-center">
              <p className="font-bold font-mono text-lg">
                Don&apos;t have an account?{" "}
                <span
                  onClick={() => navigater("/")}
                  className="hover:text-blue-900 cursor-pointer text-xl"
                >
                  Create new account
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

export default Login;