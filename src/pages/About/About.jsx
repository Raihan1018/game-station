import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import toast, { Toaster } from "react-hot-toast";
import Loading from "../../components/Loading/Loading";

const AboutUs = () => {
  const [loading, setLoading] = useState(true);

  const handleClick = () => {
    toast.success(
      "Thanks for your interest! You will notify when we approve you 👏"
    );
  };

  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: (i = 1) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.2, duration: 0.6, ease: "easeOut" },
    }),
  };

  useEffect(() => {
    // Simulate page load
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);
  if (loading) return <Loading />;
  const textGradient =
    "bg-gradient-to-r from-green-400 via-purple-500 to-pink-500 bg-clip-text text-transparent";

  return (
    <motion.section
      className="relative bg-gray-900 text-white px-6 py-20 rounded-3xl shadow-xl overflow-hidden"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      {/* Toast container */}
      <Toaster position="top-right" reverseOrder={false} />

      {/* Decorative background */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-600/20 via-purple-600/10 to-pink-500/20 pointer-events-none -z-10 rounded-3xl"></div>

      <title>About Us</title>
      {/* Header */}
      <motion.h2
        className={`text-4xl md:text-5xl font-extrabold mb-6 ${textGradient} text-center`}
        variants={fadeInUp}
        custom={0.1}
      >
        About Us
      </motion.h2>

      {/* Subtitle */}
      <motion.p
        className="text-center text-gray-300 text-lg md:text-xl mb-10 max-w-3xl mx-auto"
        variants={fadeInUp}
        custom={0.2}
      >
        We are passionate about creating immersive gaming experiences and
        cutting-edge technology solutions. Our team of dedicated developers,
        designers, and strategists works tirelessly to bring you the best in
        gaming, AI, and software development.
      </motion.p>

      {/* Features / Points */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          {
            title: "Innovative Solutions",
            description:
              "We develop unique and forward-thinking applications that redefine user experiences.",
          },
          {
            title: "Community Driven",
            description:
              "Our projects are built with the community in mind, ensuring engagement and satisfaction.",
          },
          {
            title: "Cutting-Edge Technology",
            description:
              "Leveraging AI, ML, and modern web frameworks, we deliver futuristic and scalable solutions.",
          },
        ].map((item, idx) => (
          <motion.div
            key={idx}
            className="bg-base-200 p-6 rounded-2xl shadow-lg hover:shadow-2xl hover:scale-105 transition-transform border border-green-500/20"
            variants={fadeInUp}
            custom={0.3 + idx * 0.2}
          >
            <h3 className="text-2xl font-bold mb-2 text-green-400">
              {item.title}
            </h3>
            <p className="text-gray-300">{item.description}</p>
          </motion.div>
        ))}
      </div>

      {/* Call to Action */}
      <motion.div
        className="mt-12 text-center"
        variants={fadeInUp}
        custom={0.8}
      >
        <button
          onClick={handleClick}
          className="btn btn-primary btn-lg bg-gradient-to-r from-green-400 to-purple-500 text-black font-bold hover:scale-105 transition-transform px-3"
        >
          Join Our Community
        </button>
      </motion.div>
    </motion.section>
  );
};

export default AboutUs;
