const EventCard = ({ title, category, location, date }) => {

  return (

    <div className="event-card">

      <h3>{title}</h3>

      <p>
        <strong>Category:</strong> {category}
      </p>

      <p>
        <strong>Location:</strong> {location}
      </p>

      <p>
        <strong>Date:</strong> {date}
      </p>

      <button>
        Register
      </button>

    </div>
  );
};

export default EventCard;
