import {PathfindingProvider} from "./providers/pathfinding-provider.tsx";
import {SpeedProvider} from "./providers/speed-provider.tsx";
import {TileProvider} from "./providers/tile-provider.tsx";

function App() {
	return (
		<PathfindingProvider>
			<TileProvider>
				<SpeedProvider>
					<div className='bg-blue-400 w-screen h-screen'>
						Hello
					</div>
				</SpeedProvider>
			</TileProvider>
		</PathfindingProvider>
	)
}

export default App
