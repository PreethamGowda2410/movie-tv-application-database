import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { OMDB_API_KEY, OMDB_BASE_URL } from '../config';

const Search = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const res = await fetch(
        `${OMDB_BASE_URL}/?s=${encodeURIComponent(query)}&apikey=${OMDB_API_KEY}`
      );
      const data = await res.json();

      if (data.Response === 'True') {
        setResults(data.Search || []);
        setError(null);
      } else {
        setResults([]);
        setError(data.Error || 'No results found.');
      }
    } catch (err) {
      console.error(err);
      setError('Error performing search.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="glass-card flex flex-col gap-3 p-4 md:flex-row md:items-center md:gap-4">
        <div className="flex-1">
          <form onSubmit={handleSearch} className="flex gap-2">
            <div className="relative flex-1">
              <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-slate-500">
                🔍
              </span>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search movies or TV shows"
                className="w-full rounded-full border border-slate-700 bg-slate-950/60 py-2.5 pl-9 pr-3 text-sm text-slate-100 shadow-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-500/60"
              />
            </div>
            <button type="submit" className="primary-btn whitespace-nowrap">
              Search
            </button>
          </form>

          {loading && (
            <p className="mt-2 text-xs text-slate-400">Searching…</p>
          )}
          {error && (
            <p className="mt-2 text-xs text-red-300">
              {error}
            </p>
          )}
        </div>
      </div>

      {results.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-300">
            Search Results
          </h2>
          <div className="cards-grid">
            {results.map((item) => {
              const title = item.Title;
              const mediaType = item.Type;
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
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent opacity-80 group-hover:opacity-90" />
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
        </div>
      )}

      {results.length === 0 && !loading && query && (
        <p className="text-sm text-slate-400">No results found.</p>
      )}
    </div>
  );
};

export default Search;
