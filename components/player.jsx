import { useState } from "react";

function Player() {
  const [style, setStyle] = useState({
    pointerEvents: "none",
    opacity: 0.6,
  });

  return (
    <>
      <Action style={style} setStyle={setStyle} />
    </>
  );
}
export default Player;
