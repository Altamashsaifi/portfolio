import React from 'react';
import { IconArrowUpRight } from './Icons';

const MOVIES = [
  {
    title: 'Into the Wild',
    year: '2007',
    rating: '★★★★★',
    link: 'https://letterboxd.com/another_me/film/into-the-wild/'
  },
  {
    title: 'Tenet',
    year: '2020',
    rating: '★★★★½',
    link: 'https://letterboxd.com/another_me/film/tenet/'
  },
  {
    title: 'Drishyam',
    year: '2015',
    rating: '★★★★½',
    link: 'https://letterboxd.com/another_me/film/drishyam-2015/'
  },
  {
    title: 'Crazy, Stupid, Love.',
    year: '2011',
    rating: '★★★★',
    link: 'https://letterboxd.com/another_me/film/crazy-stupid-love/'
  },
  {
    title: 'Kingsman: The Secret Service',
    year: '2014',
    rating: '★★★★',
    link: 'https://letterboxd.com/another_me/film/kingsman-the-secret-service/'
  },
  {
    title: 'The Menu',
    year: '2022',
    rating: '★★★',
    link: 'https://letterboxd.com/another_me/film/the-menu-2022/'
  }
];

export function MoviesSection() {
  return (
    <article className="books-page">
      <section className="about-block">
        <h1 className="section-title">Movies</h1>
        <p className="about-lead">
          A few films recently watched and rated on my Letterboxd diary.
        </p>
      </section>

      <section className="about-block">
        <h2 className="section-title">Recently Logged</h2>
        <div className="books-list">
          {MOVIES.map((movie) => (
            <a
              key={movie.title}
              href={movie.link}
              target="_blank"
              rel="noopener noreferrer"
              className="book-card movie-card"
            >
              <div className="movie-card-row">
                <div className="movie-info">
                  <h3 className="book-title">{movie.title}</h3>
                  <span className="book-author">{movie.year}</span>
                </div>
                <span className="movie-rating" aria-label={`Rated ${movie.rating}`}>
                  {movie.rating}
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      <div className="letterboxd-more-wrap">
        <a
          href="https://letterboxd.com/another_me/"
          target="_blank"
          rel="noopener noreferrer"
          className="letterboxd-more-link"
        >
          <span>More on Letterboxd</span>
          <IconArrowUpRight size={14} />
        </a>
      </div>
    </article>
  );
}
export default MoviesSection;
