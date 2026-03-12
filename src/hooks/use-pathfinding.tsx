import {useContext} from "react";
import {PathfindingContext} from "../context/pathfinding-context.ts";

export const UsePathfinding = () => {
	const context = useContext(PathfindingContext)
	if (!context) {
		throw new Error('usePathfinding must be used within PathfindingProvider')
	}
	return context
}
