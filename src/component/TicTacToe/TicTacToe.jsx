import React, { useState, useEffect } from "react";
import "./TicTacToe.css";

function TicTacToe() {
  const [board, setBoard] = useState(["", "", "", "", "", "", "", "", ""]);
  const [turn, setTurn] = useState("X");
  const [lock, setLock] = useState(false);
  const [result, setResult] = useState("");

  function handleClick(index) {
    if (board[index] !== "" || lock) return;

    let newBoard = [...board];
    newBoard[index] = turn;
    setBoard(newBoard);

    setTurn(turn === "X" ? "O" : "X");
  }

  function check() {
    if (board[0] && board[0] === board[1] && board[1] === board[2]) won(board[0]);
    else if (board[3] && board[3] === board[4] && board[4] === board[5]) won(board[3]);
    else if (board[6] && board[6] === board[7] && board[7] === board[8]) won(board[6]);

    else if (board[0] && board[0] === board[3] && board[3] === board[6]) won(board[0]);
    else if (board[1] && board[1] === board[4] && board[4] === board[7]) won(board[1]);
    else if (board[2] && board[2] === board[5] && board[5] === board[8]) won(board[2]);

    else if (board[0] && board[0] === board[4] && board[4] === board[8]) won(board[0]);
    else if (board[2] && board[2] === board[4] && board[4] === board[6]) won(board[2]);

    else if (!board.includes("")) {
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
    setBoard(["", "", "", "", "", "", "", "", ""]);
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
