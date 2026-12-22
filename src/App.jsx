import { useState } from "react";
import { Button, Paper, Typography } from "@mui/material";
import SudokuBoard from "./components/SudokuBoard.jsx";
import { findConflicts } from "./utils/sudoku.js";
import "./App.css";

const createEmptyBoard = () =>
  Array.from({ length: 9 }, () => Array(9).fill(""));

function App() {
  const [board, setBoard] = useState(createEmptyBoard);
  const [conflictingCells, setConflictingCells] = useState([]);
  const [validationMessage, setValidationMessage] = useState("");

  const updateCell = (row, column, value) => {
    setBoard((currentBoard) =>
      currentBoard.map((currentRow, rowIndex) =>
        rowIndex === row
          ? currentRow.map((cell, columnIndex) =>
              columnIndex === column ? value : cell,
            )
          : currentRow,
      ),
    );
    setConflictingCells([]);
    setValidationMessage("");
  };

  const validateBoard = () => {
    const conflicts = findConflicts(board);
    setConflictingCells(conflicts);
    setValidationMessage(
      conflicts.length
        ? "Invalid Sudoku! Conflicts found."
        : "Sudoku is valid so far!",
    );
  };

  const clearBoard = () => {
    setBoard(createEmptyBoard());
    setConflictingCells([]);
    setValidationMessage("");
  };

  return (
    <main className="app-shell">
      <Paper className="validator-card" elevation={2}>
        <Typography component="h1" className="app-title">
          Sudoku Validator
        </Typography>
        <Typography component="p" className="instructions">
          Enter numbers 1–9 and validate the board.
        </Typography>

        <SudokuBoard
          board={board}
          conflictingCells={conflictingCells}
          onCellChange={updateCell}
        />

        <div className="actions">
          <Button variant="contained" onClick={validateBoard}>
            Validate
          </Button>
          <Button variant="contained" color="error" onClick={clearBoard}>
            Clear
          </Button>
        </div>

        {validationMessage && (
          <Typography
            className={`validation-message ${
              conflictingCells.length ? "is-invalid" : "is-valid"
            }`}
            role="status"
            aria-live="polite"
          >
            {validationMessage}
          </Typography>
        )}
      </Paper>
    </main>
  );
}

export default App;
