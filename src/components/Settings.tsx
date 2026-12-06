import "@style/Settings.sass";
import Icon from "./Icon";
import { useTranslation } from "react-i18next";
import { ChangeEventHandler, SubmitEventHandler, useState } from "react";

function Setting({
	title,
	desc,
	type,
	className,
	id,
	value,
	itemClassName,
	dropdownName,
	onChange,
	selected,
	inputSubmit,
	defaultValue
}: {
	title: string;
	desc: string;
	type: "dropdown" | "text" | "slider";
	className?: string;
	id?: string;
	value?: { value: string; label: string }[];
	itemClassName?: string;
	defaultValue?: string;
	onChange?: ChangeEventHandler<HTMLSelectElement, HTMLSelectElement>;
	dropdownName?: string;
	selected?: string;
	inputSubmit?: SubmitEventHandler<HTMLFormElement>;
}) {
	switch (type) {
		case "text":
			const [val, setVal] = useState(defaultValue);
			return (
				<form className={className} id={id} onSubmit={inputSubmit}>
					<h2 className="setting-title">{title}</h2>
					<div className="value-wrapper">
						<input
							type="text"
							name={className + "-input"}
							className={itemClassName}
							value={val}
							onChange={(e) => setVal(e.target.value)}
						/>
						<button type="submit">Ok</button>
					</div>
					<span className="setting-desc">{desc}</span>
				</form>
			);
		case "dropdown":
			if (!value) return;
			return (
				<div className={"setting " + className} id={id}>
					<div className="setting-wrapper">
						<span className="setting-title">{title}</span>
						<select
							className={itemClassName}
							onChange={onChange}
							name={dropdownName}
							defaultValue={selected}
						>
							{value.map((item, index) => {
								return (
									<option
										key={index}
										className="dropdown-item"
										value={item.value}
									>
										{item.label}
									</option>
								);
							})}
						</select>
						<span className="setting-desc">{desc}</span>
					</div>
				</div>
			);
		case "slider":
			return <></>;
	}
}

function Settings() {
	function switch_to(next_tab: string) {
		const settings = document.querySelector(
			".settings-categories",
		) as HTMLDivElement;

		settings.dataset.current = next_tab;
	}

	const { t, i18n } = useTranslation("settings");

	return (
		<dialog id="settings" popover="">
			<button
				type="button"
				popoverTarget="settings"
				popoverTargetAction="hide"
			>
				<Icon icon="close" />
			</button>
			<div className="settings-wrapper">
				<div className="settings-categories" data-current="general">
					<input
						type="search"
						name="settings-search"
						id="settings-searcher"
					/>
					<div
						className="general-settings vertical-tab-item"
						onClick={() => switch_to("general")}
					>
						<svg
							width="17"
							height="17"
							viewBox="0 0 25 25"
							fill="none"
							xmlns="http://www.w3.org/2000/svg"
							className="general-settings-icon"
							style={{ marginRight: "3px", paddingTop: "1px" }}
						>
							<path
								fillRule="evenodd"
								clipRule="evenodd"
								d="M25 12.5C25 19.4037 19.4037 25 12.5 25C5.59625 25 0 19.4037 0 12.5C0 5.59625 5.59625 0 12.5 0C19.4037 0 25 5.59625 25 12.5ZM16.25 8.75C16.25 9.74456 15.8549 10.6984 15.1517 11.4017C14.4484 12.1049 13.4946 12.5 12.5 12.5C11.5054 12.5 10.5516 12.1049 9.84835 11.4017C9.14509 10.6984 8.75 9.74456 8.75 8.75C8.75 7.75544 9.14509 6.80161 9.84835 6.09835C10.5516 5.39509 11.5054 5 12.5 5C13.4946 5 14.4484 5.39509 15.1517 6.09835C15.8549 6.80161 16.25 7.75544 16.25 8.75ZM12.5 23.125C14.6453 23.1284 16.741 22.4793 18.5087 21.2637C19.2637 20.745 19.5862 19.7575 19.1462 18.9538C18.2375 17.2875 16.3625 16.25 12.5 16.25C8.6375 16.25 6.7625 17.2875 5.8525 18.9538C5.41375 19.7575 5.73625 20.745 6.49125 21.2637C8.259 22.4793 10.3547 23.1284 12.5 23.125Z"
								fill="currentColor"
							/>
						</svg>
						<span className="general-settings-title">
							{t("vertical_tab.general")}
						</span>
					</div>
					<div
						className="profile-settings vertical-tab-item"
						onClick={() => switch_to("profile")}
					>
						{t("vertical_tab.profile")}
					</div>
				</div>
				<div className="main-settings-container">
					<div id="general">
						<h2 className="general-setting-header">
							{t("main_tab.app")}
						</h2>
						<Setting
							title={t("main_tab.lang.name")}
							desc={t("main_tab.lang.desc")}
							className="language-setting"
							type="dropdown"
							value={[
								{
									value: "en",
									label: "English",
								},
								{
									value: "ru",
									label: "Русский",
								},
							]}
							dropdownName="language_selector"
							onChange={(e) => {
								i18n.changeLanguage(e.target.value);
								localStorage.setItem(
									"i18nextLng",
									e.target.value,
								);
							}}
							selected={localStorage.getItem("i18nextLng") || ""}
						/>
						<Setting
							title={t("main_tab.theme.name")}
							desc={t("main_tab.theme.desc")}
							className="language-setting"
							type="dropdown"
							value={[
								{
									value: "musicore_beach",
									label: "Musicore Beach",
								},
								{
									value: "night_beach",
									label: "Musicore Night Beach",
								},
								{
									value: "gruvbox",
									label: "Gruvbox",
								},
							]}
							dropdownName="language_selector"
							onChange={(e) => {
								localStorage.setItem(
									"user_theme",
									e.target.value,
								);
							}}
							selected={localStorage.getItem("user_theme") || ""}
						/>
						<Setting
							title="Music"
							desc="Select main music path"
							type="text"
							className="main-music-setting"
							itemClassName="main-music-setting-value"
							inputSubmit={(e) => {
								e.preventDefault()
								localStorage.setItem(
									"main_music_path",
									e.target.value || "",
								);
								console.log("Data set successfully");
							}}
							defaultValue={localStorage.getItem("main-music-path") || ""}
						/>
					</div>
				</div>
			</div>
		</dialog>
	);
}

export default Settings;
