function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-brand">
          <h2>ReactApp ✨</h2>
          <p>
            A modern multi-page React application
            built with React Router.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/users">Users</a>
        </div>

        <div className="footer-info">
          <h3>Built With</h3>
          <p>⚛️ React</p>
          <p>🔀 React Router</p>
          <p>🎨 CSS</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © 2026 ReactApp. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;