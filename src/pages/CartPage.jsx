import { Link } from 'react-router-dom';

function CartPage() {
  return (
    <main className="app-main">
      <section className="cart-page">
        <h2>Корзина</h2>
        <p>Пока это заготовка. Полная корзина будет сделана в КР №5.</p>
        <Link className="button-link" to="/catalog">
          Вернуться в каталог
        </Link>
      </section>
    </main>
  );
}

export default CartPage;
