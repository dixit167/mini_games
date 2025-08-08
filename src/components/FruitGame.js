



// import React, { useEffect, useState, useRef } from "react";
// import gsap from "gsap";
// // import bombImg from "../assets/bomb.png";
// import "./../styles/game.css";
// import fruit1 from "../assets/fruit1.png";
// import fruit2 from "../assets/fruit2.png";
// import fruit3 from "../assets/fruit3.png";
// import fruit4 from "../assets/fruit4.png";
// import fruit5 from "../assets/fruit5.png";
// import fruit6 from "../assets/fruit6.png";
// import fruit7 from "../assets/fruit7.png";
// import fruit8 from "../assets/fruit8.png";
// import fruit9 from "../assets/fruit9.png";
// import fruit11 from "../assets/fruit11.png";
// import fruit12 from "../assets/fruit12.png";

// import bombImg from "../assets/bombImg.png";


// const fruitImages = [fruit1, fruit2, fruit3, fruit4, fruit5,fruit6,fruit7,fruit8,fruit9,fruit11,fruit12];

// const FruitGame = () => {
//   const basketRef = useRef(null);
//   const [basketPos, setBasketPos] = useState(window.innerWidth / 2 - 40);
//   const [items, setItems] = useState([]);
//   const [score, setScore] = useState(0);
//   const [lives, setLives] = useState(3);
//   const gameAreaRef = useRef(null);

//   useEffect(() => {
//     const handleKeyDown = (e) => {
//       if (e.key === "ArrowLeft" || e.key ===  'a') {
//         setBasketPos((prev) => Math.max(prev - 30, 0));
//       } else if (e.key === "ArrowRight" || e.key ==="d") {
//         setBasketPos((prev) =>
//           Math.min(prev + 30, window.innerWidth - 80)
//         );
//       }
//     };

//     window.addEventListener("keydown", handleKeyDown);
//     return () => window.removeEventListener("keydown", handleKeyDown);
//   }, []);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       const isFruit = Math.random() > 0.2;
//       const newItem = {
//         id: Date.now(),
//         left: Math.random() * (window.innerWidth - 50),
//         type: isFruit ? "fruit" : "bomb",
//         img: isFruit
//           ? fruitImages[Math.floor(Math.random() * fruitImages.length)]
//           : bombImg,
//       };
//       setItems((prev) => [...prev, newItem]);
//     }, 1000);

//     return () => clearInterval(interval);
//   }, []);

//   useEffect(() => {
//     items.forEach((item) => {
//       const el = document.getElementById(`item-${item.id}`);
//       if (el) {
//         gsap.to(el, {
//           y: window.innerHeight - 100,
//           duration: 3,
//           ease: "ease",
//           onUpdate: () => {
//             const elRect = el.getBoundingClientRect();
//             const basketRect = basketRef.current.getBoundingClientRect();
//             if (
//               elRect.bottom >= basketRect.top &&
//               elRect.left < basketRect.right &&
//               elRect.right > basketRect.left
//             ) {
//               if (item.type === "fruit") {
//                 setScore((s) => s + 1);
//               } else {
//                 setLives((l) => l - 1);
//               }
//               gsap.killTweensOf(el);
//               setItems((prev) => prev.filter((i) => i.id !== item.id)); // ✅ Safe with React

//             }
//           },
//           onComplete: () => {
//             setItems((prev) => prev.filter((i) => i.id !== item.id));
//           }

//         });
//       }
//     });
//   }, [items]);

//   useEffect(() => {
//     if (lives <= 0) {
//       alert("Game Over! Your score: " + score);
//       setScore(0);
//       setLives(3);
//       setItems([]);
//     }
//   }, [lives]);

//   return (
//     <div className="game-container" ref={gameAreaRef}>
//       <div className="scoreboard">
//         <span>Score: {score}</span>
//         <span>Lives: {lives}</span>
//       </div>
//       <div
//         className="basket"
//         ref={basketRef}
//         style={{ left: `${basketPos}px` }}
//       >
//         <img
//           src="https://img.pikbest.com/png-images/20241207/a-monkey-with-vegetable-basket-vector_11224373.png!sw800"
//           alt="Basket"
//         />
//       </div>

//       {items.map((item) => (
       

//         <img
//           key={item.id}
//           id={`item-${item.id}`}
//           className="falling-item"
//           src={item.img}
//           style={{ left: `${item.left}px` }}
//           alt={item.id}
//         />

//       ))}
//     </div>
//   );
// };

// export default FruitGame;







import React, { useEffect, useState, useRef } from "react";
import gsap from "gsap";
// import fruit1 from "../assets/fruit1.png";
// import fruit2 from "../assets/fruit2.png";
// ... (other fruit imports)



// import bombImg from "../assets/bomb.png";
import "./../styles/game.css";
import fruit1 from "../assets/fruit1.png";
import fruit2 from "../assets/fruit2.png";
import fruit3 from "../assets/fruit3.png";
import fruit4 from "../assets/fruit4.png";
import fruit5 from "../assets/fruit5.png";
import fruit6 from "../assets/fruit6.png";
import fruit7 from "../assets/fruit7.png";
import fruit8 from "../assets/fruit8.png";
import fruit9 from "../assets/fruit9.png";
import fruit11 from "../assets/fruit11.png";
import fruit12 from "../assets/fruit12.png";
import heartImg from "../assets/PowerImg.png";      // NEW: Extra life power-up
import slowMoImg from "../assets/slow-mo image.png";  // NEW: Slow-mo power-up

