function SudokuBoard({ board, conflictingCells, onCellChange }) {
  const conflictKeys = new Set(
    conflictingCells.map(({ row, column }) => `${row}-${column}`),
  );

  return (
    <div className="board" role="group" aria-label="Sudoku board">
      {board.map((row, rowIndex) => (
        <div className="board-row" key={rowIndex}>
          {row.map((value, columnIndex) => {
            const isInvalid = conflictKeys.has(`${rowIndex}-${columnIndex}`);

            return (
              <input
                key={columnIndex}
                aria-label={`Row ${rowIndex + 1}, column ${columnIndex + 1}`}
                className={`cell${isInvalid ? " invalid" : ""}`}
                type="text"
                inputMode="numeric"
                pattern="[1-9]?"
                maxLength={1}
                value={value}
                onChange={(event) => {
                  const nextValue = event.target.value;
                  if (nextValue === "" || /^[1-9]$/.test(nextValue)) {
                    onCellChange(rowIndex, columnIndex, nextValue);
                  }
                }}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}

export default SudokuBoard;
