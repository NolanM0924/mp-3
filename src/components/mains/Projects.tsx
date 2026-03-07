import { useState } from "react";
import styled from "styled-components";

const StyledMain = styled.main`
    display: flex;
    flex-direction: column;
    padding: 2vh 2vw;
    width: 70%;
    min-height: 100vh;
    background-color: #FFFFFA;

    h2 { color: #702632; margin-bottom: 2vh; }
    h3 { color: #702632; margin-top: 2vh; }
    .project-node { margin-bottom: 4vh; padding: 1vh; }

    .calc-container {
        display: flex;
        flex-direction: column;
        gap: 1.5vh;
        max-width: 300px;
        margin-top: 2vh;
        padding: 2vh;
        border: 2px solid #40434E;
        background-color: #f0f0f0;
    }

    input { padding: 0.5vh; font-size: 1rem; }
    .buttons { display: flex; flex-wrap: wrap; gap: 10px; }
    
    button {
        padding: 1vh 2vw;
        background-color: #702632;
        color: white;
        border: none;
        cursor: pointer;
        font-weight: bold;
        &:hover { background-color: #40434E; }
    }

    @media screen and (max-width: 1000px) {
        width: 100%;
    }
`;

/* Created a specific styled component for the output to fix the "unused" warning */
const CalcOutput = styled.p<{ $isNegative: boolean }>`
    font-size: 1.2rem;
    font-weight: bold;
    margin-top: 1vh;
    color: ${props => props.$isNegative ? 'red' : 'black'};
`;

export default function Projects() {
    const [first, setFirst] = useState<string>("");
    const [second, setSecond] = useState<string>("");
    const [result, setResult] = useState<string | number>("");

    const calculate = (op: string) => {
        const num1 = Number(first);
        const num2 = Number(second);

        if (isNaN(num1) || isNaN(num2)) {
            setResult("Please enter valid numbers");
            return;
        }

        switch (op) {
            case "+": setResult(num1 + num2); break;
            case "-": setResult(num1 - num2); break;
            case "*": setResult(num1 * num2); break;
            case "/": setResult(num2 !== 0 ? num1 / num2 : "Error: Div by 0"); break;
            case "**": setResult(Math.pow(num1, num2)); break;
            case "clear":
                setFirst("");
                setSecond("");
                setResult("");
                break;
        }
    };

    return (
        <StyledMain>
            <h2>Projects</h2>

            <div className="project-node">
                <h3>Sudoku Solver</h3>
                <p>Developed a Sudoku solver in Java using a recursive backtracking algorithm and object-oriented design principles.</p>
            </div>

            <div className="project-node">
                <h3>Eight Puzzle</h3>
                <p>Implemented a state-space search solution for the Eight Puzzle in Python, using heuristic evaluation and multiple search strategies.</p>
            </div>

            <div className="project-node">
                <h3>JavaScript Calculator</h3>
                <div className="calc-container">
                    <label>First Number</label>
                    <input type="text" value={first} onChange={(e) => setFirst(e.target.value)} />

                    <label>Second Number</label>
                    <input type="text" value={second} onChange={(e) => setSecond(e.target.value)} />

                    <div className="buttons">
                        <button onClick={() => calculate("+")}>+</button>
                        <button onClick={() => calculate("-")}>-</button>
                        <button onClick={() => calculate("*")}>*</button>
                        <button onClick={() => calculate("/")}>/</button>
                        <button onClick={() => calculate("**")}>**</button>
                        <button onClick={() => calculate("clear")}>Clear</button>
                    </div>

                    <CalcOutput $isNegative={typeof result === 'number' && result < 0}>
                        {result}
                    </CalcOutput>
                </div>
            </div>
        </StyledMain>
    );
}