import {
	END_TILE_STYLE, MAX_ROWS,
	PATH_TILE_STYLE,
	START_TILE_STYLE, TILE_STYLE,
	TRAVERSED_TILE_STYLE,
	WALL_TILE_STYLE
} from "../utils/Constants.ts";
import {cn} from "../utils/helpers.ts";
import type {TileType} from "../utils/types.ts";

type omittedTileType = Omit<TileType, 'parent' | 'distance'>

type tileProps = omittedTileType & {
	handleMouseDown: (row: number, col: number) => void;
	handleMouseUp: (row: number, col: number) => void;
	handleMouseEnter: (row: number, col: number) => void;
}

export const Tile = ({
						 row,
						 col,
						 isStart,
						 isWall,
						 isEnd,
						 isPath,
						 isTraversed,
						 handleMouseEnter,
						 handleMouseDown,
						 handleMouseUp
					 }: tileProps) => {
	
	return (
		<div
			onMouseUp={() => handleMouseUp(row, col)}
			onMouseDown={() => handleMouseDown(row, col)}
			onMouseEnter={() => handleMouseEnter(row, col)}
			id={`${row}-${col}`} className={cn('',
			TILE_STYLE,
			isEnd && END_TILE_STYLE,
			isStart && START_TILE_STYLE,
			isPath && PATH_TILE_STYLE,
			isWall && WALL_TILE_STYLE,
			isTraversed && TRAVERSED_TILE_STYLE,
			row === MAX_ROWS - 1 && 'border-b',
			col === 0 && 'border-l'
		)}/>
	);
};
