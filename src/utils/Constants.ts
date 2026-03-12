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