import { useState } from "react";
import Player from "./player";

function Actions({ users2, isTurn, SETURN }) {
  console.log("test", users2);
  function randomNum() {
    const rnd = Math.floor(Math.random() * 9);
    return rnd;
  }
  const [random, setRandom] = useState(randomNum);

  return (
    <>
      <div>
        <br />
        {random}
        {random === 10 ? "you won!!" : null}

        <div>
          <button
            disabled={!isTurn}
            onClick={() => {
              setRandom(random + 1);
              SETURN();
            }}
          >
            +1
          </button>
          <button
            disabled={!isTurn}
            onClick={() => {
              setRandom(random - 1);
              SETURN();
            }}
          >
            -1
          </button>
          <button
            disabled={!isTurn}
            onClick={() => {
              setRandom(random * 2);
              SETURN();
            }}
          >
            *2
          </button>
          <button
            disabled={!isTurn}
            onClick={() => {
              setRandom(Math.floor(random / 2));
              SETURN();
            }}
          >
            /2
          </button>
        </div>
      </div>
    </>
  );
}

export default Actions;
