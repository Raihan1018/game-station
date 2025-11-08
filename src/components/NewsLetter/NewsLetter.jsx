import React, { useState } from "react";
import { motion } from "framer-motion";
import toast, { Toaster } from "react-hot-toast";
import Lottie from "lottie-react";
import HeroAnimation from "../../Animation/heroAnimation.json";

const NewsLetter = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim()) {
      toast.error("Please provide your email!");
      return;
    }

    toast.success("Thank you for subscribing!");
    setEmail("");
  };

  return (
    <section className="py-12">
      <Toaster position="top-right" />

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-10"
      >
        {/* Animation Section */}
        <div className="flex-1">
          <Lottie animationData={HeroAnimation} loop={true} />
        </div>

        {/*  Newsletter  */}
        <div className="flex-1 text-center lg:text-left">
          <h2 className="text-3xl font-bold sm:text-4xl text-green-400">
            Stay Updated with <span className="text-white">Game Station</span>
          </h2>

          <p className="mt-4 text-gray-300 text-lg">
            Subscribe to our newsletter and never miss the latest game releases,
            tips, and community updates. Join thousands of gamers who stay in
            the loop!
          </p>

          {/*  Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mt-6 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start"
          >
            <input
              type="email"
              id="Email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-12 flex-1 rounded-md border border-green-400 bg-gray-800 text-white px-4 shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-400 py-4"
            />

            <button
              type="submit"
              className="h-12 rounded-md border border-green-400 bg-green-500 px-8 text-sm font-semibold text-white hover:bg-transparent hover:text-green-400 transition-all duration-200"
            >
              Subscribe
            </button>
          </motion.form>
        </div>
      </motion.div>
    </section>
  );
};

export default NewsLetter;
