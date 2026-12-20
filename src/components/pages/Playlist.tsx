import { useEffect, useState } from "react";
import { Playlist, playlists } from "../../logic/web_handler";
import "@style/pages/Playlist.sass";
import Music from "../Music";

function PlaylistPage() {
	const [playlist, setPlaylist] = useState<Playlist>();

	const id = window.location.pathname.split("/playlist/").join("");

	console.log("Song List: ", playlist?.song_list);

	useEffect(() => {
		const loadPlaylist = async () => {
			try {
				let res = await playlists({ id });
				setPlaylist(res[0]);
			} catch (error) {
				console.error(error);
			}
		};

		loadPlaylist();
	}, []);

	return (
		<main className="page">
			<div className="information-wrapper">
				<div className="playlist-information">
					<img
						src={playlist?.img}
						alt=""
						className="playlist-cover"
					/>
					<div className="playlist-data-wrapper">
						<h1 className="playlist-label">{playlist?.name}</h1>
						<h3 className="playlist-author">{playlist?.author}</h3>
					</div>
				</div>
			</div>
			<div className="playlist-songs">
				<Music data={playlist?.song_list} />
			</div>
		</main>
	);
}

export default PlaylistPage;
