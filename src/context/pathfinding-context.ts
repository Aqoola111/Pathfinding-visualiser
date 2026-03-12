import {createContext} from "react";
import type {AlgorithmType, GridType, MazeType} from "../utils/types.ts";

interface PathfindingContextInterface {
	algorithm: AlgorithmType;
	setAlgorithm: (algorithm: AlgorithmType) => void;
	maze: MazeType;
	setMaze: (maze: MazeType) => void;
	grid: GridType;
	setGrid: (grid: GridType) => void;
	isGraphVisualised: boolean;
	setIsGraphVisualised: (isGraphVisualised: boolean) => void;
}

export const PathfindingContext = createContext<PathfindingContextInterface | undefined>(undefined)