const API = import.meta.env.VITE_API;
//todo: convert to axios

/**
 * Sends a new a set to the API to be added to a routine.
 * A valid token is required.
 */
export async function addSet(token, set) {
  if (!token) {
    throw Error("You must be signed in to add a set to a routine.");
  }

  const response = await fetch(API + "/sets", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + token,
    },
    body: JSON.stringify(set),
  });

  if (!response.ok) {
    const result = await response.json();
    throw Error(result.message);
  }
}

/**
 * Requests the API to delete the activity with the given ID.
 * A valid token is required.
 */
export async function deleteSet(token, id) {
  if (!token) {
    throw Error("You must be signed in to delete a set from a routine.");
  }

  const response = await fetch(API + "/sets/" + id, {
    method: "DELETE",
    headers: { Authorization: "Bearer " + token },
  });

  if (!response.ok) {
    const result = await response.json();
    throw Error(result.message);
  }
}
