import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { OMDB_API_KEY, OMDB_BASE_URL } from '../config';

const TRENDING_IMDB_IDS = [
  'tt3896198', // Guardians of the Galaxy Vol. 2
  'tt0848228', // The Avengers
  'tt1375666', // Inception
  'tt4154796', // Avengers: Endgame
  'tt0903747', // Breaking Bad
  'tt0944947', // Game of Thrones
];

const Trending = () => {
  const [items, setItems] = useState([]);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTrending = async () => {
      try {
        const responses = await Promise.all(
          TRENDING_IMDB_IDS.map((id) =>
            fetch(`${OMDB_BASE_URL}/?i=${id}&plot=short&apikey=${OMDB_API_KEY}`)
          )
        );

        const jsonData = await Promise.all(responses.map((res) => res.json()));
        const validItems = jsonData.filter((item) => item.Response === 'True');

        if (validItems.length === 0) {
          throw new Error('No trending data from OMDb');
        }

        setItems(validItems);
        setError(null);
      } catch (err) {
        console.error(err);
        setError('Unable to fetch trending data from OMDb.');
      }
    };
    fetchTrending();
  }, []);

  if (error) {
    return (
      <div className="glass-card p-5">
        <h2 className="mb-2 text-xl font-semibold text-slate-50">
          Trending Today
        </h2>
        <p className="text-sm text-slate-400">{error}</p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="glass-card p-5">
        <h2 className="mb-2 text-xl font-semibold text-slate-50">
          Trending Today
        </h2>
        <p className="text-sm text-slate-400">Loading trending titles…</p>
      </div>
    );
  }

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-slate-50">
          Trending Today
        </h2>
        <p className="text-xs text-slate-400">
          Movies &amp; TV shows popular right now
        </p>
      </div>
      <div className="cards-grid">
        {items.map((item) => {
          const title = item.Title;
          const mediaType = item.Type; // movie or series
          const id = item.imdbID;
          return (
            <button
              key={id}
              type="button"
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 text-left shadow-md shadow-black/40 transition hover:-translate-y-1 hover:border-blue-500/70 hover:shadow-blue-500/30"
              onClick={() =>
                navigate(`/details/${mediaType}/${id}`, {
                  state: { item },
                })
              }
            >
              <div className="relative w-full overflow-hidden pt-[150%]">
                <img
                  src={
                    item.Poster && item.Poster !== 'N/A'
                      ? item.Poster
                      : 'https://via.placeholder.com/300x450?text=No+Image'
                  }
                  alt={title}
                  className="absolute inset-0 h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/30 to-transparent opacity-90" />
              </div>
              <div className="flex flex-1 flex-col px-3 pb-3 pt-2">
                <p className="line-clamp-2 text-xs font-semibold text-slate-50">
                  {title}
                </p>
                <span className="mt-1 text-[10px] uppercase tracking-wide text-slate-400">
                  {mediaType}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default Trending;
