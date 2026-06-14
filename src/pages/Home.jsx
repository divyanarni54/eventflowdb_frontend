import { Link } from "react-router-dom";

function Home() {

  return (

    <div>

      <div className="hero">

        <h1>EventFlow</h1>

        <p>
          Smart Event Scheduling and Calendar Interface
        </p>

        <div className="hero-buttons">

          <Link to="/login">
            <button>Login</button>
          </Link>

          <Link to="/register">
            <button>Register</button>
          </Link>

        </div>

      </div>

      <div className="search-section">

        <h2>Search Events</h2>

        <input
          type="text"
          placeholder="Search AI workshops, seminars..."
        />

      </div>

      <div className="events-section">

        <h2>Upcoming Events</h2>

        <div className="event-grid">

          <div className="event-card">

            <h3>AI Workshop</h3>

            <p>Location: Hyderabad</p>

            <p>Date: 20 June 2026</p>

            <button>Register</button>

          </div>

          <div className="event-card">

            <h3>Cloud Seminar</h3>

            <p>Location: Bangalore</p>

            <p>Date: 25 June 2026</p>

            <button>Register</button>

          </div>

          <div className="event-card">

            <h3>Tech Meetup</h3>

            <p>Location: Chennai</p>

            <p>Date: 30 June 2026</p>

            <button>Register</button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Home;