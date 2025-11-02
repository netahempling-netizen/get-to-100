import { useState } from "react";

function Actions() {
  function randomNum() {
    const rnd = Math.floor(Math.random() * 9);
    return rnd;
  }
  const [random, setRandom] = useState(randomNum);

  return (
    <>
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
    </>
  );
}
export default Actions;
