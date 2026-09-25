import React, { useState } from 'react';

function StateHandling() {
  const [counter, setCounter] = useState(20);

  const [red, setRed] = useState(0);
  const [green, setGreen] = useState(0);
  const [blue, setBlue] = useState(0);

  function increment() {
    setCounter(counter + 10);
  }
  function changebgcolor(){
    setRed(Math.random()*255);
    setGreen(Math.random()*255);
    setBlue(Math.random()*255);

  }

  return (
    <div
      style={{
        backgroundColor: `rgb(${red}, ${green}, ${blue})`,
        border: '2px solid black',
        padding: '20px'
      }}
    >
      <h2>Counter = {counter}</h2>

      <button onClick={increment}>Increase</button>

      <button onClick={() => setCounter(counter - 5)}>
        Decrease Counter
      </button>
      <button onClick={(changebgcolor)}>changebgcolor</button>
    </div>
  );
}

export default StateHandling;