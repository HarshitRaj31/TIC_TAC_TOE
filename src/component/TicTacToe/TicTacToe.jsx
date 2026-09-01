import React, { useState, useEffect } from "react";
import "./TicTacToe.css";

function TicTacToe() {
  const [board, setBoard] = useState([
    "", "", "",
    "", "", "",
    "", "", ""
  ]);

  const [turn, setTurn] = useState("X");
  const [lock, setLock] = useState(false);
  const [result, setResult] = useState("");

  function handleClick(index) {
    if (board[index] !== "" || lock) return;

    const newBoard = [...board];
    newBoard[index] = turn;

    setBoard(newBoard);
    setTurn(turn === "X" ? "O" : "X");
  }

  function check() {
    const winningPatterns = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],

      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],

      [0, 4, 8],
      [2, 4, 6]
    ];

    for (let pattern of winningPatterns) {
      const [a, b, c] = pattern;

      if (
        board[a] !== "" &&
        board[a] === board[b] &&
        board[b] === board[c]
      ) {
        won(board[a]);
        return;
      }
    }

    // Check for draw
    if (!board.includes("")) {
      setResult("Draw");
      setLock(true);
    }
  }

  function won(player) {
    setResult(`Winner is ${player}`);
    setLock(true);
  }

  useEffect(() => {
    check();
  }, [board]);

  function resetGame() {
    setBoard([
      "", "", "",
      "", "", "",
      "", "", ""
    ]);

    setTurn("X");
    setLock(false);
    setResult("");
  }

  return (
    <div className="container">

      <h1 className="title2">
        Game is&nbsp;
        <span className="typewriter"></span>
      </h1>

      <h1 className="title">
        {result ? result : `Turn : ${turn}`}
      </h1>

      <div className="board">
        {board.map((item, index) => (
          <div
            key={index}
            className="boxes"
            onClick={() => handleClick(index)}
          >
            {item}
          </div>
        ))}
      </div>

      <button className="reset" onClick={resetGame}>
        Reset
      </button>

    </div>
  );
}

export default TicTacToe;