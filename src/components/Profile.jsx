
import React, { useContext } from "react";
import { UserContext } from "../UserContext";

function Profile() {
  const username = useContext(UserContext);

  return (
    <div>
      <h2>Welcome {username}</h2>
    </div>
  );
}

export default Profile;
