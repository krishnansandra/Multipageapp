import { Link, useParams } from 'react-router-dom';
import users from '../data/users';

function UserDetail() {

  const { id } = useParams();

  const user = users.find(
    (user) => user.id === Number(id)
  );

  if (!user) {
    return (
      <div className="page-container">
        <div className="content-card">
          <h1>User Not Found</h1>

          <p>
            The user you are looking for does not exist.
          </p>

          <Link to="/users" className="btn">
            Back to Users
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">

      <div className="user-detail-card">

        <div className="large-avatar">
          {user.name.charAt(0)}
        </div>

        <h1>{user.name}</h1>

        <div className="detail-info">
          <p>
            <strong>User ID:</strong> {user.id}
          </p>

          <p>
            <strong>Name:</strong> {user.name}
          </p>

          <p>
            <strong>Email:</strong> {user.email}
          </p>
        </div>

        <Link to="/users" className="btn">
          Go Back
        </Link>

      </div>

    </div>
  );
}

export default UserDetail;