import React, { useState } from "react";
import server from "../api/server";
import { useNavigate } from "react-router-dom";

function CreatePost() {
  const [preview, setPreview] = useState(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handlePublish = async () => {
    if (!title || !image) {
      alert("Please provide a title and an image");
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append("title", title);
    formData.append("image", image);
    formData.append("description", description);

    try {
      const response = await server.post("post", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      console.log("Post created:", response.data);
      alert("Post created successfully!");
      navigate("/allPost");
    } catch (error) {
      console.error("Error creating post:", error);
      alert(error.response?.data?.message || "Failed to create post");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-[98%] bg-gradient-to-br from-gray-900 to-black p-4 lg:flex lg:items-center lg:justify-center rounded-2xl m-2">
      {/* ... (rest of the code remains similar) */}
      <div className="
        w-full 
        max-w-5xl 
        bg-white/10 
        backdrop-blur-lg 
        rounded-3xl 
        shadow-2xl 
        overflow-hidden 
        grid 
        lg:grid-cols-2
      ">

        {/* Image Section */}
        <div className="p-4 lg:p-6 border-b lg:border-b-0 lg:border-r border-white/20">

          <label className="w-full cursor-pointer block">
            {preview ? (
              <img
                src={preview}
                alt="preview"
                className="w-full h-56 sm:h-64 lg:h-80 object-cover rounded-2xl"
              />
            ) : (
              <div className="
                w-full 
                h-48 sm:h-56 lg:h-80 
                border-2 
                border-dashed 
                border-white/40 
                rounded-2xl 
                flex 
                items-center 
                justify-center 
                text-white 
                text-base sm:text-lg
              ">
                Upload Car Image
              </div>
            )}
            <input
              type="file"
              accept="image/*"
              onChange={handleImage}
              className="hidden"
            />
          </label>

        </div>

        {/* Content Section */}
        <div className="p-4 lg:p-8 flex flex-col gap-4 lg:gap-6 text-white">

          <h2 className="text-2xl sm:text-3xl font-bold text-center lg:text-left">
            Create New Post 🚗
          </h2>

          <input
            type="text"
            placeholder="Enter car title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="
              bg-white/20 
              p-3 lg:p-4 
              rounded-xl 
              outline-none 
              placeholder-white/70
              text-sm sm:text-base
            "
          />
          <button 
            onClick={handlePublish}
            disabled={loading}
            className="
            bg-gradient-to-r 
            from-red-500 
            to-orange-500 
            py-3 lg:py-4 
            rounded-xl 
            font-bold 
            text-base lg:text-lg 
            hover:scale-105 
            active:scale-95 
            transition
            disabled:opacity-50
          ">
            {loading ? "Publishing..." : "Publish Post"}
          </button>

        </div>

      </div>
    </div>
  );
}

export default CreatePost;