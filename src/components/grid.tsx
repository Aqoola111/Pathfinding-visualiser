import {type RefObject, useState} from "react";
import {twMerge} from "tailwind-merge";
import {UsePathfinding} from "../hooks/use-pathfinding.tsx";
import {MAX_COLS, MAX_ROWS} from "../utils/Constants.ts";
import {checkIfStartOrEnd, createNewGrid} from "../utils/helpers.ts";
import {Tile} from "./tile.tsx";

interface gridProps {
	isVisualizationRunningRef: RefObject<boolean>
}

export const Grid = ({isVisualizationRunningRef}: gridProps) => {
	const {grid, setGrid} = UsePathfinding()
	const [isMouseDown, setMouseDown] = useState(false);
	
	const handleMouseDown = (row: number, col: number) => {
		if (isVisualizationRunningRef.current || checkIfStartOrEnd(row, col)) return
		
		setMouseDown(true)
		const newGrid = createNewGrid(grid, row, col)
		setGrid(newGrid)
	}
	
	const handleMouseUp = (row: number, col: number) => {
		if (isVisualizationRunningRef.current || checkIfStartOrEnd(row, col)) return
		setMouseDown(false)
	}
	
	const handleMouseEnter = (row: number, col: number) => {
		if (isVisualizationRunningRef.current || checkIfStartOrEnd(row, col)) return
		
		if (isMouseDown) {
			const newGrid = createNewGrid(grid, row, col)
			setGrid(newGrid)
		}
	}
	
	return (
		<div className={twMerge('flex flex-col items-center justify-center border-sky-300',
			`lg:min-h-[${MAX_ROWS * 17}px]
			md:min-h-[${MAX_ROWS * 15}px]
			xs:min-h-[${MAX_ROWS * 8}px]
			min-h-[${MAX_ROWS * 7}px]`,
			`lg:min-w-[${MAX_COLS * 17}px]
			md:min-w-[${MAX_COLS * 15}px]
			xs:min-w-[${MAX_COLS * 8}px]
			min-w-[${MAX_COLS * 7}px]`
		)}>
			{grid.map((row, rowIndex) => (
				<div key={rowIndex} className='flex'>
					{row.map((tile, tileIndex) => {
						const {row, isWall, isStart, isPath, isEnd, isTraversed, col} = tile
						return (
							<Tile
								handleMouseDown={handleMouseDown}
								handleMouseEnter={handleMouseEnter}
								handleMouseUp={handleMouseUp}
								isWall={isWall}
								isStart={isStart}
								isTraversed={isTraversed}
								row={row}
								isEnd={isEnd}
								col={col}
								isPath={isPath}
								key={tileIndex}/>
						)
					})}
				</div>
			))}
		</div>
	);
};
