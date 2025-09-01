import { useEffect, useState } from "react";
import { Link } from "react-router";
import { RiLoader2Fill } from "react-icons/ri";

export default function BooksPage() {
  const [books, setBooks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch("https://api.itbook.store/1.0/new")
      .then(res => res.json())
      .then(data => {
        setBooks(data.books);
        setIsLoading(false);
      });
  }, []);

  if (isLoading) {
    return (
      <div className="container">
        <RiLoader2Fill className="spinner" />
      </div>
    );
  }

  return (
    <div className="container">
      <h1 className="title">Новые книги</h1>
      <div className="book-list">
        {books.map(book => (
          <div key={book.isbn13} className="book-item">
            <Link to={`/books/${book.isbn13}`}>
              <img src={book.image} alt={book.title} />
              <div className="book-item-title">{book.title}</div>
              <div className="book-item-price">{book.price}</div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
