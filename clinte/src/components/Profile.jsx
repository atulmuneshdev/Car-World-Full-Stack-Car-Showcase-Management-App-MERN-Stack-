import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import server from "../../server/server";

function Profile() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // 🔹 Fetch logged-in user
  useEffect(() => {
    const getProfile = async () => {
      try {
        const res = await server.get("/userData");
        setUser(res.data.user);
      } catch (error) {
        // If token invalid / expired → redirect to login
        if (error.response?.status === 401) {
          navigate("/login");
        } else {
          console.error("Profile fetch error:", error);
        }
      } finally {
        setLoading(false);
      }
    };

    getProfile();
  }, [navigate]);

  // 🔹 Logout
  const handleLogout = async () => {
    try {
      await server.post("/logout");
      navigate("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  // 🔹 Loading state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl font-bold">Loading...</p>
      </div>
    );
  }

  // 🔹 Safety fallback
  if (!user) return null;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6 border">

        {/* Profile Image */}
        <div className="flex justify-center">
          <img
            src={user.avatar || "https://i.pravatar.cc/150"}
            alt="profile"
            className="w-28 h-28 rounded-full border-4 border-blue-500"
          />
        </div>

        {/* User Info */}
        <div className="text-center mt-4">
          <h2 className="text-xl font-bold">{user.userName}</h2>
          <p className="text-gray-500">{user.email}</p>
        </div>

        {/* Stats (dummy for now) */}
        <div className="flex justify-between mt-6 text-center">
          <div>
            <p className="font-bold text-lg">12</p>
            <p className="text-sm text-gray-500">Posts</p>
          </div>
          <div>
            <p className="font-bold text-lg">340</p>
            <p className="text-sm text-gray-500">Followers</p>
          </div>
          <div>
            <p className="font-bold text-lg">180</p>
            <p className="text-sm text-gray-500">Following</p>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-3 mt-6">
          <button
            onClick={() => navigate("/edit-profile")}
            className="w-full py-2 rounded-xl bg-blue-500 text-white font-semibold hover:bg-blue-600"
          >
            Edit Profile
          </button>

          <button
            onClick={handleLogout}
            className="w-full py-2 rounded-xl border font-semibold hover:bg-gray-100"
          >
            Logout
          </button>
        </div>

      </div>
    </div>
  );
}

export default Profile;