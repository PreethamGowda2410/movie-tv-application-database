// Local mock data used when external APIs are not reachable

export const MOCK_TRENDING = [
  {
    id: 1,
    title: 'Inception',
    media_type: 'movie',
    overview: 'A thief who steals corporate secrets through dream-sharing technology.',
    vote_average: 8.8,
    release_date: '2010-07-16',
    genres: [{ name: 'Action' }, { name: 'Sci-Fi' }],
    poster_path: null,
  },
  {
    id: 2,
    title: 'Breaking Bad',
    name: 'Breaking Bad',
    media_type: 'tv',
    overview:
      'A high school chemistry teacher turned methamphetamine producer navigates the criminal underworld.',
    vote_average: 9.5,
    first_air_date: '2008-01-20',
    genres: [{ name: 'Crime' }, { name: 'Drama' }],
    poster_path: null,
  },
  {
    id: 3,
    title: 'Interstellar',
    media_type: 'movie',
    overview:
      'Explorers travel through a wormhole in space in an attempt to ensure humanity’s survival.',
    vote_average: 8.6,
    release_date: '2014-11-07',
    genres: [{ name: 'Adventure' }, { name: 'Drama' }],
    poster_path: null,
  },
];

