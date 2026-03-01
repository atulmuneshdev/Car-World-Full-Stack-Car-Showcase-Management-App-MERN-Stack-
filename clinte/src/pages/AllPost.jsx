import React, { useEffect, useState } from "react";
import server from "../api/server";
import Post from "../components/Post";

function AllPost() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Edit modal state
  const [editingPost, setEditingPost] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await server.get("/userAllPost");
        setPosts(response.data.posts);
      } catch (error) {
        console.error("Error fetching posts:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  // DELETE POST
  const handleDelete = async (postId) => {
    if (!window.confirm("Are you sure you want to delete this post?")) return;

    try {
      await server.delete(`/delet/${postId}`);
      setPosts((prev) => prev.filter((post) => post._id !== postId));
    } catch (error) {
      console.error("Delete failed:", error);
      alert("Failed to delete post");
    }
  };

  // OPEN EDIT MODAL
  const openEditModal = (post) => {
    setEditingPost(post);
    setEditTitle(post.title);
    setEditDescription(post.description || "");
  };

  // UPDATE POST
  const handleUpdate = async () => {
    try {
      const res = await server.put(`/postEdit/${editingPost._id}`, {
        title: editTitle,
        description: editDescription,
      });

      setPosts((prev) =>
        prev.map((post) =>
          post._id === editingPost._id ? { ...post, title: editTitle, description: editDescription } : post
        )
      );

      setEditingPost(null);
    } catch (error) {
      console.error("Update failed:", error);
      alert("Failed to update post");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <p className="text-2xl font-bold">Loading posts...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-2 sm:p-4 pb-20 lg:pb-5">
      {/* Heading */}
      <div className="text-xl sm:text-2xl md:text-3xl font-bold text-center mb-6 bg-red-600/90 text-white py-3 rounded-xl shadow-lg">
        My Car Posts
      </div>

      {/* Grid */}
      <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 max-w-[1400px] mx-auto">
        {posts.length > 0 ? (
          posts.map((post) => (
            <Post
              key={post._id}
              post={post}
              onEdit={openEditModal}
              onDelete={handleDelete}
              isGridView={true}
            />
          ))
        ) : (
          <div className="col-span-full text-center text-xl mt-10">
            No posts found. Be the first to post!
          </div>
        )}
      </div>

      {/* EDIT MODAL */}
      {editingPost && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
          <div className="bg-white p-5 rounded-xl w-full max-w-md shadow-2xl">
            <h2 className="font-bold text-xl mb-4 text-gray-800">Edit Post</h2>

            <div className="flex flex-col gap-3">
              <label className="text-sm font-semibold text-gray-600">Title</label>
              <input
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className="w-full border border-gray-300 p-2 rounded-lg outline-none focus:border-red-500 transition-colors"
                placeholder="Title"
              />

              {/* <label className="text-sm font-semibold text-gray-600">Description</label>
              <textarea
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                className="w-full border border-gray-300 p-2 rounded-lg outline-none focus:border-red-500 transition-colors h-24 resize-none"
                placeholder="Description"
              /> */}
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setEditingPost(null)}
                className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleUpdate}
                className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-semibold"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AllPost;
