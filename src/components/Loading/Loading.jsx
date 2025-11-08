import React from "react";
import { motion } from "framer-motion";

const Loading = () => {
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-black bg-opacity-60 backdrop-blur-sm z-50">
      {/* Spinner */}
      <motion.div
        className="w-16 h-16 border-4 border-t-green-400 border-gray-200 rounded-full"
        animate={{ rotate: 360 }}
        transition={{
          repeat: Infinity,
          duration: 1,
          ease: "linear",
        }}
      />

      {/* Text */}
      <motion.p
        className="mt-4 text-green-300 text-lg font-semibold"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          repeat: Infinity,
          duration: 1.2,
          repeatType: "reverse",
        }}
      >
        Loading...
      </motion.p>
    </div>
  );
};

export default Loading;
