import React from 'react';
import { Link } from 'react-router-dom';

const specials = [
  {
    id: 1,
    name: 'Greek Salad',
    price: '$12.99',
    description:
      'The famous Greek salad of crispy lettuce, peppers, olives and our Chicago-style feta cheese, garnished with crunchy garlic and rosemary croutons.',
    emoji: '🥗',
  },
  {
    id: 2,
    name: 'Bruschetta',
    price: '$5.99',
    description:
      'Our Bruschetta is made from grilled bread that has been smeared with garlic and seasoned with salt and olive oil. Topped with fresh tomatoes and basil.',
    emoji: '🍞',
  },
  {
    id: 3,
    name: 'Lemon Dessert',
    price: '$5.00',
    description:
      "This comes straight from grandma's recipe book — every ingredient has been carefully sourced and is as authentic as it gets. A refreshing end to any meal.",
    emoji: '🍋',
  },
];

const testimonials = [
  { id: 1, name: 'Amara O.', rating: 5, review: 'Absolutely wonderful experience. The food was incredible and the staff were so warm and welcoming.', initials: 'AO' },
  { id: 2, name: 'James K.', rating: 5, review: 'Best Mediterranean food in Chicago by far. The Greek salad is to die for. Will definitely be coming back!', initials: 'JK' },
  { id: 3, name: 'Priya S.', rating: 4, review: 'Lovely atmosphere and delicious food. The lemon dessert is a must-try. Booking online was very easy.', initials: 'PS' },
  { id: 4, name: 'David M.', rating: 5, review: 'We celebrated our anniversary here and it was perfect. The staff went above and beyond to make it special.', initials: 'DM' },
];

const StarRating = ({ rating }) => (
  <div className="star-rating" aria-label={`${rating} out of 5 stars`}>
    {[1, 2, 3, 4, 5].map((star) => (
      <span key={star} aria-hidden="true">
        {star <= rating ? '★' : '☆'}
      </span>
    ))}
  </div>
);

const HomePage = () => (
  <>
    {/* Hero Section */}
    <section className="hero" aria-label="Little Lemon hero section">
      <div className="hero-content">
        <div className="hero-text">
          <h1>Little Lemon</h1>
          <h2>Chicago</h2>
          <p>
            We are a family-owned Mediterranean restaurant, focused on traditional
            recipes served with a modern twist. Come experience the warmth of the
            Mediterranean right here in Chicago.
          </p>
          <Link to="/booking" className="btn-primary" aria-label="Reserve a table at Little Lemon">
            Reserve a Table
          </Link>
        </div>
        <div className="hero-image" role="img" aria-label="Delicious Mediterranean dish from Little Lemon restaurant">
          <span aria-hidden="true">🍽️</span>
        </div>
      </div>
    </section>

    {/* Specials Section */}
    <section className="specials" id="menu" aria-labelledby="specials-heading">
      <div className="section-container">
        <div className="specials-header">
          <h2 id="specials-heading">This week's specials!</h2>
          <Link to="/#menu" className="btn-primary" aria-label="View the full Little Lemon menu">
            Online Menu
          </Link>
        </div>

        <ul className="specials-grid" role="list" aria-label="This week's special dishes">
          {specials.map((item) => (
            <li key={item.id} className="special-card">
              <div className="special-image" role="img" aria-label={`Image of ${item.name}`}>
                <span aria-hidden="true">{item.emoji}</span>
              </div>
              <div className="special-body">
                <div className="special-title-row">
                  <h3>{item.name}</h3>
                  <span className="special-price" aria-label={`Price: ${item.price}`}>
                    {item.price}
                  </span>
                </div>
                <p>{item.description}</p>
                <a href="/#order" className="order-link" aria-label={`Order ${item.name} for delivery`}>
                  Order a delivery →
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>

    {/* Testimonials Section */}
    <section className="testimonials" aria-labelledby="testimonials-heading">
      <div className="section-container">
        <h2 id="testimonials-heading">What our customers say!</h2>
        <ul className="testimonials-grid" role="list" aria-label="Customer reviews">
          {testimonials.map((t) => (
            <li key={t.id} className="testimonial-card">
              <StarRating rating={t.rating} />
              <div className="testimonial-person">
                <div className="testimonial-avatar" aria-hidden="true">
                  {t.initials}
                </div>
                <span className="testimonial-name">{t.name}</span>
              </div>
              <blockquote>
                <p>"{t.review}"</p>
              </blockquote>
            </li>
          ))}
        </ul>
      </div>
    </section>

    {/* About Section */}
    <section className="about" id="about" aria-labelledby="about-heading">
      <div className="section-container about-grid">
        <div className="about-text">
          <h2 id="about-heading">Little Lemon</h2>
          <h3>Chicago</h3>
          <p>
            Little Lemon was founded by two brothers, Mario and Adrian, who grew up in a small coastal
            town in southern Italy. Mario and Adrian came to Chicago in 2000 with a dream: to bring
            authentic Mediterranean flavours to the heart of the Midwest.
          </p>
          <p>
            Today, Little Lemon is a beloved neighbourhood restaurant with a loyal customer base that
            keeps coming back for the fresh ingredients, the warm service, and that unmistakable lemon
            tang in every dish.
          </p>
        </div>
        <div className="about-images" aria-hidden="true">
          <div className="about-img about-img-1">
            <span>👨‍🍳</span>
          </div>
          <div className="about-img about-img-2">
            <span>🍋</span>
          </div>
        </div>
      </div>
    </section>
  </>
);

export default HomePage;
