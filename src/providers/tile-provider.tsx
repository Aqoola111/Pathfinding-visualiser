import {type ReactNode, useState} from "react";
import {TileContext} from "../context/tile-context.ts";
import {END_TILE_CONFIGURATION, START_TILE_CONFIGURATION} from "../utils/Constants.ts";
import type {TileType} from "../utils/types.ts";

export const TileProvider = ({children}: { children: ReactNode }) => {
	const [startTile, setStartTile] = useState<TileType>(START_TILE_CONFIGURATION)
	const [endTile, setEndTile] = useState<TileType>(END_TILE_CONFIGURATION)
	return (
		<TileContext.Provider value={{endTile, startTile, setEndTile, setStartTile}}>
			{children}
		</TileContext.Provider>
	)
}