import React, { useEffect, useState } from "react";
import { FaHeart } from "react-icons/fa";
import { RiMessage2Fill } from "react-icons/ri";
import { GrSend } from "react-icons/gr";
import { MdEdit, MdDelete, MdCheck, MdClose } from "react-icons/md";
import { TiEdit } from "react-icons/ti";
import server from "../api/server";

function Post({ post, onEdit, onDelete, isGridView = false }) {
  if (!post) return null;

  // Like state
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);

  // Comment state
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([]);
  const [openComments, setOpenComments] = useState(false);

  // Edit comment state
  const [editingCommentId, setEditingCommentId] = useState(null);
  const [editValue, setEditValue] = useState("");

  const currentUser = JSON.parse(localStorage.getItem("user"));
  const isOwner = currentUser && post.user && (post.user._id === currentUser.id || post.user === currentUser.id);

  // Fetch interactions on mount
  useEffect(() => {
    fetchInteractions();
  }, [post._id]);

  const fetchInteractions = async () => {
    try {
      const response = await server.get(`/interactions/${post._id}`);
      setLikeCount(response.data.likesCount);
      setLiked(response.data.userLiked);
      setComments(response.data.comments);
    } catch (error) {
      console.error("Error fetching interactions", error);
    }
  };

  // Like handler
  const handleLike = async () => {
    try {
      const response = await server.post(`/like/${post._id}`);
      setLiked(response.data.liked);
      setLikeCount((prev) => (response.data.liked ? prev + 1 : prev - 1));
    } catch (error) {
      console.error("Error toggling like", error);
    }
  };

  // Add comment
  const handleAddComment = async () => {
    if (!comment.trim()) return;

    try {
      const response = await server.post(`/comment/${post._id}`, { comment });
      // Refresh comments to get the populated user
      fetchInteractions();
      setComment("");
    } catch (error) {
      console.error("Error adding comment", error);
    }
  };

  // Delete comment
  const handleDeleteComment = async (commentId) => {
    try {
      await server.delete(`/comment/${commentId}`);
      setComments((prev) => prev.filter((c) => c._id !== commentId));
    } catch (error) {
      console.error("Error deleting comment", error);
    }
  };

  // Update comment
  const handleUpdateComment = async (commentId) => {
    if (!editValue.trim()) return;
    try {
      const response = await server.put(`/comment/${commentId}`, {
        comment: editValue,
      });
      setComments((prev) =>
        prev.map((c) =>
          c._id === commentId ? { ...c, comment: editValue } : c
        )
      );
      setEditingCommentId(null);
      setEditValue("");
    } catch (error) {
      console.error("Error updating comment", error);
    }
  };

  const startEditing = (comment) => {
    setEditingCommentId(comment._id);
    setEditValue(comment.comment);
  };

  return (
    <div className={`p-2 sm:p-3 flex justify-center items-center ${isGridView ? "w-full" : "w-full max-w-2xl mx-auto"} `}>
      <div className={`${isGridView ? "w-full" : "w-full lg:w-[100%]"} shadow-lg rounded-2xl bg-linear-to-b from-blue-200/20 to-gray-400 relative `}>
        {/* Post Owner Actions */}
        {isOwner && (
          <div className="absolute top-2 right-2 flex gap-2 bg-black/40 backdrop-blur-md p-1.5 rounded-lg shadow-sm z-10">
            <TiEdit
              onClick={() => onEdit && onEdit(post)}
              className="cursor-pointer text-blue-400 hover:text-blue-300 transition-colors"
              size={20}
            />
            <MdDelete
              onClick={() => onDelete && onDelete(post._id)}
              className="cursor-pointer text-red-400 hover:text-red-300 transition-colors"
              size={20}
            />
          </div>
        )}

        {/* Header */}
        <div className="p-3 flex flex-col gap-2">
          <div className=" flex flex-row items-center gap-3 sm:gap-5">
            <img src="/user.png" alt="user" className="h-8 w-8 sm:h-9 sm:w-9 rounded-full" />

            <div className=" flex  flex-col">
              <p className="font-semibold text-base sm:text-lg lg:text-xl flex justify-between items-center relative ">
                {post.user?.userName || "User"}
              </p>
              {post.createdAt && (
                <p className="text-[10px] "> 
                  {new Date(post.createdAt).toLocaleDateString()} at {new Date(post.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              )}
            </div>
          </div>
          <div className=" flex flex-col ml-11 ">
            <p className="font-semibold text-xs sm:text-sm ">{post.title}</p>
            {/* {post.description && <p className="text-[10px] sm:text-xs  mt-1">{post.description}</p>} */}
          </div>
        </div>

        {/* Image */}
        <div className="px-2 pb-2">
          <img
            src={post.imageUrl}
            alt={post.title}
            className="w-full h-48 sm:h-64 lg:h-72 rounded-xl object-cover"
          />
        </div>

        {/* Actions */}
        <div className="flex gap-6 px-4 py-2">
          <div className="flex items-center gap-2 group cursor-pointer" onClick={handleLike}>
            <FaHeart
              size={24}
              className={`transition-all duration-300 transform group-active:scale-125 ${
                liked ? "text-red-500" : "text-white hover:text-red-300"
              }`}
            />
            <span className="text-white text-sm font-bold">{likeCount}</span>
          </div>

          <div className="flex items-center gap-2 group cursor-pointer" onClick={() => setOpenComments((prev) => !prev)}>
            <RiMessage2Fill
              size={24}
              className={`text-white transition-colors group-hover:text-blue-300 ${openComments ? "text-blue-400" : ""}`}
            />
            <span className="text-white text-sm font-bold">{comments.length}</span>
          </div>
        </div>

        {/* Comments Section */}
        {openComments && (
          <div className="p-3 border-t border-white/20">
            {/* Add Comment */}
            <div className="flex items-center gap-2 mb-3">
              <img
                src="/user.png"
                alt="user"
                className="h-6 w-6 rounded-full"
              />

              <input
                type="text"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Add a comment..."
                className="flex-1 outline-none bg-gray-100/50 px-4 py-2 rounded-2xl text-white placeholder-white/70 text-sm"
              />

              <GrSend
                size={20}
                onClick={handleAddComment}
                className="cursor-pointer text-white hover:text-blue-400"
              />
            </div>

            {/* All Comments */}
            <div className="flex flex-col gap-3 max-h-[25vh] overflow-y-auto no-scrollbar">
              {comments.map((item) => (
                <div key={item._id} className="group flex flex-col gap-1">
                  <div className="flex justify-between items-start">
                    <div className="flex gap-2 items-center flex-1">
                      <img
                        src="/user.png"
                        alt="user"
                        className="h-6 w-6 rounded-full"
                      />
                      <div className="flex flex-col flex-1">
                        <span className="text-xs font-bold text-white/80">
                          {item.user?.userName || "User"}
                        </span>
                        {editingCommentId === item._id ? (
                          <div className="flex items-center gap-2 mt-1">
                            <input
                              type="text"
                              value={editValue}
                              onChange={(e) => setEditValue(e.target.value)}
                              className="flex-1 bg-white/20 text-white rounded px-2 py-1 text-xs outline-none"
                              autoFocus
                            />
                            <MdCheck
                              className="cursor-pointer text-green-400"
                              onClick={() => handleUpdateComment(item._id)}
                            />
                            <MdClose
                              className="cursor-pointer text-red-400"
                              onClick={() => setEditingCommentId(null)}
                            />
                          </div>
                        ) : (
                          <p className="text-white text-xs">{item.comment}</p>
                        )}
                      </div>
                    </div>

                    {/* Actions for comment owner */}
                    {currentUser && currentUser.id === (item.user?._id || item.user) && (
                      <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <MdEdit
                          className="cursor-pointer text-white/70 hover:text-white"
                          size={14}
                          onClick={() => startEditing(item)}
                        />
                        <MdDelete
                          className="cursor-pointer text-white/70 hover:text-red-400"
                          size={14}
                          onClick={() => handleDeleteComment(item._id)}
                        />
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {comments.length === 0 && (
                <p className="text-white/50 text-[10px] text-center italic">
                  No comments yet.
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Post;
