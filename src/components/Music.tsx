import { Link } from "react-router-dom";
import { MusicFile } from "../structs";
import { useEffect, useRef, useState } from "react";
import "../structs";
import "@style/Music.sass";
import Icon from "./Icon";
import music_fn from "../logic/music";

function Music({ folders }: { folders?: string[] }) {
	const music = folders
		? folders.flatMap((folder) => music_fn(folder).music)
		: music_fn().music;

	const [visibleSongsCount, setVisibleSongsCount] = useState(3);
	const IntersectionRef = useRef<HTMLDivElement>(null);

	let visibleSongs = music.slice(0, visibleSongsCount);

	useEffect(() => {
		const currentObserver = IntersectionRef.current;
		const observer = new IntersectionObserver(
			(entry) => {
				if (
					entry[0].isIntersecting &&
					visibleSongsCount < music.length
				) {
					setTimeout(() => {
						setVisibleSongsCount((prev) =>
							Math.min(prev + 10, music.length),
						);
					});
				}
			},
			{
				root: null,
				rootMargin: "0px",
				threshold: 0.75,
			},
		);

		if (currentObserver) observer.observe(currentObserver);

		return () => {
			if (currentObserver) observer.unobserve(currentObserver);
		};
	});

	if (music) {
		console.log("Config found, music is loading...");

		return (
			<div className="song-list" ref={IntersectionRef}>
				{visibleSongs.map((file: MusicFile, index: number) => {
					let queue = {
						index: index,
						file: music,
						volume: 50,
					};

					let song = "song song-" + (index + 1);
					return (
						<div
							key={file.file_name}
							className={song}
							ref={IntersectionRef}
						>
							{file.image == "" ? (
								<div className="none-song-cover">
									<span className="none-song-cover-background"></span>
									<Icon
										icon="music"
										className="none-song-cover-icon"
									/>
								</div>
							) : (
								<img
									src={
										"data:image/png;base64, " + file?.image
									}
									alt=""
									className="song-cover"
								/>
							)}
							<div className="song-info">
								<Link
									className="song-title"
									state={queue}
									to={`/play/${file.id}`}
								>
									{file.title}
								</Link>
								<p className="song-artist">{file.artist}</p>
							</div>
							<div className="song-duration">
								<span className="song-duration-label">
									{file.duration}
								</span>
							</div>
						</div>
					);
				})}
			</div>
		);
	}

	return <></>;
}

export default Music;
