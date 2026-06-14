import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="sidebar">
      <ul>
        <li>
          <Link to="/">Home</Link>
        </li>

        <li>
          <Link to="/login">Login</Link>
        </li>

        <li>
          <Link to="/register">Register</Link>
        </li>

        <li>
          <Link to="/dashboard">Dashboard</Link>
        </li>

        <li>
          <Link to="/events">Events</Link>
        </li>

        <li>
          <Link to="/create-event">Create Event</Link>
        </li>

        <li>
          <Link to="/calendar">Calendar</Link>
        </li>

        <li>
          <Link to="/my-registrations">
            My Registrations
          </Link>
        </li>

        <li>
          <Link to="/search-events">
            Search Events
          </Link>
        </li>

        {/* New Activity Page */}
        <li>
          <Link to="/activity">
            Activity Management
          </Link>
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;