//make a chessboard

import { useState } from "react";

//2d array bnega jisme hm evaluate krege

const chess = Array.from({length : 8}, () => new Array(8).fill(0));


export default function ChessBoard(){
    //check selected grid
    const [selected,setSelected] = useState(null); //select my curr cell-> row and col //selected = {row,col}

    //Rook movement 

    const RookMove = (row,col)=>{
        if(!selected) return;

        return selected?.row === row || selected?.col === col;
    }
    /* const isKnightMove = (r, c, selected, size) => {
    if (!selected) return false;

        const dx = Math.abs(r - selected.row);
        const dy = Math.abs(c - selected.col);

         return (dx === 2 && dy === 1) || (dx === 1 && dy === 2);
    }; */

    return (
        <div className="border border-black ">
            {chess.map((row,rowIndex) => (
                <div className="flex justify-center" key={rowIndex}>
                    {row.map((_,colIndex) => {
                        const isWhite = (rowIndex+colIndex)%2;
                        const isSelected = selected?.row === rowIndex && selected?.col === colIndex;
                        const isRook = RookMove(rowIndex,colIndex);

                        return (
                            <div key = {rowIndex - colIndex} 
                            className= {` w-16 h-16 text-3xl cursor-pointer text-red-400
                            ${isWhite ? "bg-blue-500" : "bg-purple-300"}
                            ${isRook? "ring-4 ring-emerald-400" : ""}
                             ${isSelected ? "ring-4 ring-red-400" :""}
                             
                            `}
                            onClick={()=>{
                                 if (selected?.row === rowIndex && selected?.col === colIndex) {
                                    setSelected(null); // toggle OFF
                                    } else {
                                        setSelected({ row: rowIndex, col: colIndex });
                            }}}
                            >
                                {isSelected && "♟️"}
                            </div>
                        )
                    })}

                </div>
        
                ))}


        </div>
    )



}