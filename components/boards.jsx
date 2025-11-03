import { useState, useEffect } from "react";
import Actions from "./actions";

function Boards({ users }) {
  console.log("users", users);

  const [players, setPlayers] = useState([]);

  useEffect(() => {
    const initPlayers = users.map((user, index) => {
      return {
        name: user,
        isTurn: index === 0 ? true : false,
      };
    });
    setPlayers(initPlayers);
  }, [users]);

  function SETURN() {
    setPlayers((perv) => {
      return perv.map((player) => {
        return { ...player, isTurn: !player.isTurn };
      });
    });
  }

  return (
    <>
      {players?.map((player) => (
        <div style={{ backgroundColor: "pink", margin: "20px" }}>
          {player.name}
          <br />
          {player.isTurn && "your turn"}
          <br />

          <Actions users2={player} isTurn={player.isTurn} SETURN={SETURN} />
        </div>
      ))}
    </>
  );
}
export default Boards;
