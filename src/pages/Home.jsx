import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";

function Home() {
  const [posts, setPosts] = useState([]);
  const [commentText, setCommentText] = useState("");

  useEffect(() => {
    api.get("/posts").then((res) => setPosts(res.data));
  }, []);

  const likePost = async (id) => {
    const res = await api.put(`/posts/${id}/like`);
    setPosts(posts.map((p) => (p._id === id ? res.data : p)));
  };

  const addComment = async (id) => {
    if (!commentText) return;
    const res = await api.post(`/posts/${id}/comment`, { user: "Guest", text: commentText });
    setPosts(posts.map((p) => (p._id === id ? res.data : p)));
    setCommentText("");
  };

  return (
    <div>
      <h1>Blog Posts</h1>
      {posts.map((post) => (
        <div key={post._id} className="card mb-3 shadow-sm">
          <div className="card-body">
          {post.image ? (
  <img src={post.image} alt="Post" className="img-fluid mb-2" style={{ maxWidth: "400px", borderRadius: "8px" }} />
) : (
  <p><i>No image provided</i></p>
)}



            <h3>{post.title}</h3>
            <p>{post.content}</p>
            <p className="text-muted">✍️ {post.author}</p>

            <button onClick={() => likePost(post._id)} className="btn btn-outline-primary btn-sm">
              👍 Like ({post.likes})
            </button>

            <div className="mt-3">
              <h6>Comments</h6>
              {post.comments.map((c, i) => (
                <p key={i}><strong>{c.user}:</strong> {c.text}</p>
              ))}
              <input
                type="text"
                className="form-control form-control-sm"
                placeholder="Add a comment..."
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
              />
              <button onClick={() => addComment(post._id)} className="btn btn-secondary btn-sm mt-2">
                Add Comment
              </button>
            </div>

            <div className="mt-2">
              <Link to={`/edit/${post._id}`} className="btn btn-primary btn-sm">Edit</Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Home;
