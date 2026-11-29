<<<<<<< HEAD
# Ex04 Simple Calculator - React Project
## Date:29/11/2026
## Name : SHARON CLARA A
## Reg No : 212224040310

## AIM
To  develop a Simple Calculator using React.js with clean and responsive design, ensuring a smooth user experience across different screen sizes.

## ALGORITHM
### STEP 1
Create a React App.

### STEP 2
Open a terminal and run:
  <ul><li>npx create-react-app simple-calculator</li>
  <li>cd simple-calculator</li>
  <li>npm start</li></ul>

### STEP 3
Inside the src/ folder, create a new file Calculator.js and define the basic structure.

### STEP 4
Plan the UI: Display screen, number buttons (0-9), operators (+, -, *, /), clear (C), and equal (=).

### STEP 5
Create a new file Calculator.css in src/ and add the styling.

### STEP 6
Open src/App.js and modify it.

### STEP 7
Start the development server.
  npm start

### STEP 8
Open http://localhost:3000/ in the browser.

### STEP 9
Test the calculator by entering numbers and operations.

### STEP 10
Fix styling issues and refine content placement.

### STEP 11
Deploy the website.

### STEP 12
Upload to GitHub Pages for free hosting.

## PROGRAM
 calculator.js

```

import React, { useState } from "react";
import "./Calculator.css";

function Calculator() {
    const [display, setDisplay] = useState("0");

    // Add numbers and operators
    function handleClick(value) {
        if (display === "0") {
            setDisplay(value);
        } else {
            setDisplay(display + value);
        }
    }

    // Clear the display
    function clearDisplay() {
        setDisplay("0");
    }

    // Delete the last character
    function deleteLast() {
        setDisplay(display.length > 1 ? display.slice(0, -1) : "0");
    }

    // Calculate the result
    function calculate() {
        try {
            let result = eval(display);
            setDisplay(String(result));
        } catch {
            setDisplay("Error");
        }
    }

    return (
        <div className="calculator">
            <h2>Simple Calculator</h2>

            <div className="display">{display}</div>

            <div className="buttons">
                <button onClick={clearDisplay}>C</button>
                <button onClick={deleteLast}>DEL</button>
                <button onClick={() => handleClick("/")}>/</button>
                <button onClick={() => handleClick("*")}>*</button>

                <button onClick={() => handleClick("7")}>7</button>
                <button onClick={() => handleClick("8")}>8</button>
                <button onClick={() => handleClick("9")}>9</button>
                <button onClick={() => handleClick("-")}>-</button>

                <button onClick={() => handleClick("4")}>4</button>
                <button onClick={() => handleClick("5")}>5</button>
                <button onClick={() => handleClick("6")}>6</button>
                <button onClick={() => handleClick("+")}>+</button>

                <button onClick={() => handleClick("1")}>1</button>
                <button onClick={() => handleClick("2")}>2</button>
                <button onClick={() => handleClick("3")}>3</button>
                <button onClick={calculate} className="equal">=</button>

                <button onClick={() => handleClick("0")} className="zero">0</button>
                <button onClick={() => handleClick(".")}>.</button>
            </div>
        </div>
    );
}

export default Calculator;

```

calculator.css

```

body {
    background-color: #e6e6e6;
    font-family: Arial;
}

.calculator {
    width: 300px;
    margin: 60px auto;
    padding: 20px;
    background-color: #222;
    border-radius: 15px;
    color: white;
    text-align: center;
}

.display {
    background-color: white;
    color: black;
    height: 60px;
    margin-bottom: 15px;
    padding: 10px;
    font-size: 25px;
    text-align: right;
    overflow: auto;
    border-radius: 5px;
}

.buttons {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 10px;
}

button {
    padding: 18px;
    font-size: 18px;
    border: none;
    border-radius: 5px;
    background-color: #444;
    color: white;
    cursor: pointer;
}

button:hover {
    background-color: #666;
}

.equal {
    background-color: orange;
}

.zero {
    grid-column: span 2;
}


```

App.js

```

import React from "react";
import Calculator from "./Calculator";

function App() {
    return (
        <div>
            <Calculator />
        </div>
    );
}

export default App;


```

index.css


```

body {
    margin: 0;
}


```


## OUTPUT
 
 ![alt text](image.png)

 ![alt text](image-1.png)

## RESULT
The program for developing a simple calculator in React.js is executed successfully.
=======
# simplecalculator
>>>>>>> 8908cc0a1af51c752febdaa02e65a25b4adfade8
