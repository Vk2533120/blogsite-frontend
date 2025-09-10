import React from 'react';

const PostCard = ({ post }) => {
    return (
        <div className="bg-white rounded-lg shadow-md p-6 m-4 max-w-sm hover:shadow-xl transition-shadow duration-300 ease-in-out">
            <h2 className="text-xl font-bold mb-2 text-gray-800">{post.title}</h2>
            <p className="text-gray-600 text-sm mb-4">By: {post.author}</p>
            <p className="text-gray-700 line-clamp-3">{post.content}</p>
            <div className="mt-4 flex flex-wrap gap-2">
                {post.tags && post.tags.map(tag => (
                    <span key={tag} className="bg-indigo-100 text-indigo-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">
                        {tag}
                    </span>
                ))}
            </div>
            <a href={`/post/${post._id}`} className="inline-block mt-4 text-indigo-500 hover:text-indigo-700 font-semibold transition-colors duration-200">
                Read More &rarr;
            </a>
        </div>
    );
};

export default PostCard;
