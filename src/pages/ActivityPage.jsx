import React, { useEffect, useState } from "react";
import "./ActivityPage.css";

function ActivityPage() {
  const [activities, setActivities] = useState([]);
  const [user, setUser] = useState("");
  const [action, setAction] = useState("");
  const [searchUser, setSearchUser] = useState("");

  const API_URL = "http://localhost:5000/api/activity";

  // Get Activities
  const getActivities = async () => {
    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Failed");
      }

      const data = await response.json();

      setActivities(data);
    } catch (error) {
      console.error(error);
      alert("Cannot load activities");
    }
  };

  // Add Activity
  const addActivity = async () => {
    try {
      if (!user || !action) {
        alert("Enter User and Action");
        return;
      }

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          user,
          action,
        }),
      });

      if (!response.ok) {
        throw new Error("Add failed");
      }

      await response.json();

      setUser("");
      setAction("");

      getActivities();
    } catch (error) {
      console.error(error);
      alert("Cannot add activity");
    }
  };

  // Search Activity
  const searchActivity = async () => {
    try {
      if (searchUser.trim() === "") {
        getActivities();
        return;
      }

      const response = await fetch(
        `${API_URL}/search/${searchUser}`
      );

      const data = await response.json();

      setActivities(data);
    } catch (error) {
      console.error(error);
      alert("Search failed");
    }
  };

  // Delete Activity
  const deleteActivity = async (id) => {
    try {
      const confirmDelete =
        window.confirm(
          "Delete this activity?"
        );

      if (!confirmDelete) return;

      const response = await fetch(
        `${API_URL}/${id}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error("Delete failed");
      }

      getActivities();
    } catch (error) {
      console.error(error);
      alert("Delete failed");
    }
  };

  useEffect(() => {
    getActivities();
  }, []);

  return (
    <div className="activity-container">

      <h1 className="activity-title">
        Activity Management
      </h1>

      <div className="activity-form">

        <input
          type="text"
          placeholder="User"
          value={user}
          onChange={(e) =>
            setUser(e.target.value)
          }
        />

        <input
          type="text"
          placeholder="Action"
          value={action}
          onChange={(e) =>
            setAction(e.target.value)
          }
        />

        <button
          className="btn btn-add"
          onClick={addActivity}
        >
          Add Activity
        </button>

      </div>

      <div className="search-section">

        <input
          type="text"
          placeholder="Search User"
          value={searchUser}
          onChange={(e) =>
            setSearchUser(
              e.target.value
            )
          }
        />

        <button
          className="btn btn-search"
          onClick={searchActivity}
        >
          Search
        </button>

        <button
          className="btn btn-show"
          onClick={getActivities}
        >
          Show All
        </button>

      </div>

      <table className="activity-table">

        <thead>
          <tr>
            <th>User</th>
            <th>Action</th>
            <th>Created</th>
            <th>Delete</th>
          </tr>
        </thead>

        <tbody>

          {activities.length > 0 ? (
            activities.map((activity) => (
              <tr
                key={
                  activity._id
                }
              >

                <td>
                  {activity.user}
                </td>

                <td>
                  {activity.action}
                </td>

                <td>
                  {activity.createdAt
                    ? new Date(
                        activity.createdAt
                      ).toLocaleString()
                    : "-"}
                </td>

                <td>

                  <button
                    className="btn btn-delete"
                    onClick={() =>
                      deleteActivity(
                        activity._id
                      )
                    }
                  >
                    Delete
                  </button>

                </td>

              </tr>
            ))
          ) : (
            <tr>

              <td
                colSpan="4"
                className="no-data"
              >
                No Activities Found
              </td>

            </tr>
          )}

        </tbody>

      </table>

    </div>
  );
}

export default ActivityPage;