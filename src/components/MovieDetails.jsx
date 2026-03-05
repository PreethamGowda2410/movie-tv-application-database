import React, { useEffect, useState } from 'react';
import { useLocation, useParams, useNavigate } from 'react-router-dom';
import { OMDB_API_KEY, OMDB_BASE_URL } from '../config';

const MovieDetails = () => {
  const { id, mediaType } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [item, setItem] = useState(location.state?.item || null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDetails = async () => {
      // If we already have the item from navigation state, don't hit the API again
      if (location.state?.item) {
        return;
      }

      try {
        const res = await fetch(
          `${OMDB_BASE_URL}/?i=${id}&plot=full&apikey=${OMDB_API_KEY}`
        );
        const data = await res.json();

        if (data.Response !== 'True') {
          throw new Error(data.Error || 'Failed to load details');
        }

        setItem(data);
      } catch (err) {
        console.error(err);
          setError('Could not fetch details.');
      }
    };
    fetchDetails();
  }, [id, mediaType, location.state]);

  if (error) {
    return (
      <div className="app-gradient">
        <div className="page-container">
          <button
            type="button"
            className="secondary-btn w-max"
            onClick={() => navigate(-1)}
          >
            ← Back
          </button>
          <div className="glass-card p-6">
            <p className="text-sm text-slate-200">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  if (!item) {
    return (
      <div className="app-gradient">
        <div className="page-container">
          <p className="text-sm text-slate-300">Loading details…</p>
        </div>
      </div>
    );
  }

  const title = item.Title;
  const releaseDate = item.Released;
  const genres = item.Genre;
  const rating = item.imdbRating;
  const overview = item.Plot;

  return (
    <div className="app-gradient">
      <div className="page-container">
        <button
          type="button"
          className="secondary-btn w-max"
          onClick={() => navigate(-1)}
        >
          ← Back
        </button>

        <div className="glass-card grid gap-8 p-6 md:grid-cols-[minmax(0,260px)_1fr] md:p-8">
          <div className="relative overflow-hidden rounded-2xl border border-slate-700/70 shadow-xl shadow-black/50">
            <img
              src={
                item.Poster && item.Poster !== 'N/A'
                  ? item.Poster
                  : 'https://via.placeholder.com/300x450?text=No+Image'
              }
              alt={title}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-col gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="text-3xl font-extrabold tracking-tight text-slate-50">
                  {title}
                </h2>
                {rating && rating !== 'N/A' && (
                  <span className="rating-badge text-xs">
                    ⭐ {rating}
                  </span>
                )}
              </div>
              <div className="mt-2 flex flex-wrap gap-2 text-xs text-slate-300">
                {releaseDate && (
                  <span className="pill-badge">
                    Release:{' '}
                    <span className="ml-1 font-semibold text-slate-100">
                      {releaseDate}
                    </span>
                  </span>
                )}
                {mediaType && (
                  <span className="pill-badge capitalize">
                    Type:{' '}
                    <span className="ml-1 font-semibold text-slate-100">
                      {mediaType}
                    </span>
                  </span>
                )}
              </div>
            </div>

            {overview && (
              <div>
                <h3 className="mb-1 text-sm font-semibold uppercase tracking-wide text-slate-300">
                  Overview
                </h3>
                <p className="text-sm leading-relaxed text-slate-200">
                  {overview}
                </p>
              </div>
            )}

            {genres && (
              <div>
                <h3 className="mb-1 text-sm font-semibold uppercase tracking-wide text-slate-300">
                  Genres
                </h3>
                <p className="text-sm text-slate-200">{genres}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
