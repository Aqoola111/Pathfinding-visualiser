import type {TileType} from "./types.ts";

export const MAX_ROWS = 39;
export const MAX_COLS = 49;

export const START_TILE_CONFIGURATION: TileType = {
	row: 1,
	col: 1,
	isEnd: false,
	isStart: false,
	isWall: false,
	distance: 0,
	isTraversed: false,
	isPath: false,
	parent: null
}

export const END_TILE_CONFIGURATION: TileType = {
	row: MAX_ROWS - 2,
	col: MAX_COLS - 2,
	isEnd: false,
	isStart: false,
	isWall: false,
	distance: 0,
	isTraversed: false,
	isPath: false,
	parent: null
}

export const TILE_STYLE = "lg:size-[17px] md:size-[15px] xs:size-[8px] size-[7px] border-t border-r border-sky-200";
export const TRAVERSED_TILE_STYLE = 'bg-cyan-400'
export const START_TILE_STYLE = 'bg-green-400'
export const END_TILE_STYLE = 'bg-red-400'
export const WALL_TILE_STYLE = 'bg-gray-400'
export const PATH_TILE_STYLE = 'bg-green-500'