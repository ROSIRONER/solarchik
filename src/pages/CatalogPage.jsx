import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data';

export default function CatalogPage() {
  const [price, setPrice] = useState('all');
  const [projection, setProjection] = useState('all');

  const filtered = useMemo(() => products.filter((p) => {
    const pricePass = price === 'all' || (price === 'low' ? p.price < 7000 : price === 'mid' ? p.price <= 15000 : p.price > 15000);
    const projectionPass = projection === 'all' || p.projection === projection;
    return pricePass && projectionPass;
  }), [price, projection]);

  return (
    <main className="section">
      <div className="container">
        <h1>Каталог</h1>
        <div className="filters card">
          <label>Цена
            <select value={price} onChange={(e) => setPrice(e.target.value)}>
              <option value="all">Любая</option>
              <option value="low">до 7 000 ₽</option>
              <option value="mid">7 000–15 000 ₽</option>
              <option value="high">от 15 000 ₽</option>
            </select>
          </label>
          <label>Размер проекции
            <select value={projection} onChange={(e) => setProjection(e.target.value)}>
              <option value="all">Любой</option>
              <option value="Малый">Малый</option>
              <option value="Средний">Средний</option>
              <option value="Большой">Большой</option>
            </select>
          </label>
        </div>

        <div className="grid cards-grid">
          {filtered.map((item) => (
            <article key={item.id} className="card product-card">
              <img src={item.image} alt={item.name} loading="lazy" />
              <h3>{item.name}</h3>
              <p>{item.description}</p>
              <p>Экспозиция: {item.exposure}</p>
              <p className="price">{item.price.toLocaleString('ru-RU')} ₽</p>
              <div className="cta-row">
                <Link className="btn btn-main" to={`/product/${item.id}`}>Купить</Link>
                <Link className="btn btn-ghost" to="/contacts">Задать вопрос</Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
