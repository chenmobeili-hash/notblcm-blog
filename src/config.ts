import type {
	ExpressiveCodeConfig,
	LicenseConfig,
	NavBarConfig,
	ProfileConfig,
	SiteConfig,
} from "./types/config";
import { LinkPreset } from "./types/config";

export const siteConfig: SiteConfig = {
	title: "Notblcm Blog",
	subtitle: "记录折腾、技术与日常",
	lang: "zh_CN",
	themeColor: {
		hue: 220,
		fixed: false,
	},
	banner: {
		enable: true,
		src: "assets/images/banner-observatory.jpg",
		position: "center",
		credit: {
			enable: false,
			text: "",
			url: "",
		},
	},
	toc: {
		enable: true,
		depth: 2,
	},
	favicon: [],
};

export const navBarConfig: NavBarConfig = {
	links: [
		LinkPreset.Home,
		LinkPreset.Archive,
		LinkPreset.About,
		{
			name: "AI 对话",
			url: "https://chat.notblcm.com",
			external: true,
		},
	],
};

export const profileConfig: ProfileConfig = {
	avatar: "assets/images/demo-avatar.png",
	name: "blcm",
	bio: "折腾服务器、AI 与各种有趣的小工具。",
	links: [
		{
			name: "Notblcm Lab",
			icon: "fa6-solid:comments",
			url: "https://chat.notblcm.com",
		},
	],
};

export const licenseConfig: LicenseConfig = {
	enable: true,
	name: "CC BY-NC-SA 4.0",
	url: "https://creativecommons.org/licenses/by-nc-sa/4.0/",
};

export const expressiveCodeConfig: ExpressiveCodeConfig = {
	theme: "github-dark",
};
