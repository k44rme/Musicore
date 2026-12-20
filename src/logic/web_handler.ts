import { fetch } from "@tauri-apps/plugin-http";
import { URLSearchParams } from "url";

// ---------------------------------------------------------------------------
// ------------------------------ Song Handlers ------------------------------
// ---------------------------------------------------------------------------

const domain = "http://127.0.0.1:618";

export interface Song {
	id: number;
	title: string;
	artist: string;
	img: string;
	duration: string;
	source: string;
}

export async function songs({id, title_like = "", artist = "", limit = ""}: {id?: string, title_like?: string, artist?: string, limit?: string}): Promise<Song[]> {
	let url = new URL(`${domain}/song/all`);

	if (id) url.searchParams.set("id", id)
	if (title_like) url.searchParams.set("title_like", title_like)
	if (artist) url.searchParams.set("artist", artist)
	if (limit) url.searchParams.set("limit", limit)

	const response = await fetch(url, {
		method: "GET",
		headers: {
			"Content-Type": "application/json",
		},
	});

	if (!response.ok) {
		throw new Error("Failed to get all songs");
	}

	return (await response.json()) as Song[];
}

export async function add_song(song: Song): Promise<void> {
	const response = await fetch(`${domain}/song/new`, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			Accept: "application/json",
		},
		body: JSON.stringify(song),
	});

	if (!response.ok) {
		throw new Error("Failed to add song");
	}
}

export async function update_song({
	filter,
	condition,
}: {
	filter: string;
	condition: string;
}) {
	const response = await fetch(`${domain}/song/update`, {
		method: "PATCH",
		headers: {
			"Content-Type": "application/json",
			Accept: "application/json",
		},
		body: JSON.stringify({ statement: filter, condition }),
	});

	if (!response.ok) {
		throw new Error("Failed to update song");
	}
}

export async function delete_song(id: number) {
	const response = await fetch(`${domain}/song/delete`, {
		method: "DELETE",
		headers: {
			"Content-Type": "application/json",
			Accept: "application/json",
		},
		body: JSON.stringify(id),
	});

	if (!response.ok) {
		throw new Error("Failed to delete song");
	}
}

// -------------------------------------------------------------------------------
// ------------------------------ Playlist Handlers ------------------------------
// -------------------------------------------------------------------------------

export interface Playlist {
	id: number;
	name: string;
	author: string;
	img: string;
	song_list: number[] | [];
}

export async function playlists({id, name_like = "", author = "", limit = "10"}: {id?: string, name_like?: string, author?: string, limit?: string}): Promise<Playlist[]> {
	const url = new URL(`${domain}/playlist/all`)

	if (id) url.searchParams.set("id", id)
	if(name_like) url.searchParams.set("name_like", name_like)
	if(author) url.searchParams.set("author", author)
	if(limit) url.searchParams.set("limit", limit)

	const response = await fetch(url, {
		// In this case, method POST is necessary, because requests with GET method can't have a body
		method: "GET",
		headers: {
			"Content-Type": "application/json",
			Accept: "application/json",
		}
	});

	if (!response.ok) {
		console.error("Failed to get all playlists. Url: ", url);
	}

	return (await response.json()) as Playlist[];
}

export async function add_playlist(playlist: Playlist): Promise<void> {
	const response = await fetch(`${domain}/playlist/new`, {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			Accept: "application/json",
		},
		body: JSON.stringify(playlist),
	});

	if (!response.ok) {
		throw new Error("Failed to add playlist");
	}
}

export async function update_playlist({
	filter,
	condition,
}: {
	filter: string;
	condition: string;
}) {
	const response = await fetch(`${domain}/playlist/update`, {
		method: "PATCH",
		headers: {
			"Content-Type": "application/json",
			Accept: "application/json",
		},
		body: JSON.stringify({ statement: filter, condition }),
	});

	if (!response.ok) {
		throw new Error("Failed to update playlist");
	}
}

export async function delete_playlist(id: number) {
	const response = await fetch(`${domain}/playlist/delete`, {
		method: "DELETE",
		headers: {
			"Content-Type": "application/json",
			Accept: "application/json",
		},
		body: JSON.stringify(id),
	});

	if (!response.ok) {
		throw new Error("Failed to delete playlist");
	}
}
