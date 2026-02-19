import { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { products } from '../data';

export default function ProductPage() {
  const { id } = useParams();
  const product = useMemo(() => products.find((p) => p.id === id) ?? products[1], [id]);
  const [openFaq, setOpenFaq] = useState(0);

  const faqs = [
    ['Нужны ли специальные знания?', 'Нет, в комплекте есть инструкция и чек-лист установки.'],
    ['Можно ли для бизнеса?', 'Да. Есть документы, брендирование и проектный менеджмент под B2B.'],
    ['Есть ли гарантия?', '12 месяцев гарантии и поддержка в РФ.'],
  ];

  return (
    <main className="section">
      <div className="container product-layout">
        <section>
          <h1>{product.name}</h1>
          <p className="lead">{product.description}</p>
          <p className="price">{product.price.toLocaleString('ru-RU')} ₽</p>
          <img src={product.image} alt={product.name} className="hero-image" />
          <ul>
            <li>Размер проекции: {product.projection}</li>
            <li>Экспозиция: {product.exposure}</li>
            <li>Температурный режим: -30°C до +45°C</li>
          </ul>
        </section>

        <aside className="card">
          <h2>Заказ без регистрации</h2>
          <form className="form-grid">
            <input placeholder="Ваше имя" required />
            <input placeholder="Телефон" required />
            <input placeholder="Email" type="email" />
            <button className="btn btn-main">Оформить заказ</button>
          </form>
          <p>Доставка по России 1–7 дней · Оплата картой или по счёту.</p>
        </aside>
      </div>

      <div className="container section">
        <h2>FAQ</h2>
        <div className="faq">
          {faqs.map(([q, a], idx) => (
            <button key={q} className={`faq-item ${openFaq === idx ? 'active' : ''}`} onClick={() => setOpenFaq(idx)}>
              <b>{q}</b>
              <p>{openFaq === idx ? a : 'Нажмите, чтобы раскрыть ответ.'}</p>
            </button>
          ))}
        </div>
      </div>
    </main>
  );
}
