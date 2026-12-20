import { invoke } from "@tauri-apps/api/core";
import { useEffect, useState } from "react";
import { MusicFile } from "../structs";
import { add_song, Song } from "./web_handler";

function music(folder_path?: string) {
	const [music, setMusic] = useState<MusicFile[]>([]);
	const [path, setPath] = useState<any>();
	const [ready, setReady] = useState(false);
	const [err, setErr] = useState("");

	useEffect(() => {
		if (!path) return;

		const loadDefaultPath = async () => {
			try {
				let res = await invoke<string>("music_dir");
				console.log("Res: ", res);
				setPath(res);
				setReady(true);
			} catch (error) {
				console.error(error);
			}
		};

		loadDefaultPath();
	}, []);
	console.log("Default path: ", path);

	let music_path;
	useEffect(() => {
		if (!ready || !path) return;

		const loadMusic = async () => {
			try {
				const result = await invoke<string>("get_music_files", {
					musicPath: folder_path || path,
				});
				setMusic(JSON.parse(result));
				console.log("Music loaded");
			} catch (err) {
				console.warn("Failed to load music:", err);
				setErr("Failed to load music");
				console.log(err);
			}
		};

		loadMusic();
	}, [ready, path]);

	console.log("Music:", music);

	return {
		config: path,
		music: music,
		music_path: music_path,
		err: err,
		ready: ready,
		length: music.length,
	};
}

export function add_songs_into_db(list: Song[]) {
	for (let i: number = 0; i < list.length; i++) {
		add_song(list[i]);
	}
}

export default music;
