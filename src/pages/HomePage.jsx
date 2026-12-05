import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <main className="app-main">
      <section className="home-page">
        <h2>Учебный интернет-магазин на React</h2>
        <p>
          Это SPA-версия интернет-магазина, который раньше был сделан на HTML,
          CSS и JavaScript. Здесь можно посмотреть каталог, открыть страницу
          товара и оставить заявку.
        </p>

        <div className="home-page__actions">
          <Link className="button-link" to="/catalog">
            Перейти в каталог
          </Link>
          <Link className="button-link button-link--secondary" to="/order">
            Оставить заявку
          </Link>
        </div>
      </section>
    </main>
  );
}

export default HomePage;
