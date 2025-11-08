import React, { useEffect, useState } from "react";
import { useLoaderData, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { format } from "date-fns";
import Loading from "../../components/Loading/Loading";

const Event = ({ limit, games: passedGames }) => {
  const [loading, setLoading] = useState(true);
  const games = passedGames || useLoaderData();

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

  const formatEventDate = (dateStr) => {
    const date = new Date(dateStr);
    const day = date.getDate();
    const daySuffix =
      day % 10 === 1 && day !== 11
        ? "st"
        : day % 10 === 2 && day !== 12
        ? "nd"
        : day % 10 === 3 && day !== 13
        ? "rd"
        : "th";
    return `${day}${daySuffix} ${format(date, "MMMM, yyyy")}`;
  };

  const gamesWithEvents = games.filter((game) => game.lastEvent);
  const displayedEvents = limit
    ? gamesWithEvents.slice(0, limit)
    : gamesWithEvents;

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 space-y-10">
      <title>Event</title>
      <motion.h2
        className="text-4xl font-bold text-center text-purple-500 mb-10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Gaming Events
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {displayedEvents.map((game, idx) => (
          <motion.div
            key={game.id}
            className="bg-base-200 p-6 rounded-3xl shadow-lg border border-green-500/20 hover:shadow-2xl hover:scale-105 transition-transform backdrop-blur-sm"
            variants={cardFadeUp}
            initial="hidden"
            animate="visible"
            custom={idx}
          >
            <h3 className="text-2xl font-bold mb-2 text-green-400">
              {game.title}
            </h3>
            <p className="text-gray-300 mb-4">
              {game.description.slice(0, 100)}...
            </p>

            <div className="bg-base-100 p-4 rounded-xl shadow-inner border border-purple-500/20">
              <h4 className="text-xl font-semibold mb-2">
                Event: {game.lastEvent.title}
              </h4>
              <p className="text-gray-300 mb-1">
                <strong>Date:</strong> {formatEventDate(game.lastEvent.date)}
              </p>
              <p className="text-gray-300 mb-1 flex items-center gap-2">
                <strong>Location:</strong> {game.lastEvent.location.city},{" "}
                {game.lastEvent.location.country} {game.lastEvent.location.flag}
              </p>
              {game.lastEvent.details && (
                <p className="text-gray-400 mt-2">{game.lastEvent.details}</p>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Only show "See All" button if limit is applied */}
      {limit && (
        <div className="text-center mt-10">
          <Link
            to="/events"
            className="btn btn-outline btn-success px-6 py-3 rounded-xl hover:bg-green-500 hover:text-white transition"
          >
            See All Events
          </Link>
        </div>
      )}
    </div>
  );
};

export default Event;
