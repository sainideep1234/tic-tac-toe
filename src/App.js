import { useState } from "react";
import "./App.css";
import Square from "./components/Square";

function App() {
  const [state, setState] = useState(Array(9).fill(null));
  const [isXturn, setIsXturn] = useState(true);

  console.log("State", state);

  function winnerLogic() {
    let winArr = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

    for (let arr of winArr) {
      let [a, b, c] = arr;
      if (state[a] !== null && state[a] == state[b] && state[b] == state[c]) {
        return true;
      }
    }

    return false;
  }

  const isWinner = winnerLogic();

  function handleClick(index) {
    if (state[index] !== null) return;
    let isCopied = [...state];
    isCopied[index] = isXturn ? "X" : "O";
    setState(isCopied);
    setIsXturn(!isXturn);
  }

  function resetGame() {
    setState(Array(9).fill(null));
  }

  return (
    <>
      {isWinner ? (
        <>
          <h1>Winner is {isXturn ? "O" : "X"}</h1>
          <button onClick={resetGame}> Reset Game</button>
        </>
      ) : (
        <>
          <h1> player {isXturn ? "X" : "O"} turn </h1>  
          <div
            className="board"
            style={{
              margin: "100px",
              borderRadius: "10px",
              border: "2px solid black",
            }}
          >
            <div className="row">
              <Square value={state[0]} onclick={() => handleClick(0)} />
              <Square value={state[1]} onclick={() => handleClick(1)} />
              <Square value={state[2]} onclick={() => handleClick(2)} />
            </div>
            <div className="row">
              <Square value={state[3]} onclick={() => handleClick(3)} />
              <Square value={state[4]} onclick={() => handleClick(4)} />
              <Square value={state[5]} onclick={() => handleClick(5)} />
            </div>
            <div className="row">
              <Square value={state[6]} onclick={() => handleClick(6)} />
              <Square value={state[7]} onclick={() => handleClick(7)} />
              <Square value={state[8]} onclick={() => handleClick(8)} />
            </div>
          </div>
        </>
      )}
    </>
  );
}

export default App;
