import React from "react";
import { useLoaderData, useLocation, Link } from "react-router-dom";
import { formatDownloads } from "../../lib/formatDownloads";

const SearchResults = () => {
  const games = useLoaderData(); 
  const location = useLocation();

  // Get search query from URL
  const params = new URLSearchParams(location.search);
  const query = params.get("query")?.toLowerCase() || "";

  // Filter games
  const filteredGames = games.filter(
    (game) =>
      game.title.toLowerCase().includes(query) ||
      game.category.toLowerCase().includes(query)
  );

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Search Results for "{query}"</h2>

      {filteredGames.length === 0 && <p>No games found.</p>}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredGames.map((game) => (
          <div
            key={game.id}
            className="border p-4 rounded-lg shadow hover:scale-105 transition"
          >
            <img
              src={game.coverPhoto}
              alt={game.title}
              className="w-full h-48 object-cover"
            />
            <h3 className="text-xl font-bold mt-2">{game.title}</h3>
            <p>Category: {game.category}</p>
            <p>
              Downloads:{" "}
              <span className="font-semibold text-purple-400">
                {formatDownloads(game.downloadsCount)}
              </span>
            </p>
            <Link
              to={`/all-games/details/${game.id}`}
              className="bg-green-400 text-black px-4 py-2 rounded-lg mt-2 inline-block hover:bg-green-300"
            >
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SearchResults;
