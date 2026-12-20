import { lazy, Suspense } from "react";
import "@style/pages/Library.sass";
import "@style/Playlists.sass";
import Loader from "../Loader";

const Playlists = lazy(() => import("../Playlists"));

function Library() {

	return (
		<Suspense fallback={<Loader />}>
			<Playlists />
		</Suspense>
	);
}

export default Library;
