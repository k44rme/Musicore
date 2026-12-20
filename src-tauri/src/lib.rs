// Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
#![allow(warnings)]
use tauri::fs::Scope;
use tauri_plugin_fs::FsExt;
use webserver;

mod cache;
mod config;
mod music;
mod profile;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
	tauri::Builder
		::default()
		.plugin(tauri_plugin_os::init())
		.plugin(tauri_plugin_opener::init())
		.plugin(tauri_plugin_fs::init())
		.plugin(tauri_plugin_dialog::init())
		.plugin(tauri_plugin_http::init())
		.invoke_handler(
			tauri::generate_handler![
				music::get_music_files,
				music::count_music_files,
				music::music_dir,

				config::read_config,
				config::edit_music_path,
				config::create_config,
				config::get_music,

				profile::get_profile_info,
				profile::edit_profile
			]
		)
		.setup(|app| {
			// Start server in a background task so it doesn't block UI
			let handle = app.handle().clone();
			std::thread::spawn(move || {
				/* if let Err(e) = webserver::run() {
					eprintln!("Server error: {e}");
				} */
				webserver::run();
			});

			Ok(())
		})
		.run(tauri::generate_context!())
		.expect("error while running tauri application");
}
