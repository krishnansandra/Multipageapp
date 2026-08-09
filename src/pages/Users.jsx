import { Link } from 'react-router-dom';
import users from '../data/users';

function Users() {
  return (
    <div className="page-container">

      <h1>Users List</h1>

      <p className="page-description">
        Click on a user to view their details.
      </p>

      <div className="users-grid">

        {users.map((user) => (
          <div className="user-card" key={user.id}>

            <div className="user-avatar">
              {user.name.charAt(0)}
            </div>

            <h2>{user.name}</h2>

            <p>{user.email}</p>

            <Link
              to={`/users/${user.id}`}
              className="view-btn"
            >
              View Details
            </Link>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Users;