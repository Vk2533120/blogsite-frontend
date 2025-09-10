import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

function CreatePost() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [author, setAuthor] = useState("");
  const [image, setImage] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    // Send JSON instead of FormData
    await api.post("/posts", {
      title,
      content,
      author,
      image,   // this is just a string (URL)
    });
  
    navigate("/");
  };
  
  return (
    <div className="card p-4 shadow-sm">
      <h2>Create Post</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Title</label>
          <input className="form-control" value={title} onChange={(e) => setTitle(e.target.value)} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Content</label>
          <textarea className="form-control" value={content} onChange={(e) => setContent(e.target.value)} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Author</label>
          <input className="form-control" value={author} onChange={(e) => setAuthor(e.target.value)} />
        </div>
        <div className="mb-3">
          <label className="form-label">Image</label>
          <input
  type="text"
  placeholder="Image URL"
  value={image}
  onChange={(e) => setImage(e.target.value)}
  className="form-control mb-2"
/>

        </div>
        <button type="submit" className="btn btn-success">Create</button>
      </form>
    </div>
  );
}

export default CreatePost;
