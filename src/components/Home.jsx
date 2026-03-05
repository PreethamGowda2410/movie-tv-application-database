import React from 'react';
import { useNavigate } from 'react-router-dom';
import Search from './Search';
import Trending from './Trending';

const Home = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('jwt_token');
    navigate('/login');
  };

  return (
    <div className="app-gradient">
      <main className="page-container">
        <header className="flex flex-col gap-4 border-b border-slate-800/80 pb-5 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-blue-400/80">
              Dashboard
            </p>
            <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-slate-50 md:text-4xl">
              Movie / TV Database
            </h1>
            <p className="mt-2 max-w-xl text-sm text-slate-300">
              Browse trending titles, search for your favourites, and dive into rich
              details — all in one beautiful dashboard.
            </p>
          </div>

          <div className="flex items-center justify-between gap-3 md:justify-end">
            <span className="hidden text-xs text-slate-400 md:inline">
              Logged in
            </span>
            <button
              onClick={handleLogout}
              className="secondary-btn border-red-500/70 text-red-200 hover:bg-red-500/10"
            >
              Logout
            </button>
          </div>
        </header>

        <section>
          <Search />
        </section>

        <section>
          <Trending />
        </section>
      </main>
    </div>
  );
};

export default Home;
