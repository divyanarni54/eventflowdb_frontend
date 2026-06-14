import { useState } from "react";
import "./CreateEvent.css";

const CreateEvent = () => {
  const [event, setEvent] = useState({
    title: "",
    category: "",
    location: "",
    startTime: "",
    endTime: "",
    description: ""
  });

  const handleChange = (e) => {
    setEvent({
      ...event,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "http://localhost:8001/events/create",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            title: event.title,
            category: event.category,
            location: event.location,
            description: event.description,
            startTime: event.startTime,
            endTime: event.endTime
          })
        }
      );

      if (response.ok) {
        alert("Event Created Successfully ✅");

        setEvent({
          title: "",
          category: "",
          location: "",
          startTime: "",
          endTime: "",
          description: ""
        });
      } else {
        alert("Failed to create event");
      }
    } catch (err) {
      console.log(err);
      alert("Server Error");
    }
  };

  return (
    <div className="create-container">

      <div className="create-card">

        <h2>Create Event</h2>

        <form onSubmit={handleSubmit}>

          <div className="row">

            <input
              type="text"
              name="title"
              placeholder="Event Title"
              value={event.title}
              onChange={handleChange}
            />

            <input
              type="text"
              name="category"
              placeholder="Category"
              value={event.category}
              onChange={handleChange}
            />

          </div>

          <div className="row">

            <input
              type="text"
              name="location"
              placeholder="Location"
              value={event.location}
              onChange={handleChange}
            />

            <input
              type="datetime-local"
              name="startTime"
              value={event.startTime}
              onChange={handleChange}
            />

            <input
              type="datetime-local"
              name="endTime"
              value={event.endTime}
              onChange={handleChange}
            />

          </div>

          <textarea
            name="description"
            placeholder="Event Description"
            value={event.description}
            onChange={handleChange}
          />

          <button type="submit">
            Create Event
          </button>

        </form>

      </div>

    </div>
  );
};

export default CreateEvent;