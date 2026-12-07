import React from 'react';

const BOOKS = [
  {
    title: 'Patjhad',
    author: 'Manav Kaul',
    status: 'Read',
    note: 'Quiet, introspective Hindi prose woven around memory, solitude, and fleeting everyday moments.'
  },
  {
    title: 'White Nights',
    author: 'Fyodor Dostoevsky',
    status: 'Read',
    note: 'Four sleepless nights in St. Petersburg capturing longing, idealism, and brief human connection.'
  },
  {
    title: "Harry Potter and the Sorcerer's Stone",
    author: 'J.K. Rowling',
    status: 'Read',
    note: 'Where the wizarding world opens up—wonder, friendship, and classic storytelling.'
  },
  {
    title: 'Godaan',
    author: 'Munshi Premchand',
    status: 'Reading',
    note: 'A stark, deeply human portrait of rural North India, resilience, and dignity.'
  },
  {
    title: '1984',
    author: 'George Orwell',
    status: 'Reading',
    note: 'A chilling study of surveillance, engineered truth, and quiet resistance.'
  }
];

export function BooksSection() {
  const readingNow = BOOKS.filter((book) => book.status === 'Reading');
  const finished = BOOKS.filter((book) => book.status === 'Read');

  return (
    <article className="books-page">
      <section className="about-block">
        <h1 className="section-title">Books</h1>
        <p className="about-lead">
          Stories, classics, and quiet reading logs&mdash;finished and currently on my desk.
        </p>
      </section>

      <section className="about-block">
        <h2 className="section-title">Currently Reading</h2>
        <div className="books-list">
          {readingNow.map((book) => (
            <div key={book.title} className="book-card">
              <div className="book-card-head">
                <h3 className="book-title">{book.title}</h3>
                <span className="book-author">{book.author}</span>
              </div>
              <p className="book-note">{book.note}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="about-block">
        <h2 className="section-title">Read</h2>
        <div className="books-list">
          {finished.map((book) => (
            <div key={book.title} className="book-card">
              <div className="book-card-head">
                <h3 className="book-title">{book.title}</h3>
                <span className="book-author">{book.author}</span>
              </div>
              <p className="book-note">{book.note}</p>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}
export default BooksSection;
