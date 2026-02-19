import { Link } from 'react-router-dom';
import { products, reviews } from '../data';
import { useMemo, useState } from 'react';

export default function HomePage() {
  const [day, setDay] = useState(90);
  const trackCount = useMemo(() => Math.round(day * 1.6), [day]);

  return (
    <main>
      <section className="hero section">
        <div className="container hero-grid">
          <div>
            <p className="badge">Соларографические камеры нового поколения</p>
            <h1>Вау-эффект для креатива и брендов: поймайте движение солнца в одном кадре</h1>
            <p className="lead">Для частных проектов, студий, ивентов и бизнеса по всей России.</p>
            <div className="cta-row">
              <Link className="btn btn-main" to="/catalog">Купить</Link>
              <Link className="btn btn-ghost" to="/contacts">Получить консультацию</Link>
            </div>
          </div>

          <div className="hero-widget card">
            <h3>Симулятор результата</h3>
            <label>
              Длительность экспозиции: <b>{day} дней</b>
              <input type="range" min="14" max="180" value={day} onChange={(e) => setDay(Number(e.target.value))} />
            </label>
            <p>Ожидаемое число световых треков: <span>{trackCount}</span></p>
            <div className="pulse" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Популярные модели</h2>
          <div className="grid cards-grid">
            {products.map((item) => (
              <article key={item.id} className="card product-card tilt">
                <img src={item.image} alt={item.name} loading="lazy" />
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <p className="price">{item.price.toLocaleString('ru-RU')} ₽</p>
                <Link className="btn btn-main" to={`/product/${item.id}`}>Подробнее</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container grid benefits">
          <article className="card"><h3>Премиум качество</h3><p>Антивандальный корпус, защита от влаги и морозов.</p></article>
          <article className="card"><h3>Поддержка в РФ</h3><p>Гарантия, документация, оперативный менеджер на связи.</p></article>
          <article className="card"><h3>B2B-подход</h3><p>Счета, закрывающие документы, пилоты под бренд-активации.</p></article>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Отзывы</h2>
          <div className="marquee">
            <div className="marquee-track">{reviews.concat(reviews).map((r, i) => <span key={i}>{r}</span>)}</div>
          </div>
        </div>
      </section>
    </main>
  );
}
