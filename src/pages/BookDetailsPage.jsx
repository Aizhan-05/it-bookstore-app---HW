import { useParams } from "react-router";
import { useEffect, useState } from "react";
import { RiLoader2Fill } from "react-icons/ri";

export default function BookDetailsPage() {
  const { isbn13 } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://api.itbook.store/1.0/books/${isbn13}`)
      .then(res => res.json())
      .then(data => {
        setBook(data);
        setLoading(false);
      });
  }, [isbn13]);

  if (loading) {
    return (
      <div className="container">
        <RiLoader2Fill className="spinner" />
      </div>
    );
  }

  if (!book || book.error !== "0") {
    return (
      <div className="container">
        <h1 className="title">Книга не найдена</h1>
      </div>
    );
  }

  return (
    <div className="container book-details">
      <div className="book-details__wrapper">
        <img className="book-details__image" src={book.image} alt={book.title} />

        <div className="book-details__info">
          <h1 className="book-details__title">{book.title}</h1>
          <p className="book-details__subtitle">{book.subtitle}</p>
          <p className="book-details__authors">
            <strong>Автор:</strong> {book.authors}
          </p>
          <p className="book-details__price">
            <strong>Цена:</strong> {book.price}
          </p>

          <a href={book.url} target="_blank" rel="noreferrer" className="btn book-details__btn">
            Перейти к покупке
          </a>
        </div>
      </div>
    </div>
  );
}
