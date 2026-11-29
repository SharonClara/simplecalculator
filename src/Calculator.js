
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
