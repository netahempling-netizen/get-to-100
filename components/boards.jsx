// import { useState } from "react";
import Actions from "./actions";

function Boards({ users }) {
  const users2 = [];
  users.map((user) => {
    users2.push({ name: user, number: null, bool: false });
  });
  console.log(users);
  console.log(users2);

  return (
    <>
      {users2.map((user) => (
        <div style={{ backgroundColor: "pink", margin: "20px" }}>
          {user.name}
          <br />
          {user.number}

          <Actions users2={users2} />
        </div>
      ))}
    </>
  );
}
export default Boards;
