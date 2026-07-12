import { useNavigate, useParams } from "react-router";
import { deleteActivity, getActivity } from "../api/activities";
import { useState, useEffect } from "react";
import { useAuth } from "../auth/AuthContext";

export default function Activity() {
  const { id } = useParams();
  const { token } = useAuth();
  const [activity, setActivity] = useState({});
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  async function attemptDelete() {
    setError(null);
    try {
      await deleteActivity(token, activity.id);
      navigate("/");
    } catch (e) {
      setError(e.message);
    }
  }

  useEffect(() => {
    async function getData() {
      const data = await getActivity(id);
      setActivity(data);
    }
    getData();
  }, []);

  return activity.id ? (
    <>
      <div className="activityTitle">
        <h1>{activity.name}</h1>
        <p>
          <em>by {activity.creatorName}</em>
        </p>
      </div>
      <p>{activity.description}</p>
      <button onClick={attemptDelete}>delete</button>
      {error && <p role="alert">{error}</p>}
    </>
  ) : (
    <>
      <h1>loading</h1>
    </>
  );
}
