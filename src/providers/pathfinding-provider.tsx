import {type ReactNode, useState} from "react";
import {PathfindingContext} from "../context/pathfinding-context.ts";
import {END_TILE_CONFIGURATION, START_TILE_CONFIGURATION} from "../utils/Constants.ts";
import {createGrid} from "../utils/helpers.ts";
import type {AlgorithmType, GridType, MazeType} from "../utils/types.ts";


export const PathfindingProvider = ({children}: { children: ReactNode }) => {
	const [algorithm, setAlgorithm] = useState<AlgorithmType>("BFS");
	const [maze, setMaze] = useState<MazeType>("NONE")
	const [grid, setGrid] = useState<GridType>(createGrid(START_TILE_CONFIGURATION, END_TILE_CONFIGURATION))
	const [isGraphVisualised, setIsGraphVisualised] = useState<boolean>(false)
	
	return (
		<PathfindingContext.Provider value={{
			grid,
			isGraphVisualised,
			maze,
			setGrid,
			setMaze,
			setAlgorithm,
			setIsGraphVisualised,
			algorithm
		}}>
			{children}
		</PathfindingContext.Provider>
	)
}