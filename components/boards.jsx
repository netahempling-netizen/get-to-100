// import { useState } from "react";
import Actions from "./actions";

function Boards({ users }) {
  console.log(users);

  return (
    <>
      {users.map((user) => (
        <div style={{ backgroundColor: "pink", margin: "20px" }}>
          {user}

          <Actions />
        </div>
      ))}
    </>
  );
}
export default Boards;
