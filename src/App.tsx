import React, { useState } from 'react';
import './App.css';

interface CakeCardProps {
  name: string;
  desc: string;
  price: number;
  image: string;
}

const CakeCard: React.FC<CakeCardProps> = ({ name, desc, price, image }) => {
  const [amount, setAmount] = useState(0);

  return (
    <div className="cake-card">
      <img src={image} alt={name} className="cake-img" />
      <h3>{name}</h3>
      <p className="cake-desc">{desc}</p>
      <div className="card-footer">
        <span className="price">{price} ₽/шт.</span>
        
        {amount === 0 ? (
          <button className="order-btn" onClick={() => setAmount(1)}>Заказать</button>
        ) : (
          <div className="counter-box">
            <button onClick={() => setAmount(amount - 1)}>-</button>
            <span className="count">{amount}</span>
            <button onClick={() => setAmount(amount + 1)}>+</button>
            <div className="total-badge">{amount * price} ₽</div>
          </div>
        )}
      </div>
    </div>
  );
};

function App() {

  const cakes = [
    { id: 1, name: 'Кремовый замок', desc: 'Нежный крем любого цвета на выбор, вафельная основа', price: 150, img: '/images/cake1.jpg' },
    { id: 2, name: 'Малиновый рай', desc: 'Воздушный крем, темная основа и ягода малины', price: 150, img: '/images/cake2.jpg' },
    { id: 3, name: 'Фейерверк', desc: 'Разноцветный крем, с бисквитной основой', price: 150, img: '/images/cake3.jpg' },
    { id: 4, name: 'Шоколадный мир', desc: 'Ореховая стружка, нежный крем и шоколадная основа', price: 150, img: '/images/cake4.jpg' },
    { id: 5, name: 'Слезы дракона', desc: 'Нежный крем любого цвета на выбор, вафельная основа', price: 150, img: '/images/cake5.jpg' },
    { id: 6, name: 'Летняя фантазия', desc: 'Украшения в форме сердец, для любимого человека', price: 150, img: '/images/cake6.jpg' },
    { id: 7, name: 'Мыс безумия', desc: 'Разноцветная основа, стружка и нежный крем', price: 150, img: '/images/cake7.jpg' },
    { id: 8, name: 'Облачная сказка', desc: 'Светлая основа, нежный крем со стружкой сверху', price: 150, img: '/images/cake8.jpg' },
    { id: 9, name: 'Темный рыцарь', desc: 'Тёмная основа, нежный крем и вкусные шарики', price: 150, img: '/images/cake9.jpg' },
  ];

  return (
    <div className="app-container">
      <header className="main-header">
        <div className="logo">Сладкий сундук</div>
        <div className="contacts">
          <div>📍 г. Санкт-Петербург, ул. Куйбышева 31</div>
          <div>📞 8 (812) 844-95-49</div>
        </div>
      </header>

      <section className="hero-section">
        <h1>Пирожные и капкейки от 150 ₽/шт.</h1>
        <p>Приготовим за 3 часа в день заказа.</p>
      </section>

      <main className="catalog">
        <h2>Наш выбор для вас</h2>
        <div className="cake-grid">
          {cakes.map(cake => (
            <CakeCard key={cake.id} {...cake} image={cake.img} />
          ))}
        </div>
      </main>
          {/* Секция Галереи */}
      <section className="gallery-section">
        <div className="gallery-header">
          <h2>Сделали более 3.000 заказов за 2 года</h2>
          <p>Посмотрите фото реальных заказов из нашего instagram</p>
        </div>
        <div className="gallery-grid">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
            <img 
              key={num} 
              src={`/images/big-photo${num}.jpg`} 
              alt={`Заказ ${num}`} 
              className="gallery-img" 
            />
          ))}
        </div>
      </section>

      {/* Подвал (Footer) */}
      <footer className="footer">
        <p>© 2054 nazvaniesaita.ru | Учебный проект РУДН</p>
      </footer>
    </div>
  );
}

export default App;
