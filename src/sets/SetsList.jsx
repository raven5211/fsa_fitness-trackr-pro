import { useState, useEffect } from "react";
import { useAuth } from "../auth/AuthContext";
import { getActivity } from "../api/activities";
import { deleteSet } from "../api/sets";

export default function SetList({ sets, syncRoutine }) {
  return sets.length > 0 ? (
    <>
      <h3>Sets</h3>
      <ul>
        {sets.map((set) => (
          <SetListItem key={set.id} set={set} syncRoutine={syncRoutine} />
        ))}
      </ul>
    </>
  ) : (
    <>
      <h3>Sets</h3>
      <p>No sets yet... unless...</p>
    </>
  );
}

function SetListItem({ set, syncRoutine }) {
  const { token } = useAuth();
  const [activity, setActivity] = useState({});
  const [error, setError] = useState(null);

  async function attemptDelete() {
    setError(null);
    try {
      await deleteSet(token, set.id);
      syncRoutine();
    } catch (e) {
      setError(e.message);
    }
  }

  useEffect(() => {
    async function getData() {
      const data = await getActivity(set.activityId);
      setActivity(data);
    }
    getData();
  }, []);

  return activity.id ? (
    <li>
      {activity.name} x {set.count}
      <div className="deleteInfo">
        {token && <button onClick={attemptDelete}>Delete set</button>}
        {error && <p role="alert">{error}</p>}
      </div>
    </li>
  ) : (
    <p>loading...</p>
  );
}
