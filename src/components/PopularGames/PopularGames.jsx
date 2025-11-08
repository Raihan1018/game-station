import React, { useState, useContext } from "react";
import { useLoaderData, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { formatDownloads } from "../../lib/formatDownloads";
import SectionHeader from "../SectionHeader/SectionHeader";
import Loading from "../Loading/Loading";
import { AuthContext } from "../../context/AuthContext/AuthContext";
import toast from "react-hot-toast";

// Animation variants
const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.2,
      duration: 0.6,
      type: "spring",
      stiffness: 100,
    },
  }),
};

const PopularGames = () => {
  const gamesData = useLoaderData();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [loading, setLoading] = useState(false);

  const topGames = gamesData
    .sort((a, b) => parseFloat(b.ratings) - parseFloat(a.ratings))
    .slice(0, 3);

  const handleDetailsClick = (id) => {
    if (!user) {
      toast.error("You must login to view game details!");
      navigate("/login", { state: { from: `/all-games/details/${id}` } });
      return;
    }

    setLoading(true);
    setTimeout(() => {
      navigate(`/all-games/details/${id}`);
      setLoading(false);
    }, 500);
  };

  if (loading) return <Loading />;

  return (
    <div className="my-10">
      <SectionHeader className="uppercase my-3" title="Top 3 Games by Rating" />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
        {topGames.map((game, index) => (
          <motion.div
            key={game.id}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            custom={index}
            whileHover={{
              scale: 1.05,
              boxShadow: "0 0 20px rgba(34,197,94,0.4)",
            }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            <div className="shadow-lg rounded-lg overflow-hidden flex flex-col border border-x-green-400 border-y-purple-400 bg-base-200">
              <img
                src={game.coverPhoto}
                alt={game.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-4 flex flex-col flex-1">
                <div>
                  <h2 className="text-2xl font-bold mb-2">{game.title}</h2>
                  <p className="text-sm mb-2 text-gray-400">
                    Category: {game.category}
                  </p>
                  <p className="text-sm mb-1">
                    Rating:{" "}
                    <span className="font-semibold text-green-400">
                      {game.ratings}
                    </span>
                  </p>
                  <p>
                    Downloads:{" "}
                    <span className="font-semibold text-purple-400">
                      {formatDownloads(game.downloadsCount)}
                    </span>
                  </p>
                  <p className="text-sm mb-4">
                    Price:{" "}
                    <span className="font-semibold text-yellow-300">
                      {game.price}
                    </span>
                  </p>
                </div>
                <button
                  onClick={() => handleDetailsClick(game.id)}
                  className="bg-green-400 hover:bg-green-500 text-black font-medium px-6 py-2 rounded-lg mt-auto w-full transition-all duration-200"
                >
                  Details
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default PopularGames;
