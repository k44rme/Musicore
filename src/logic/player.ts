import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Config, MusicFile } from "../structs";
import { convertFileSrc, invoke } from "@tauri-apps/api/core";
import { Song } from "./web_handler";
import { resourceDir } from "@tauri-apps/api/path";

type Player = {
	index: number;
	file: Song[];
	volume: number;
};

function player() {
	const location = useLocation();
	const song = location.state as Player | undefined;
	const [config, setConfig] = useState<Config | null>(null);
	const [ready, setReady] = useState(false);

	const file = song?.file[song.index];

	useEffect(() => {
		let cancelled = false;
		const loadAudio = async () => {
			try {
				if (config == null) {
					let result = await invoke<string>("read_config");
					if (!cancelled) setConfig(JSON.parse(result));
				}
			} catch (err) {
				console.log(err);
			} finally {
				if (!cancelled) setReady(true);
			}
		};

		loadAudio();

		return () => {
			cancelled = true;
		};
	}, [config]);

	let RESOURCE_DIR: string | null = null;

	async function initResourceDir(): Promise<void> {
		try {
			RESOURCE_DIR = await resourceDir(); // e.g. "C:\\Program Files\\MyApp\\resources"
		} catch (e) {
			console.error("Failed to resolve resource dir:", e);
		}
	}

	const isExternalUrl = (s: string) => /^https?:\/\//i.test(s);
	const isAbsolutePath = (s: string) => /^(\/|[A-Za-z]:[\\/]|\\\\)/.test(s);

	function joinPath(base: string, rel: string): string {
		const sep = base.includes("\\") ? "\\" : "/";
		return `${base.replace(/[\\/]+$/, "")}${sep}${rel.replace(/^[\\/]+/, "")}`;
	}

	const initialize_song = (source: string): string => {
		if (!source) return "";

		let playableUrl: string;

		if (isExternalUrl(source)) {
			playableUrl = source; // https://… → unchanged
		} else if (isAbsolutePath(source)) {
			playableUrl = convertFileSrc(source); // already a real path
		} else {
			if (!RESOURCE_DIR) {
				console.warn(
					"Resource dir not initialized; cannot resolve:",
					source,
				);
        console.log("Initializing resource dir...");
        
        let init_res = async () => {
          initResourceDir()
        }

        init_res();
        console.log("Completed!");
				return "";
			}
			playableUrl = convertFileSrc(joinPath(RESOURCE_DIR, source)); // relative → absolute → asset URL
		}

		const cached = sessionStorage.getItem("audio");
		if (cached !== playableUrl)
			sessionStorage.setItem("audio", playableUrl);

		return playableUrl;
	};

	const audio_actions = (
		audio_ref: React.RefObject<HTMLAudioElement | null>,
		action: string,
	) => {
		let audio: HTMLAudioElement =
			audio_ref?.current ?? document.createElement("audio");
		switch (action) {
			case "play":
				audio.play();
				break;
			case "pause":
				audio.pause();
				break;
			case "get_currentTime":
				return audio.currentTime;
			case "get_duration":
				return audio.duration;
			case "is_paused":
				return audio.paused;
		}
	};

	return {
		init: initialize_song,
		actions: audio_actions,
		song: song,
		file: file,
		ready: ready,
	};
}

export default player;
