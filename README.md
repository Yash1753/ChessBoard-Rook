# Chessboard with Rook Movement (React + Tailwind CSS)

This project implements an interactive chessboard using **React** and **Tailwind CSS**, where clicking on a cell highlights all valid **rook moves** from that position.

The implementation focuses on **logic clarity**, **state management**, and **clean UI rendering**, making it suitable for learning purposes and technical interviews.

---

## 📌 Features

- Dynamically renders an **8 × 8 chessboard**
- Alternating cell colors to resemble a real chessboard
- Click on any cell to:
  - Select the cell
  - Highlight all valid rook moves
- Click the same cell again to **deselect** it (toggle behavior)
- Uses Tailwind CSS for styling and highlights

---

## 🧠 Core Concepts Used

- React functional components
- `useState` for state management
- 2D array (matrix) rendering
- Conditional rendering and styling
- Chess movement logic (rook)

---

## ♜ Rook Movement Logic

A rook can move:
- Horizontally along the **same row**
- Vertically along the **same column**

The logic checks whether a given cell lies in the same row or column as the selected cell.

```js
const RookMove = (row, col) => {
    if (!selected) return;
    return selected?.row === row || selected?.col === col;
};
