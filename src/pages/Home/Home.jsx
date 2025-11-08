import { useLoaderData } from "react-router-dom";
import { useState, useEffect } from "react";
import Hero from "../../components/Hero/Hero";
import PopularGames from "../../components/PopularGames/PopularGames";
import Loading from "../../components/Loading/Loading";
import NewsLetter from "../../components/NewsLetter/NewsLetter";
import Event from "../Event/Event";
import Blogs from "../Blogs/Blogs";

const Home = () => {
  const data = useLoaderData();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 300);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Loading />;

  return (
    <div>
      <title>Home</title>
      <Hero />
      <PopularGames />
      <NewsLetter />
      {/* Pass limit=3 so only 3 events show */}
      <Event limit={3} games={data} />
      <Blogs limit={3} />
    </div>
  );
};

export default Home;
