import { Link } from "react-router";

export default function Header() {
  return (
    <header className="header">
      <div className="container">
        <nav className="nav">
          <Link to="/" className="link">
            Главная
          </Link>
          <Link to="/books" className="link">
            Список книг
          </Link>
          <Link to="/contact" className="link">
            Контакты
          </Link>
        </nav>
      </div>
    </header>
  );
}
