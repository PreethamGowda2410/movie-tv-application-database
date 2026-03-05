# Movie / TV Show Database App

This is a React application that allows authenticated users to browse trending movies and TV shows, search for content, and view details using The Movie Database (TMDB) API. Authentication is handled via JWT tokens provided by the CCBP learning portal API.

## Features

- JWT-based login/logout
- Protected routes (only logged-in users can access the dashboard)
- Display of trending movies/TV shows
- Search functionality for movies and TV shows
- Details page with overview, rating, genres, and release date

## Getting Started

1. **Clone the repository** and `cd` into the project folder.
2. **Install dependencies**:
   ```bash
   npm install
   # or yarn
   ```
3. **Add your TMDB API key** in `src/config.js` (replace `<YOUR_API_KEY_HERE>`).
4. **Start the development server**:
   ```bash
   npm start
   ```
5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Tech Stack

- React 18
- React Router v6
- Tailwind CSS for styling (replaced previous inline/CSS)

## Notes

- The login endpoint (`https://apis.ccbp.in/login`) accepts any username/password pair for demo purposes, but in production you would authenticate against a real backend.
- Make sure you handle API rate limits and provide proper error handling for a production-ready app.

## Future Enhancements

- Add pagination/infinite scroll for trending and search results
- Save user favorites/watchlist
- Display trailers using YouTube or TMDB videos
- Filter by genre or rating
- Use Tailwind CSS or styled-components for more robust styling
