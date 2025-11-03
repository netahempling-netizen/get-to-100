import { useState } from "react";
import Boards from "./boards";
import Player from "./player";

function Signup() {
  const [name, setName] = useState("");
  const [counter, setCounter] = useState(0);
  const [users, setUsers] = useState([]);

  function SetName(event) {
    console.log(name);
    setName(event.target.value);
  }

  function saveUser() {
    console.log(name);
    localStorage.setItem("username" + counter, name);
    setCounter((prevCount) => prevCount + 1);
    setUsers([...users, name]);
    setName("");
  }

  return (
    <>
      <div></div>
      <form>
        <label>enter username</label>
        <br />
        <input
          type="text"
          value={name}
          onChange={SetName}
          placeholder="Type your name"
        />{" "}
      </form>
      <button onClick={() => saveUser()}>sign up</button>

      <Boards users={users} />
    </>
  );
}
export default Signup;
