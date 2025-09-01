import { Link } from "react-router";

export default function HomePage() {
  return (
    <>
      <div className="container">
        <h1 className="title">Добро пожаловать в IT Book Store</h1>
        <p className="text">
          Здесь вы найдете лучшие книги по программированию, разработке, DevOps и другим
          IT-направлениям. Информация поступает из открытого API — актуальные данные, цены, описания
          и ссылки на покупку.
        </p>
        <Link to="/books" className="btn">
          Перейти к книгам
        </Link>
      </div>

      <section className="about-section">
        <div className="container">
          <h2 className="title">О проекте</h2>
          <p className="text">
            Этот сайт разработан в рамках учебного курса по веб-разработке с использованием React.
            Здесь реализованы:
          </p>
          <ul className="about-list">
            <li>
              ✔️ Маршрутизация с помощью <strong>React Router</strong>
            </li>
            <li>
              ✔️ Получение данных с сервера через <strong>Fetch</strong> и{" "}
              <strong>useEffect</strong>
            </li>
            <li>
              ✔️ Динамические страницы книг с использованием <strong>useParams</strong>
            </li>
            <li>
              ✔️ Работа с API:{" "}
              <a href="https://api.itbook.store/" target="_blank" rel="noreferrer">
                IT Book Store API
              </a>
            </li>
          </ul>
          <p className="text">
            Проект предназначен для демонстрации навыков работы с React, создания компонентов,
            управления состоянием и работы с внешними данными.
          </p>
        </div>
      </section>
    </>
  );
}
