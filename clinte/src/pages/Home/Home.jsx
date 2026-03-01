import React, { useEffect, useState } from "react";
import NavBar from "../../components/NavBar";
import TopSection from "./TopSection";
import Post from "../../components/Post";
import server from "../../api/server";

function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await server.get("allPost");
        setPosts(response.data.posts);
      } catch (error) {
        console.error("Error fetching posts:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  return (
    <div className="w-full min-h-screen">
      <div className="flex flex-col lg:flex-row h-full">
        <div className="flex flex-col items-center px-2 sm:px-4 w-full lg:flex-1 lg:h-[100vh] lg:overflow-y-auto no-scrollbar">
          <TopSection />
          {loading ? (
            <div className="flex justify-center items-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-500"></div>
            </div>
          ) : (
            <div className="flex flex-col gap-6 w-full max-w-2xl pb-24 lg:pb-10">
              {posts.map((post) => (
                <Post key={post._id} post={post} />
              ))}
              {posts.length === 0 && (
                <div className="text-center mt-10 p-10 bg-white/5 rounded-2xl backdrop-blur-md border border-white/10 mx-4">
                  <p className="text-white text-xl font-semibold">No posts found yet.</p>
                  <p className="text-white/60 text-sm mt-2">Be the first one to share a ride!</p>
                </div>
              )}
            </div>
          )}
        </div>
        
        <div className="hidden lg:flex w-px bg-gradient-to-b from-transparent via-gray-600 to-transparent h-[90vh] my-auto opacity-20"></div>

        <div className="hidden lg:block w-80 xl:w-96 sticky top-0 h-screen overflow-y-auto">
          <div className="px-4 mt-6">
            <div className="gap-4 flex flex-col">
              {/* CARD 1 */}
              <div
                className="rounded-2xl bg-gradient-to-br h-30 from-red-600/20 to-black/40 backdrop-blur-md border border-white/10 p-5 "
              >
                <h3 className="font-bold text-lg mb-1"> Trending Cars</h3>
                <p className="text-black text-sm">
                  Explore the most liked and shared cars today.
                </p>
              </div>

              {/* CARD 2 */}
              <div
                className="rounded-2xl bg-gradient-to-br from-blue-600/20 to-black/40   backdrop-blur-md border border-white/10 p-5 "
              >
                <h3 className="font-bold text-lg mb-1"> Share Your Ride</h3>
                <p className=" text-sm">
                  Post your car photos and show your build to the community.
                </p>
              </div>

              {/* CARD 3 */}
              <div
                className="rounded-2xl bg-gradient-to-br from-green-600/20 to-black/40 backdrop-blur-md border border-white/10 p-5 "
              >
                <h3 className="font-bold text-lg mb-1"> Engage</h3>
                <p className=" text-sm">
                  Like, comment, and connect with real car lovers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
