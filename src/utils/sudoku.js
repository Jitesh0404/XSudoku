function findUnitConflicts(cells) {
  const positionsByValue = new Map()

  cells.forEach(({ value, row, column }) => {
    if (!value) return

    const positions = positionsByValue.get(value) ?? []
    positions.push({ row, column })
    positionsByValue.set(value, positions)
  })

  return [...positionsByValue.values()]
    .filter((positions) => positions.length > 1)
    .flat()
}

function isValidRow(board, rowIndex) {
  return findUnitConflicts(
    board[rowIndex].map((value, column) => ({ value, row: rowIndex, column })),
  )
}

function isValidColumn(board, columnIndex) {
  return findUnitConflicts(
    board.map((row, rowIndex) => ({
      value: row[columnIndex],
      row: rowIndex,
      column: columnIndex,
    })),
  )
}

function isValidBox(board, boxRow, boxColumn) {
  const cells = []

  for (let row = boxRow * 3; row < boxRow * 3 + 3; row += 1) {
    for (let column = boxColumn * 3; column < boxColumn * 3 + 3; column += 1) {
      cells.push({ value: board[row][column], row, column })
    }
  }

  return findUnitConflicts(cells)
}

export function findConflicts(board) {
  const conflicts = new Map()
  const addConflicts = (cells) => {
    cells.forEach(({ row, column }) => {
      conflicts.set(`${row}-${column}`, { row, column })
    })
  }

  for (let index = 0; index < 9; index += 1) {
    addConflicts(isValidRow(board, index))
    addConflicts(isValidColumn(board, index))
  }

  for (let boxRow = 0; boxRow < 3; boxRow += 1) {
    for (let boxColumn = 0; boxColumn < 3; boxColumn += 1) {
      addConflicts(isValidBox(board, boxRow, boxColumn))
    }
  }

  return [...conflicts.values()]
}