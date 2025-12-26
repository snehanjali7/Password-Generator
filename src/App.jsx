import { useState, useCallback, useEffect, useRef } from "react";
import "./App.css";

function App() {
  const [length, setLength] = useState(8);
  const [numAllowed, setNumAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("");

  //useRef hook
  const passwordRef = useRef(null)
  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (numAllowed) str += "0123456789";
    if (charAllowed) str += "!@#$%^&*-_+=[]{}~`?<>";

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(char);
    }
    setPassword(pass);
  }, [length, numAllowed, charAllowed, setPassword]);
  /* In React, a component is a JavaScript function. When state or props change, React re-renders the component by executing the entire function again. During this re-execution, all variables and functions inside the component are recreated. Since functions are objects in JavaScript, recreating them produces new references even if their logic remains the same. When such functions are passed to child components, React treats them as changed props, which can lead to unnecessary re-renders.
  The useCallback hook is used to memoize functions so that the same function reference is reused across renders unless specified dependencies change, improving performance and preventing unnecessary re-rendering. */

  const copyPassToClipboard=useCallback(()=>{
    passwordRef.current?.select()
    window.navigator.clipboard.writeText(password)
  },[password])
  useEffect(() => {
    passwordGenerator();
  }, [length, numAllowed, charAllowed, passwordGenerator]);
  return (
    <>
      <h1 className="text-4xl text-center text-white mt-24 mb-10">
        Password Generator
      </h1>

      <div className="w-full max-w-md mx-auto bg-gray-600 shadow-md text-orange-500 rounded-lg p-6">
        {/* Password field */}
        <div className="flex items-center overflow-hidden rounded-lg text-black shadow mb-6">
          <input
            type="text"
            value={password}
            className="flex-1 outline-none px-4 py-3 bg-white"
            placeholder="password"
            text-black
            readOnly
            ref={passwordRef}
          />
          <button onClick={copyPassToClipboard}className="bg-blue-700 text-white px-5 py-3 rounded-r-lg hover: cursor-pointer shrink-0">
            copy
          </button>
        </div>

        {/* Controls */}
        <div className="flex gap-4 text-sm">
          <div className="flex items-center gap-x-1">
            <input
              type="range"
              min={8}
              max={100}
              value={length}
              className="cursor-pointer"
              onChange={(e) => setLength(e.target.value)}
            />
            <label className="whitespace-nowrap">Length: {length}</label>
          </div>
          <div className="flex items-center gap-x-1">
            <input
              type="checkbox"
              defaultChecked={numAllowed}
              id="numberInput"
              onChange={() => {
                setNumAllowed((prev) => !prev);
              }}
            />
            <label htmlFor="numberInput">Numbers</label>
          </div>
          <div className="flex items-center gap-x-1">
            <input
              type="checkbox"
              defaultChecked={charAllowed}
              id="charInput"
              onChange={() => {
                setCharAllowed((prev) => !prev);
              }}
            />
            <label htmlFor="charInput">Characters</label>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
