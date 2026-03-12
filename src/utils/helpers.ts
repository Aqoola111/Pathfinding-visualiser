import type {GridType, TileType} from "./types.ts";
import {MAX_COLS, MAX_ROWS} from "./Constants.ts";
import {clsx, type ClassValue} from "clsx"
import {twMerge} from "tailwind-merge"

const createRow = (row: number, startTile: TileType, endTile: TileType) => {
	const currentRow: TileType[] = [];
	for (let col = 0; col < MAX_COLS; col++) {
		currentRow.push({
			row,
			col,
			isEnd: row === endTile.row && col === endTile.col,
			isWall: false,
			isPath: false,
			distance: Infinity,
			isStart: row === startTile.row && startTile.col === col,
			isTraversed: false,
			parent: null,
		})
	}
	return currentRow;
}

export const createGrid = (startTile: TileType, endTile: TileType) => {
	const grid: GridType = []
	for (let row = 0; row < MAX_ROWS; row++) {
		grid.push(createRow(row, startTile, endTile));
	}
	return grid;
}


export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs))
}

export const checkIfStartOrEnd = (row: number, col: number) => {
	return (row === 1 && col === 1) || (row === MAX_ROWS - 2 && col === MAX_COLS - 2)
}

export const createNewGrid = (grid: GridType, row: number, col: number) => {
	const newGrid = [...grid]
	const newRow = [...newGrid[row]]
	
	const newTile = {
		...newRow[col],
		isWall: !newGrid[row][col].isWall,
	}
	newRow[col] = newTile
	newGrid[row] = newRow
	
	return newGrid
}