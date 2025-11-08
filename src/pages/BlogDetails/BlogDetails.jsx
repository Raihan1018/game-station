import React from "react";
import { useLoaderData, useParams } from "react-router-dom";

const BlogDetails = () => {
  const { id } = useParams();

  const blogs = useLoaderData();

  const blog = blogs.find((b) => b.id === id);
  if (!blog) return <div className="text-center py-10">Blog not found.</div>;

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <img
        src={blog.coverPhoto}
        alt={blog.title}
        className="w-full h-80 object-cover rounded-3xl mb-6"
      />
      <h2 className="text-3xl font-bold text-green-400 mb-4">{blog.title}</h2>
      <div className="flex items-center gap-3 mb-6">
        <img
          src={blog.authorImg}
          alt={blog.author}
          className="w-10 h-10 rounded-full"
        />
        <div>
          <p className="font-semibold">{blog.author}</p>
          <p className="text-sm text-gray-400">{blog.date}</p>
        </div>
      </div>
      <p className="text-gray-300 leading-relaxed text-lg mb-8">
        {blog.description}
      </p>
      <div className="flex gap-2 flex-wrap">
        {blog.tags.map((tag, i) => (
          <span key={i} className="badge badge-outline badge-success">
            #{tag}
          </span>
        ))}
      </div>
    </div>
  );
};

export default BlogDetails;
