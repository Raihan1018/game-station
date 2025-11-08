import React, { useEffect, useState, useContext } from "react";
import { motion } from "framer-motion";
import { useLoaderData, useNavigate, Link } from "react-router-dom";
import Loading from "../../components/Loading/Loading";
import { AuthContext } from "../../context/AuthContext/AuthContext";

const Blogs = ({ limit }) => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const loaded = useLoaderData();
  const [loading, setLoading] = useState(true);

  const blogs = Array.isArray(loaded) ? loaded : fallbackBlogs;

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 450);
    return () => clearTimeout(t);
  }, []);

  if (loading) return <Loading />;

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: (i = 1) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.12, duration: 0.55, ease: "easeOut" },
    }),
  };

  const handleReadMore = (blogId) => {
    if (!user) {
      navigate("/login", { state: { from: `/blogs/${blogId}` } });
      return;
    }
    navigate(`/blog-details/${blogId}`);
  };

  const displayed = limit ? blogs.slice(0, limit) : blogs;

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-12">
      <motion.h2
        className="text-4xl font-extrabold text-center text-green-400 mb-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        Gaming Blogs
      </motion.h2>
      <title>Blogs</title>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {displayed.map((blog, idx) => {
          const previewText = (blog.description || blog.excerpt || "")
            .slice(0, 140)
            .trim();

          return (
            <motion.article
              key={blog.id}
              className="bg-base-200 rounded-3xl shadow-xl overflow-hidden border border-green-500/20 flex flex-col transition-transform hover:scale-105 hover:shadow-2xl"
              custom={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <img
                src={blog.coverPhoto}
                alt={blog.title}
                className="w-full h-48 object-cover"
              />

              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-2xl font-bold mb-2 text-green-400">
                  {blog.title}
                </h3>

                <p className="text-gray-300 mb-4">
                  {previewText}
                  {(blog.description || blog.excerpt).length > 140 ? "..." : ""}
                </p>

                <div className="flex justify-center mb-4">
                  <button
                    onClick={() => handleReadMore(blog.id)}
                    className="btn btn-outline btn-success px-4 rounded-lg hover:bg-green-500 hover:text-white transition-all"
                    aria-label={`Read more about ${blog.title}`}
                  >
                    Read More
                  </button>
                </div>

                <div className="flex items-center justify-between mt-auto pt-4 border-t border-base-300">
                  <div className="flex items-center gap-3">
                    <img
                      src={blog.authorImg}
                      alt={blog.author}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                      <p className="text-sm font-semibold">{blog.author}</p>
                      <p className="text-xs text-gray-400">
                        {new Date(blog.date).toLocaleDateString("en-GB", {
                          day: "2-digit",
                          month: "long",
                          year: "numeric",
                        })}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-1 flex-wrap justify-end">
                    {Array.isArray(blog.tags) &&
                      blog.tags.map((tag, i) => (
                        <span
                          key={i}
                          className="badge badge-outline badge-sm text-xs hover:bg-green-400 hover:text-black transition-all"
                        >
                          {tag}
                        </span>
                      ))}
                  </div>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      {limit && (
        <motion.div
          className="text-center mt-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <Link
            to="/blogs"
            className="btn btn-outline btn-success px-6 py-3 rounded-xl hover:bg-green-500 hover:text-white transition"
          >
            See All Blogs
          </Link>
        </motion.div>
      )}
    </div>
  );
};

export default Blogs;
