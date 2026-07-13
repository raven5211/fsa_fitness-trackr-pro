import { useState } from "react";
import { Link } from "react-router";

export default function RoutinesList({ routines }) {
  return routines ? (
    <ul>
      {routines.map((routine) => (
        <RoutineListItem key={routine.id} routine={routine} />
      ))}
    </ul>
  ) : (
    <p>loading...</p>
  );
}

function RoutineListItem({ routine }) {
  return (
    <li>
      <Link to={`/routines/${routine.id}`}>{routine.name}</Link>
    </li>
  );
}
