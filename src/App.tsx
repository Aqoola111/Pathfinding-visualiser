import {Grid} from "./components/grid.tsx";
import {PathfindingProvider} from "./providers/pathfinding-provider.tsx";
import {SpeedProvider} from "./providers/speed-provider.tsx";
import {TileProvider} from "./providers/tile-provider.tsx";

function App() {
	return (
		<PathfindingProvider>
			<TileProvider>
				<SpeedProvider>
					<div className='h-screen w-screen flex flex-col bg-gray-50'>
						<Grid/>
					</div>
				</SpeedProvider>
			</TileProvider>
		</PathfindingProvider>
	)
}

export default App
