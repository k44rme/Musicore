import "@style/Playlists.sass";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Playlist, playlists } from "../logic/web_handler";

function Playlists({ condition = {} }: { condition?: { name_like?: string, author?: string, Limit?: number } }) {
	const [content, setContent] = useState<Playlist[]>();
	/* let content = [
        /* {"name": "Любимое", "img": null},
        {"name": "Избранное", "img": null},
        {"name": "Von Ihrem Geräte", img: null}
    ] */

	useEffect(() => {
		const loadPlaylists = async () => {
			try {
				let res = await playlists(condition);
				setContent(res);
			} catch (error) {
				console.log(error);
			}
		};

		loadPlaylists();
	}, []);

	if (content) {
		console.log("Content: ", content);
		return (
			<div className="playlists">
				{content.map((item: any) => {
					const id = item.id;
					const playlists = `playlist playlist-${id}`;
					return (
						<div className={playlists} key={id}>
							<img src={item.img ?? null} alt="" className="playlist-img" />
							<div className="playlist-details">
								<h3
									key={`${id}-title`}
									className="playlist-label"
								>
									<Link to={`${window.location.origin}/playlist/${id}`}>
										{item.name}
									</Link>
								</h3>
								<p className="playlist-author">{item.author}</p>
							</div>
						</div>
					);
				})}
			</div>
		);
	}

	return <></>;
}

export default Playlists;
