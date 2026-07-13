import { useState, useEffect } from "react";
import { addSet } from "../api/sets";
import { useAuth } from "../auth/AuthContext";

/** Form for a user to add a new set, with an activity and count, to the routine. */
export default function SetForm({ routine, syncRoutine, activities }) {
  const { token } = useAuth();
  const [error, setError] = useState(null);

  const tryAddSet = async (formData) => {
    setError(null);

    const activityId = formData.get("activitySelect");
    const routineId = routine.id;
    const count = formData.get("count");

    try {
      await addSet(token, { activityId, routineId, count });
      syncRoutine();
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <>
      <h2>Add a set</h2>
      <form action={tryAddSet}>
        <label>
          activity
          <select name="activitySelect">
            {activities.map((activity) => (
              <option key={activity.id} value={activity.id}>
                {activity.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          count
          <input type="text" name="count" />
        </label>
        <button>Add set</button>
      </form>
      {error && <p role="alert">{error}</p>}
    </>
  );
}
