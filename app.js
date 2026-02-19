import React, { useMemo, useState } from 'https://esm.sh/react@18.3.1';
import { createRoot } from 'https://esm.sh/react-dom@18.3.1/client';

const products = [
  { id: 'mini', name: 'Solar Mini', price: 4900, projection: 'Малый', type: 'B2C', exposure: 60, img: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=80' },
  { id: 'pro', name: 'Solar Pro', price: 9900, projection: 'Средний', type: 'Студии', exposure: 120, img: 'https://images.unsplash.com/photo-1516726817505-f5ed825624d8?auto=format&fit=crop&w=1200&q=80' },
  { id: 'event', name: 'Solar Event Kit', price: 24500, projection: 'Большой', type: 'B2B / Ивенты', exposure: 180, img: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1200&q=80' },
];

function App() {
  const [page, setPage] = useState('home');
  const [priceFilter, setPriceFilter] = useState('all');
  const [projection, setProjection] = useState('all');
  const [days, setDays] = useState(90);
  const [picked, setPicked] = useState(products[1]);

  const tracks = Math.round(days * 1.7);
  const filtered = useMemo(() => products.filter((p) => {
    const pricePass = priceFilter === 'all' || (priceFilter === 'low' ? p.price < 7000 : priceFilter === 'mid' ? p.price <= 15000 : p.price > 15000);
    const projectionPass = projection === 'all' || p.projection === projection;
    return pricePass && projectionPass;
  }), [priceFilter, projection]);

  return (
    <>
      <header className="header glass">
        <div className="container nav-wrap">
          <a className="logo" href="#" onClick={() => setPage('home')}>SolarChik</a>
          <nav className="nav">
            <button onClick={() => setPage('home')}>Главная</button>
            <button onClick={() => setPage('catalog')}>Каталог</button>
            <button onClick={() => setPage('tech')}>О технологии</button>
            <button onClick={() => setPage('delivery')}>Доставка и оплата</button>
            <button onClick={() => setPage('contacts')}>Контакты</button>
          </nav>
        </div>
      </header>

      {page === 'home' && (
        <main>
          <section className="section hero">
            <div className="container hero-grid">
              <div>
                <p className="chip">Соларографические камеры нового поколения</p>
                <h1>Технологичный WOW-эффект для частных клиентов и бизнеса</h1>
                <p className="lead">Продаём камеры по России: от хобби до бренд-активаций и ивентов.</p>
                <div className="cta-row">
                  <button className="btn btn-main" onClick={() => setPage('catalog')}>Купить</button>
                  <button className="btn btn-ghost" onClick={() => setPage('contacts')}>Получить консультацию</button>
                </div>
              </div>
              <div className="card neon-panel">
                <h3>Интерактив: симулятор экспозиции</h3>
                <label>Период съёмки: <b>{days} дней</b></label>
                <input type="range" min="14" max="180" value={days} onChange={(e) => setDays(Number(e.target.value))} />
                <p>Ожидаемое количество световых треков: <span>{tracks}</span></p>
                <div className="gradient-wave" />
              </div>
            </div>
          </section>

          <section className="section">
            <div className="container">
              <h2>Популярные товары</h2>
              <div className="grid cards-grid">
                {products.map((p) => (
                  <article key={p.id} className="card product-card">
                    <img src={p.img} alt={p.name} />
                    <h3>{p.name}</h3>
                    <p>Экспозиция до {p.exposure} дней · {p.type}</p>
                    <p className="price">{p.price.toLocaleString('ru-RU')} ₽</p>
                    <button className="btn btn-main" onClick={() => { setPicked(p); setPage('product'); }}>Подробнее</button>
                  </article>
                ))}
              </div>
            </div>
          </section>
        </main>
      )}

      {page === 'catalog' && (
        <main className="section"><div className="container"><h1>Каталог</h1>
          <div className="card filters">
            <label>Цена
              <select value={priceFilter} onChange={(e) => setPriceFilter(e.target.value)}>
                <option value="all">Любая</option><option value="low">до 7 000 ₽</option><option value="mid">7 000–15 000 ₽</option><option value="high">от 15 000 ₽</option>
              </select>
            </label>
            <label>Размер проекции
              <select value={projection} onChange={(e) => setProjection(e.target.value)}>
                <option value="all">Любой</option><option value="Малый">Малый</option><option value="Средний">Средний</option><option value="Большой">Большой</option>
              </select>
            </label>
          </div>
          <div className="grid cards-grid">{filtered.map((p) => <article key={p.id} className="card product-card"><img src={p.img} alt={p.name} /><h3>{p.name}</h3><p>{p.type}</p><p className="price">{p.price.toLocaleString('ru-RU')} ₽</p><div className="cta-row"><button className="btn btn-main" onClick={() => { setPicked(p); setPage('product'); }}>Купить</button><button className="btn btn-ghost" onClick={() => setPage('contacts')}>Задать вопрос</button></div></article>)}</div>
        </div></main>
      )}

      {page === 'product' && (
        <main className="section"><div className="container product-grid">
          <section>
            <h1>{picked.name}</h1>
            <p className="price">{picked.price.toLocaleString('ru-RU')} ₽</p>
            <img className="hero-image" src={picked.img} alt={picked.name} />
            <ul><li>Размер проекции: {picked.projection}</li><li>Экспозиция до {picked.exposure} дней</li><li>Гарантия 12 месяцев</li></ul>
            <details><summary>FAQ: Нужны ли навыки?</summary><p>Нет, установка занимает 10–15 минут по инструкции.</p></details>
            <details><summary>FAQ: Есть B2B-сценарии?</summary><p>Да, счёт, документы, поддержка и брендирование комплектов.</p></details>
          </section>
          <aside className="card"><h3>Быстрый заказ без регистрации</h3><form className="form"><input placeholder="Имя"/><input placeholder="Телефон"/><input placeholder="Email"/><button className="btn btn-main">Оформить заказ</button></form></aside>
        </div></main>
      )}

      {page === 'tech' && <main className="section"><div className="container card"><h1>О технологии</h1><p>Соларография фиксирует путь солнца на протяжении недель или месяцев и создаёт уникальные временные фотографии.</p><p>Применение: творчество, реклама, ивенты, корпоративные кампании.</p></div></main>}
      {page === 'delivery' && <main className="section"><div className="container card"><h1>Доставка и оплата</h1><p>Доставка по всей РФ 1–7 дней. Оплата картами и безналом для юрлиц. Гарантия и возврат по закону РФ.</p></div></main>}
      {page === 'contacts' && <main className="section"><div className="container card"><h1>Контакты</h1><p>Телефон: +7 (495) 123-45-67 · Email: hello@solarchik.ru · Telegram/WhatsApp: @solarchik</p><form className="form"><input placeholder="Имя"/><input placeholder="Телефон"/><textarea rows="4" placeholder="Комментарий"></textarea><button className="btn btn-main">Отправить заявку</button></form></div></main>}

      <footer className="footer glass"><div className="container footer-wrap"><p>© 2026 SolarChik</p><p>Интеграция CRM: Bitrix24 / amoCRM (через webhook/API)</p></div></footer>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
