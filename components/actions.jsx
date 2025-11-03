import { useState } from "react";
import Player from "./player";

function Actions({ users2 }) {
  function randomNum() {
    const rnd = Math.floor(Math.random() * 9);
    return rnd;
  }
  const [random, setRandom] = useState(randomNum);
  //   const [style, setStyle] = useState({
  //     pointerEvents: "none",
  //     opacity: 0.6,
  //   });

  //   function updateUsers2(i) {
  //     users2[i].number = random;
  //   }

  console.log(users2);

  return (
    <>
      <div>
        <br />
        {random}

        <div>
          <button
            onClick={() => {
              setRandom(random + 1);
            }}
          >
            +1
          </button>
          <button
            onClick={() => {
              setRandom(random - 1);
            }}
          >
            -1
          </button>
          <button
            onClick={() => {
              setRandom(random * 2);
            }}
          >
            *2
          </button>
          <button
            onClick={() => {
              setRandom(Math.floor(random / 2));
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
