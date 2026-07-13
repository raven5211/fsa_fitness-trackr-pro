import { useEffect, useState } from "react";
import { getActivities } from "../api/activities";
import { useAuth } from "../auth/AuthContext";
import SetList from "./SetsList";
import SetForm from "./SetForm";

export default function SetSection({ routine, syncRoutine }) {
  const [activities, setActivities] = useState(null);
  const { token } = useAuth();

  useEffect(() => {
    async function getData() {
      const data = await getActivities();
      setActivities(data);
    }
    getData();
  }, []);

  return (
    <>
      <SetList sets={routine.sets} syncRoutine={syncRoutine} />
      {token && activities && (
        <SetForm
          routine={routine}
          syncRoutine={syncRoutine}
          activities={activities}
        />
      )}
    </>
  );
}
