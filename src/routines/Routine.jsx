import { useNavigate, useParams } from "react-router";
import { deleteRoutine, getRoutine } from "../api/routines";
import { useState, useEffect } from "react";
import { useAuth } from "../auth/AuthContext";
import SetSection from "../sets/SetSection";

export default function Routine() {
  const { id } = useParams();
  const { token } = useAuth();
  const [routine, setRoutine] = useState({});
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  async function attemptDelete() {
    setError(null);
    try {
      await deleteRoutine(token, routine.id);
      navigate("/routines");
    } catch (e) {
      setError(e.message);
    }
  }

  async function syncRoutine() {
    const data = await getRoutine(id);
    setRoutine(data);
  }

  useEffect(() => {
    syncRoutine();
  }, []);

  return routine.id ? (
    <>
      <div className="routineInfo">
        <h1>{routine.name}</h1>
        <p>
          <em>by {routine.creatorName}</em>
        </p>
        <p>{routine.goal}</p>
        <div className="deleteInfo">
          {token && <button onClick={attemptDelete}>Delete routine</button>}
          {error && <p role="alert">{error}</p>}
        </div>
      </div>
      <SetSection routine={routine} syncRoutine={syncRoutine} />
    </>
  ) : (
    <>
      <h1>loading</h1>
    </>
  );
}
