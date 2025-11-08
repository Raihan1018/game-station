import React, { useState } from "react";
import { useParams, useLoaderData, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { formatDownloads } from "../../lib/formatDownloads";
import {
  FaStar,
  FaDownload,
  FaExternalLinkAlt,
  FaPlay,
  FaDiscord,
  FaRedditAlien,
} from "react-icons/fa";

const GameDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const games = useLoaderData();
  const game = games.find((g) => g.id === id);

  const [isPlaying, setIsPlaying] = useState(false);

  if (!game) {
    return (
      <motion.div
        className="flex justify-center items-center h-96"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <h2 className="text-2xl font-semibold text-error">Game not found!</h2>
      </motion.div>
    );
  }

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" },
    }),
  };

  const sectionFade = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-10">
      {/* Title */}
      <h3 className="text-center text-xl md:text-2xl lg:text-3xl text-green-300">
        Read more about{" "}
        <span className="text-purple-500 underline italic font-bold">
          {game.title}
        </span>
      </h3>

      {/* Video Player */}
      <div className="relative w-full h-64 md:h-96 rounded-2xl overflow-hidden shadow-lg bg-black">
        {!isPlaying && (
          <motion.button
            className="absolute inset-0 m-auto w-20 h-20 flex justify-center items-center rounded-full bg-green-500/80 text-white text-3xl hover:bg-green-400 transition-colors"
            onClick={() => setIsPlaying(true)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaPlay />
          </motion.button>
        )}
        {isPlaying && (
          <iframe
            className="w-full h-full"
            src={game.trailerLink.replace("watch?v=", "embed/") + "?autoplay=1"}
            title="Game Trailer"
            allowFullScreen
          ></iframe>
        )}
      </div>

      {/* Cover + Info */}
      <motion.div
        className="flex flex-col md:flex-row gap-8 bg-base-200 p-6 rounded-2xl shadow-xl border border-green-500/20 backdrop-blur-sm"
        initial="hidden"
        animate="visible"
        variants={sectionFade}
      >
        <motion.img
          src={game.coverPhoto}
          alt={game.title}
          className="w-full md:w-1/2 rounded-2xl object-cover shadow-lg"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        />
        <motion.div
          className="flex flex-col justify-between"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          custom={0.2}
        >
          <div>
            <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-green-400 to-purple-500 bg-clip-text text-transparent">
              {game.title}
            </h1>
            <p className="text-gray-400 italic mb-4">{game.category}</p>

            <div className="flex flex-wrap items-center gap-4 mb-4">
              <span className="badge badge-success p-3 text-sm flex items-center gap-1">
                <FaStar /> {game.ratings}
              </span>
              <span className="badge badge-info p-3 text-sm flex items-center gap-1">
                <FaDownload /> {formatDownloads(game.downloadsCount)} Downloads
              </span>
              <span className="badge badge-outline p-3 text-sm">
                {game.price}
              </span>
            </div>

            <p className="text-base text-gray-300 leading-relaxed mb-4">
              {game.description}
            </p>

            <div className="flex flex-wrap gap-3">
              <motion.a
                href={game.downloadLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-success flex items-center gap-2 hover:scale-105 transition-transform"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaDownload /> Download
              </motion.a>

              <motion.a
                href={game.trailerLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline flex items-center gap-2 hover:scale-105 transition-transform"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Watch Trailer <FaExternalLinkAlt />
              </motion.a>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Details & Requirements */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {/* Game Info */}
        <motion.div
          className="bg-base-200 p-6 rounded-2xl shadow-md border border-purple-500/20"
          variants={fadeUp}
          custom={0}
        >
          <h2 className="text-2xl font-semibold mb-4 border-b border-gray-600 pb-2">
            Game Information
          </h2>
          <ul className="space-y-2 text-gray-300">
            <li>
              <strong>Developer:</strong> {game.developer}
            </li>
            <li>
              <strong>Publisher:</strong> {game.publisher}
            </li>
            <li>
              <strong>Release Date:</strong> {game.releaseDate}
            </li>
            <li>
              <strong>Last Updated:</strong> {game.lastUpdated}
            </li>
            <li>
              <strong>Version:</strong> {game.updateVersion}
            </li>
            <li>
              <strong>Game Size:</strong> {game.gameSize}
            </li>
            <li>
              <strong>Age Rating:</strong> {game.ageRating}
            </li>
            <li>
              <strong>Modes:</strong> {game.modes.join(", ")}
            </li>
            <li>
              <strong>Multiplayer:</strong>{" "}
              {game.multiplayerSupport ? "Yes" : "No"}
            </li>
            <li>
              <strong>In-App Purchases:</strong>{" "}
              {game.inAppPurchases ? "Yes" : "No"}
            </li>
            <li>
              <strong>Tags:</strong> {game.tags.join(", ")}
            </li>
          </ul>
        </motion.div>

        {/* System Requirements */}
        <motion.div
          className="bg-base-200 p-6 rounded-2xl shadow-md border border-green-500/20"
          variants={fadeUp}
          custom={1}
        >
          <h2 className="text-2xl font-semibold mb-4 border-b border-gray-600 pb-2">
            System Requirements
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h3 className="font-semibold mb-2">Minimum</h3>
              <ul className="text-sm text-gray-300 space-y-1">
                <li>OS: {game.requirements.minimum.os}</li>
                <li>Processor: {game.requirements.minimum.processor}</li>
                <li>Memory: {game.requirements.minimum.memory}</li>
                <li>Graphics: {game.requirements.minimum.graphics}</li>
                <li>Storage: {game.requirements.minimum.storage}</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Recommended</h3>
              <ul className="text-sm text-gray-300 space-y-1">
                <li>OS: {game.requirements.recommended.os}</li>
                <li>Processor: {game.requirements.recommended.processor}</li>
                <li>Memory: {game.requirements.recommended.memory}</li>
                <li>Graphics: {game.requirements.recommended.graphics}</li>
                <li>Storage: {game.requirements.recommended.storage}</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Achievements */}
      <motion.div
        className="bg-base-200 p-6 rounded-2xl shadow-md border border-purple-500/20"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <h2 className="text-2xl font-semibold mb-4 border-b border-gray-600 pb-2">
          Achievements
        </h2>
        <div className="flex flex-wrap gap-2">
          {game.achievements.map((ach, idx) => (
            <motion.span
              key={idx}
              className="badge badge-outline hover:bg-green-400 hover:text-black transition-colors"
              whileHover={{ scale: 1.1 }}
            >
              {ach}
            </motion.span>
          ))}
        </div>
      </motion.div>

      {/* Languages */}
      <motion.div
        className="bg-base-200 p-6 rounded-2xl shadow-md border border-green-500/20"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <h2 className="text-2xl font-semibold mb-4 border-b border-gray-600 pb-2">
          Supported Languages
        </h2>
        <div className="flex flex-wrap gap-3">
          {game.languages.map((lang, idx) => (
            <motion.div
              key={idx}
              className="badge badge-neutral text-lg py-3 px-4 flex items-center gap-2 hover:bg-green-400 hover:text-black transition-all"
              whileHover={{ scale: 1.1 }}
            >
              <span>{lang.flag}</span> {lang.name}
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Reviews */}
      <motion.div
        className="bg-base-200 p-6 rounded-2xl shadow-md border border-purple-500/20"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <h2 className="text-2xl font-semibold mb-4 border-b border-gray-600 pb-2">
          Player Reviews
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {game.reviews.map((review, idx) => (
            <motion.div
              key={idx}
              className="p-4 border border-gray-700 rounded-xl bg-base-100"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              <div className="flex items-center gap-3 mb-2">
                <img
                  src={review.userImg}
                  alt={review.username}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold">{review.username}</p>
                  <p className="text-sm text-gray-400">⭐ {review.rating}</p>
                </div>
              </div>
              <p className="text-gray-300">{review.comment}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Last Event */}
      <motion.div
        className="bg-base-200 p-6 rounded-2xl shadow-md border border-green-500/20"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <h2 className="text-2xl font-semibold mb-4 border-b border-gray-600 pb-2">
          Last Event
        </h2>
        <p>
          <strong>{game.lastEvent.title}</strong> on {game.lastEvent.date} in{" "}
          {game.lastEvent.location.city}, {game.lastEvent.location.country}{" "}
          <span>{game.lastEvent.location.flag}</span>
        </p>
      </motion.div>

      {/* Community Links */}
      <motion.div
        className="bg-base-200 p-6 rounded-2xl shadow-md border border-purple-500/20 flex gap-3 flex-wrap"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {game.communityLinks.discord && (
          <a
            href={game.communityLinks.discord}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline flex items-center gap-2"
          >
            <FaDiscord /> Discord
          </a>
        )}
        {game.communityLinks.reddit && (
          <a
            href={game.communityLinks.reddit}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline flex items-center gap-2"
          >
            <FaRedditAlien /> Reddit
          </a>
        )}
        {game.communityLinks.x && (
          <a
            href={game.communityLinks.x}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline flex items-center gap-2"
          >
            X (Twitter)
          </a>
        )}
      </motion.div>

     
      <motion.div
        className="text-center mt-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <button
          onClick={() => navigate(-1)}
          className="btn bg-green-400 text-black hover:bg-green-300 hover:scale-105 transition-transform"
        >
          ← Back to All Games
        </button>
      </motion.div>
    </div>
  );
};

export default GameDetails;
