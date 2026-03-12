import {useContext} from "react";
import {SpeedContext} from "../context/speed-context.ts";

export const UseSpeed = () => {
	const context = useContext(SpeedContext);
	if (!context) {
		throw new Error('useSpeed must be used within SpeedProvider')
	}
	return context;
};
