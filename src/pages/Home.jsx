import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="page-container">
      <section className="hero">
        <h1>Welcome to Multipage ReactApp ✨</h1>

        <p>
          Explore our modern multi-page React application
          built with React Router. Discover users, learn
          about the application, and experience smooth
          navigation.
        </p>

        <div className="button-group">
          <Link to="/about" className="btn">
            📖 About App
          </Link>

          <Link to="/users" className="btn secondary">
            👥 View Users
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;