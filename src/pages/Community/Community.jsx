import React, { useEffect, useState } from "react";
import { useLoaderData } from "react-router-dom";
import { motion } from "framer-motion";
import { FaDiscord, FaReddit, FaTwitter } from "react-icons/fa";
import Loading from "../../components/Loading/Loading";

const Community = () => {
  const [loading, setLoading] = useState(true);
  const games = useLoaderData(); 

  // Card animation variant
  const cardFadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" },
    }),
  };

  useEffect(() => {
    
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);
  if (loading) return <Loading />;

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 space-y-10">
      <title>Community</title>
      <motion.h2
        className="text-4xl font-bold text-center text-purple-500 mb-10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Gaming Community Links
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {games.map((game, idx) => (
          <motion.div
            key={game.id}
            className="bg-base-200 p-6 rounded-3xl shadow-lg border border-green-500/20 hover:shadow-2xl hover:scale-105 transition-transform backdrop-blur-sm"
            variants={cardFadeUp}
            initial="hidden"
            animate="visible"
            custom={idx}
          >
            <h3 className="text-2xl font-bold mb-4 text-green-400">
              {game.title}
            </h3>
            <p className="text-gray-300 mb-4">
              {game.description.slice(0, 100)}...
            </p>
            <div className="flex flex-col gap-3">
              {game.communityLinks.discord && (
                <a
                  href={game.communityLinks.discord}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-success flex items-center gap-2 hover:scale-105 transition-transform"
                >
                  <FaDiscord /> Discord
                </a>
              )}
              {game.communityLinks.reddit && (
                <a
                  href={game.communityLinks.reddit}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-warning flex items-center gap-2 hover:scale-105 transition-transform"
                >
                  <FaReddit /> Reddit
                </a>
              )}
              {game.communityLinks.x && (
                <a
                  href={game.communityLinks.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-info flex items-center gap-2 hover:scale-105 transition-transform"
                >
                  <FaTwitter /> X / Twitter
                </a>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Community;
