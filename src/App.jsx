import React, { useState, useEffect, useCallback } from "react";
import "./App.css";


const Child = React.memo(function Child({ onGenerate }) {
  console.log("👶 Child rendered");
  return <button onClick={onGenerate}>Generate</button>;
});

function App() {
  const [length, setLength] = useState(8);
  const [password, setPassword] = useState("thisisdummy");
  const [isNumberAllowed, setIsNumberAllowed] = useState(false);
  const [isCharacterAllowed, setIsCharacterAllowed] = useState(false);

  function handleLengthChange(val) {
    setLength(val);
  }

  const passwordGenerator = useCallback(() => {
    let pass = '';
    const alphabets = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'
    const numbers = '1234567890';
    const characters = '!@#$%^&*';
    let option = alphabets;

    if(isNumberAllowed) {option+=numbers}
    if(isCharacterAllowed) {option+=characters}

    for(let i=0; i < length; i++) {
      const char = Math.floor(Math.random() * option.length);
      pass += option.charAt(char);
    }

    setPassword(pass)
  },[length, isCharacterAllowed, isNumberAllowed])

// Takeaway: If a hook’s dependency array includes your function, memoize that function.
// Takeaway: If you pass a callback to a memoized child, wrap it with useCallback so the child can actually skip re-renders.

  useEffect(()=> {
    passwordGenerator();
  },[length, isNumberAllowed, isCharacterAllowed, setPassword])


  const [count, setCount] = useState(0);

    // ❌ Normal function — recreated on every render
    const handleGenerate = useCallback(() => {
      console.log("⚙️ Generated something");
    }, []);

  return (
    <div className="app">
      <h1>Password Generator</h1>
      <div className="password-generator">
        <h2>Password Generator</h2>

        <div className="form-group">
          <input
            type="text"
            className="input"
            placeholder="Generated password will appear here..."
            value={password}
            readOnly
          />
        </div>

        <div className="form-group">
          <label htmlFor="password-length">
            Password Length: <span id="length-value">{length}</span>
          </label>
          <input
            type="range"
            id="password-length"
            className="range"
            min="1"
            max="50"
            value={length}
            onChange={(e) => handleLengthChange(e.target.value)}
          />
        </div>

        <div className="form-group checkboxes">
          <label>
            <input type="checkbox" onChange={() => setIsNumberAllowed((prev) => !prev)}/> Numbers Allowed
          </label>
          <label>
            <input type="checkbox" onChange={() => setIsCharacterAllowed((prev) => !prev)}/> Characters Allowed
          </label>
        </div>

        <button className="generate-btn">Generate Password</button>
      </div>

      <div style={{ padding: 20 }}>
      <h3>Parent Count: {count}</h3>
      <button onClick={() => setCount(c => c + 1)}>Increment</button>
      <Child onGenerate={handleGenerate} />
    </div>

    </div>
  );
}

export default App;
