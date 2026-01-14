import React, { useState } from "react";

const Calculator = () => {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    setInput(input + value); 
  };

  const calculate = () => {
    try {
      setInput(eval(input).toString()); 
    } catch {
      setInput("Error");
    }
  };

  const clearInput = () => {
    setInput("");
  };

  return (
    <div>
      <h3>Calculator</h3>

      <input type="text" value={input} readOnly /><br />

         {["7","8","9","/","4","5","6","*","1","2","3","-","0",".","=","+"].map((btn) => (
          <button  key={btn}   onClick={() => (btn === "=" ? calculate() : handleClick(btn))} >    {btn}
          </button>
        ))}
        <br/>

      <button onClick={clearInput}>
        Clear
      </button>
    </div>
  );
};

export default Calculator;
