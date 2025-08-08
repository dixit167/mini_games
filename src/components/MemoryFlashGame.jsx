import React, { useState, useEffect } from "react";

const MemoryFlashGame = () => {
  const [numbers, setNumbers] = useState([]);
  const [options, setOptions] = useState([]);
  const [showNumbers, setShowNumbers] = useState(false);
  const [result, setResult] = useState("");
  const [correctAnswer, setCorrectAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const [level, setLevel] = useState(1);
  const [countdown, setCountdown] = useState(3);
  const [isCounting, setIsCounting] = useState(false);

  const numberCount = 2 + level;

  const startGame = () => {
    setResult("");
    setShowNumbers(false);
    setOptions([]);
    setIsCounting(true);
    setCountdown(3);

    const countInterval = setInterval(() => {
      setCountdown((prev) => {
        if (prev === 1) {
          clearInterval(countInterval);
          playRound();
          return 3;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const playRound = () => {
    const newNumbers = [];
    while (newNumbers.length < numberCount) {
      const rand = Math.floor(Math.random() * 9) + 1;
      if (!newNumbers.includes(rand)) {
        newNumbers.push(rand);
      }
    }

    setNumbers(newNumbers);
    setShowNumbers(true);

    setTimeout(() => {
      setShowNumbers(false);
      const correct = newNumbers[Math.floor(Math.random() * newNumbers.length)];
      setCorrectAnswer(correct);

      const tempOptions = [correct];
      while (tempOptions.length < 3) {
        const fake = Math.floor(Math.random() * 9) + 1;
        if (!newNumbers.includes(fake) && !tempOptions.includes(fake)) {
          tempOptions.push(fake);
        }
      }

      setOptions(tempOptions.sort(() => Math.random() - 0.5));
    }, 2000);
  };

  const checkAnswer = (choice) => {
    if (choice === correctAnswer) {
      setResult("✅ Correct!");
      setScore(score + 1);
      if ((score + 1) % 3 === 0) {
        setLevel((prev) => prev + 1);
      }
    } else {
      setResult(`❌ Wrong! Correct was ${correctAnswer}`);
      setScore(0);
      setLevel(1);
    }

    setTimeout(() => {
      startGame();
    }, 1500);
  };

  return (
    <div className="d-flex flex-column align-items-center justify-content-center min-vh-100 p-4 text-center font-monospace mx-auto">
      <h2 className="fs-3 mb-3">🧠 Memory Flash Game</h2>
      <div  className="d-flex justify-content-around mb-2 fs-3">
        <div >Score: <strong>{score}</strong></div>
        <div className="ms-2">Level: <strong>{level}</strong></div>
      </div>
      {isCounting && <div className="fs-2 text-warning">⏳ {countdown}</div>}
      <div style={{ minHeight: '2.5rem' }} className="fs-2 m-3">
        {showNumbers ? numbers.join(" ") : numbers.length ? "???" : "--"}
      </div>
      {!showNumbers && options.length > 0 && (
        <div  className="d-flex justify-content-center flex-wrap gap-2">
          {options.map((num, i) => (
            <button key={i} onClick={() => checkAnswer(num)}  className="p-2 fs-3 rounded-3 bg-primary text-light">
              {num}
            </button>
          ))}
        </div>
      )}
          
      <div  className="mt-3 fw-bolder fs-3">{result}</div>
      {numbers.length === 0 && (
        <button onClick={startGame}  className="mt-2 p-3 bg-success text-light rounded-3">
          Start Game
        </button>
      )}
    </div>

     
  );
};



export default MemoryFlashGame;
