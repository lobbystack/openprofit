// The /apps directory's categories and sidebar groups. Kept apart from the
// catalog (src/lib/apps.ts) because route config imports them, and route
// config ships in the main bundle on every page.

export const MAX_QUERY = 200;

export type CategoryId =
	| "frameworks"
	| "hosting"
	| "databases"
	| "auth"
	| "email"
	| "analytics"
	| "payments"
	| "ai"
	| "coding-agents"
	| "dev-tools"
	| "voice"
	| "home"
	| "privacy"
	| "office"
	| "design"
	| "small-business"
	| "agencies"
	| "contractors"
	| "ai-receptionists";

export type GroupId = "tech" | "home" | "business" | "receptionists";

export const GROUPS: {
	id: GroupId;
	label: string;
	categories: CategoryId[];
}[] = [
	{
		id: "tech",
		label: "Tech stack",
		categories: [
			"frameworks",
			"hosting",
			"databases",
			"auth",
			"email",
			"analytics",
			"payments",
			"ai",
			"coding-agents",
			"dev-tools",
			"voice",
		],
	},
	{
		id: "home",
		label: "Self-hosted and home",
		categories: ["home", "privacy"],
	},
	{
		id: "business",
		label: "Business",
		categories: [
			"small-business",
			"office",
			"design",
			"agencies",
			"contractors",
		],
	},
	{
		id: "receptionists",
		label: "AI receptionists",
		categories: ["ai-receptionists"],
	},
];

export const CATEGORIES: Record<CategoryId, string> = {
	frameworks: "Frameworks and runtimes",
	hosting: "Hosting and deploys",
	databases: "Databases and storage",
	auth: "Auth and security",
	email: "Email",
	analytics: "Analytics and monitoring",
	payments: "Payments",
	ai: "AI models and apps",
	"coding-agents": "Coding agents",
	"dev-tools": "Developer tools",
	voice: "Voice and phone",
	home: "Home and homelab",
	privacy: "Privacy and messaging",
	office: "Docs, notes and office",
	design: "Design and video",
	"small-business": "Small business",
	agencies: "Agencies",
	contractors: "Contractors",
	"ai-receptionists": "AI receptionists",
};
