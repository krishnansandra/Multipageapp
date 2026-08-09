import { Link } from 'react-router-dom';

function About() {
  return (
    <div className="page-container">
      <div className="content-card">
        <h1>About This App</h1>

        <p>
          This application demonstrates how to create a multi-page
          React application using React Router.
        </p>

        <p>
          Users can navigate between the Home, About, and Users
          pages without reloading the entire application.
        </p>

        <p>
          The Users page also demonstrates dynamic routing by
          displaying individual user details based on the user ID.
        </p>

        <Link to="/" className="btn">
          Go Back Home
        </Link>
      </div>
    </div>
  );
}

export default About;