export default function ContactsPage() {
  return (
    <main className="section">
      <div className="container contact-layout">
        <section className="card">
          <h1>Контакты</h1>
          <p>Оставьте заявку — менеджер свяжется с вами и предложит лучшее решение под ваш кейс.</p>
          <form className="form-grid">
            <input placeholder="Имя" required />
            <input placeholder="Телефон" required />
            <input placeholder="Email" type="email" />
            <textarea placeholder="Опишите задачу" rows="4" />
            <button className="btn btn-main">Отправить заявку</button>
          </form>
        </section>
        <aside className="card">
          <h2>Связь</h2>
          <p>Телефон: +7 (495) 123-45-67</p>
          <p>Email: hello@solarchik.ru</p>
          <p>Telegram: @solarchik_support</p>
          <p>WhatsApp: @solarchik</p>
        </aside>
      </div>
    </main>
  );
}
