import React, { useEffect, useState } from "react";
import Loading from "../../components/Loading/Loading";
import { motion } from "framer-motion";
import { FaEnvelope, FaLock } from "react-icons/fa";
import Lottie from "lottie-react";
import loginAnimation from "../../Animation/loginAnimation.json";
import Login from "../../components/Login/Login";

const Contact = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Loading />;

  return (
    <div className="min-h-screen bg-base-200 flex flex-col justify-center items-center px-4 py-10">
      <title>Contact</title>
      <motion.h2
        className="text-3xl md:text-4xl font-semibold text-purple-400 mb-10 text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Contact / Login
      </motion.h2>

      {/* login */}
      <Login />
    </div>
  );
};

export default Contact;
