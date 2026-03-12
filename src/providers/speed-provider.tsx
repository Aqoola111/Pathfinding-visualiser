import {type ReactNode, useState} from "react";
import {SpeedContext} from "../context/speed-context.ts";
import type {SpeedType} from "../utils/types.ts";

export const SpeedProvider = ({children}: { children: ReactNode }) => {
	const [speed, setSpeed] = useState<SpeedType>(1)
	
	return (
		<SpeedContext.Provider value={{speed, setSpeed}}>
			{children}
		</SpeedContext.Provider>
	)
}