import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const PostDetailsPage = () => {
    const { id } = useParams();
    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchPost = async () => {
            try {
                const response = await axios.get(`http://localhost:5000/api/posts/${id}`);
                setPost(response.data);
                setLoading(false);
            } catch (err) {
                console.error("Error fetching post:", err);
                setError("Failed to fetch post. It might not exist.");
                setLoading(false);
            }
        };

        fetchPost();
    }, [id]);

    if (loading) {
        return <div className="text-center text-gray-600 py-8">Loading post details...</div>;
    }

    if (error) {
        return <div className="text-center text-red-500 py-8">{error}</div>;
    }

    if (!post) {
        return <div className="text-center text-gray-500 py-8">Post not found.</div>;
    }

    return (
        <div className="container mx-auto p-8 max-w-4xl bg-white rounded-lg shadow-lg my-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-2">{post.title}</h1>
            <p className="text-gray-600 text-sm mb-6">By: {post.author} on {new Date(post.createdAt).toLocaleDateString()}</p>
            <div className="prose max-w-none text-gray-700">
                <p>{post.content}</p>
            </div>
            {post.tags && post.tags.length > 0 && (
                <div className="mt-8 flex flex-wrap gap-2">
                    {post.tags.map(tag => (
                        <span key={tag} className="bg-indigo-100 text-indigo-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">
                            {tag}
                        </span>
                    ))}
                </div>
            )}
        </div>
    );
};

export default PostDetailsPage;
