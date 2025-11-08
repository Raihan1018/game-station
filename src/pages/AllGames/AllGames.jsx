import React, { useEffect, useState, useContext } from "react";
import { useLoaderData, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { formatDownloads } from "../../lib/formatDownloads";
import SectionHeader from "../../components/SectionHeader/SectionHeader";
import Loading from "../../components/Loading/Loading";
import { AuthContext } from "../../context/AuthContext/AuthContext";
import toast from "react-hot-toast";

const AllGames = () => {
  const games = useLoaderData();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [loading, setLoading] = useState(true);

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" },
    }),
  };

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const handleDetailsClick = (id) => {
    if (!user) {
      toast.error("You must login to view game details!");
      navigate("/login", { state: { from: `/all-games/details/${id}` } });
      return;
    }

    setLoading(true);
    setTimeout(() => {
      navigate(`/all-games/details/${id}`);
    }, 500);
  };

  if (loading) return <Loading />;

  return (
    <div className="p-6">
      <title>All Games</title>
      <SectionHeader
        title={"All Games"}
        className="text-center uppercase underline italic pb-5 text-purple-500"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {games.map((game, index) => (
          <motion.div
            key={game.id}
            className="shadow-lg rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300 border border-green-300"
            custom={index}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={cardVariants}
          >
            <img
              src={game.coverPhoto}
              alt={game.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-4 space-y-3">
              <h2 className="text-xl font-bold">{game.title}</h2>
              <p className="text-sm">Category: {game.category}</p>
              <p className="text-sm">
                Rating: <span className="font-semibold">{game.ratings}</span>
              </p>
              <p className="text-sm">
                Downloads: {formatDownloads(game.downloadsCount)}
              </p>
              <p className="text-sm">
                Price: <span className="font-semibold">{game.price}</span>
              </p>

              <button
                onClick={() => handleDetailsClick(game.id)}
                className="bg-green-400 text-black px-4 py-2 rounded-lg block mt-2 w-full hover:bg-green-300"
              >
                View Details
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default AllGames;
