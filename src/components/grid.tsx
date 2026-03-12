import {twMerge} from "tailwind-merge";
import {UsePathfinding} from "../hooks/use-pathfinding.tsx";
import {MAX_COLS, MAX_ROWS} from "../utils/Constants.ts";
import {Tile} from "./tile.tsx";

export const Grid = () => {
	const {grid} = UsePathfinding()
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
						const {row, isWall, isStart,isPath ,isEnd,isTraversed, col} = tile
						return (
							<Tile isWall={isWall} isStart={isStart} isTraversed={isTraversed} row={row} isEnd={isEnd} col={col} isPath={isPath}  key={tileIndex}/>
						)
					})}
				</div>
			))}
		</div>
	);
};