import bombImg from "../assets/bombImg.png";


const fruitImages = [fruit1, fruit2, fruit3, fruit4, fruit5,fruit6,fruit7,fruit8,fruit9,fruit11,fruit12];

// const fruitImages = [fruit1, fruit2, /* ... */];
const powerUps = [heartImg, slowMoImg];  // NEW: Power-up images

const FruitGame = () => {
  const basketRef = useRef(null);
  const [basketPos, setBasketPos] = useState(window.innerWidth / 2 - 40);
  const [items, setItems] = useState([]);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [gameSpeed, setGameSpeed] = useState(3);  // NEW: Dynamic speed
  const [isSlowMo, setIsSlowMo] = useState(false); // NEW: Slow-mo state

  // NEW: Touch controls for mobile
  const handleTouchMove = (e) => {
    const touchX = e.touches[0].clientX;
    setBasketPos(touchX - 40); // Adjust for basket width
  };


   useEffect(() => {
    if (lives <= 0) {
      alert("Game Over! Your score: " + score);
      setScore(0);
      setLives(3);
      setItems([]);
    }
  }, [lives]);

  // NEW: Combined keyboard controls (A/D + Arrow Keys)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "a" || e.key === "A" || e.key === "ArrowLeft") {
        setBasketPos((prev) => Math.max(prev - 30, 0));
      } else if (e.key === "d" || e.key === "D" || e.key === "ArrowRight") {
        setBasketPos((prev) => Math.min(prev + 30, window.innerWidth - 80));
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // NEW: Spawn items with power-ups and dynamic difficulty
  useEffect(() => {
    const spawnItem = () => {
      const rounder = Math.random();
      let type, img;

      if (rounder < 0.2) {          // 10% chance: Bomb
        type = "bomb";
        img = bombImg;
      } else if (rounder < 0.2) {    // 10% chance: Power-up
        type = "powerUp";
        img = powerUps[Math.floor(Math.random() * powerUps.length)];
      } else {                    // 80% chance: Fruit
        type = "fruit";
        img = fruitImages[Math.floor(Math.random() * fruitImages.length)];
      }

      setItems((prev) => [
        ...prev,
        {
          id: Date.now(),
          left: Math.random() * (window.innerWidth - 50),
          type,
          img,
        },
      ]);
    };

    const interval = setInterval(spawnItem, 1000 - Math.min(score * 5, 700)); // Faster over time
    return () => clearInterval(interval);
  }, [score]);

  // NEW: Handle collisions with power-ups
  useEffect(() => {
    items.forEach((item) => {
      const el = document.getElementById(`item-${item.id}`);
      if (el) {
        gsap.to(el, {
          y: window.innerHeight - 100,
          duration: isSlowMo ? 6 : gameSpeed, // Slow-mo doubles duration
          ease: "linear",
          onUpdate: () => {
            const elRect = el.getBoundingClientRect();
            const basketRect = basketRef.current.getBoundingClientRect();
            if (
              elRect.bottom >= basketRect.top &&
              elRect.left < basketRect.right &&
              elRect.right > basketRect.left
            ) {
              if (item.type === "fruit") {
                setScore((s) => s + 1);
              } else if (item.type === "bomb") {
                setLives((l) => l - 1);
              } else if (item.type === "powerUp") {
                if (item.img === heartImg) {
                  setLives((l) => Math.min(l + 1, 5)); // Max 5 lives
                } else if (item.img === slowMoImg) {
                  setIsSlowMo(true);
                  setTimeout(() => setIsSlowMo(false), 5000); // 5s slow-mo
                }
              }
              gsap.killTweensOf(el);
              setItems((prev) => prev.filter((i) => i.id !== item.id));
            }
          },
          onComplete: () => {
            setItems((prev) => prev.filter((i) => i.id !== item.id));
          },
        });
      }
    });
  }, [items, gameSpeed, isSlowMo]);

  // NEW: Dynamic difficulty (speed increases with score)
  useEffect(() => {
    setGameSpeed(Math.max(1, 3 - Math.floor(score / 20))); // Faster as score grows
  }, [score]);

  return (
    <div 
      className="game-container" 
      onTouchMove={handleTouchMove}  // NEW: Touch support
    >
      <div className="scoreboard">
        <span>Score: {score}</span>
        <span>Lives: {lives} ❤️</span>
        {isSlowMo && <span>SLOW-MO ACTIVE!</span>}  {/* NEW: Power-up indicator */}
      </div>
      <div className="basket" ref={basketRef} style={{ left: `${basketPos}px` }}>
        <img src="https://img.pikbest.com/png-images/20241207/a-monkey-with-vegetable-basket-vector_11224373.png!sw800" alt="Basket" />
      </div>
      {items.map((item) => (
        <img
          key={item.id}
          id={`item-${item.id}`}
          className={`falling-item ${item.type}`}  // NEW: Add class for styling
          src={item.img}
          style={{ left: `${item.left}px` }}
          alt={item.type}
        />
      ))}
    </div>
  );
};

export default FruitGame;