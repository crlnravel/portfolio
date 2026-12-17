export interface Tool {
	name: string;
	slug: string | null;
	src?: string;
	mono?: string;
}

export interface Project {
	name: string;
	platform: string;
	types: string[];
	description: string;
	contribution: string;
	tech: Tool[];
	image: string;
	imageFit?: 'cover' | 'contain';
	website: string | null;
	links?: { label: string; href: string }[];
}

/** Filter categories shown on the projects page, in display order. */
export const projectTypes = ['Web', 'Mobile', 'AI & ML', 'Research', 'DevOps', 'Open source'];

export const projects: Project[] = [
	{
		name: 'EduVate',
		platform: 'Web · Inclusive learning',
		types: ['Web', 'AI & ML'],
		description: "A voice-first learning platform that makes coursework more accessible for students with visual impairments, with voice navigation, audio materials, timed quizzes, and separate student and teacher dashboards.",
		contribution: "I worked as a full-stack developer in a team. My job was to co-design the accessibility features, build the interface and backend logic, and deploy the website.",
		tech: [
			{ name: 'React Router', slug: 'react-router' },
			{ name: 'NestJS', slug: 'nestjs' },
			{ name: 'PostgreSQL', slug: 'postgresql' },
			{ name: 'Prisma', slug: 'prisma' },
			{ name: 'Redis', slug: 'redis-icon' },
			{ name: 'OpenAI', slug: 'openai-icon' },
			{ name: 'Google TTS', slug: 'google-cloud' },
		],
		image: '/projects/eduvate-preview.webp',
		website: null,
	},
	{
		name: 'QuorumAI',
		platform: 'Web · Meeting intelligence',
		types: ['Web', 'AI & ML'],
		description: "An LLM-powered meeting platform that turns real-time recordings into transcripts, summaries, translations, meeting prep, and an interactive AI chat.",
		contribution: "I worked as a Software Engineer Intern on the Go backend. I built production services, authentication, SSE, and secure object storage access, and tuned our REST APIs and PostgreSQL queries along the way, cutting average API latency by about 40%.",
		tech: [
			{ name: 'Go', slug: 'go' },
			{ name: 'PostgreSQL', slug: 'postgresql' },
			{ name: 'Amazon S3', slug: 'aws-s3' },
		],
		image: '/projects/quorum-ai-landing.webp',
		imageFit: 'cover',
		website: 'https://quorum-ai.com',
	},
	{
		name: 'Indonesian ALPR Project',
		platform: 'Machine learning · Computer vision',
		types: ['AI & ML'],
		description: "A two-stage deep learning pipeline that detects Indonesian license plates and reads their characters. On the official validation splits, the detector reached 98.84% mAP@0.5 and the recognizer 98.40%.",
		contribution: "I built this entirely on my own, as a real production system rather than a side project. I trained both models, one that finds the plate and one that reads its characters, and exported them to run anywhere: PyTorch, ONNX, and TFLite.",
		tech: [
			{ name: 'YOLO11', slug: null, mono: 'YOLO' },
			{ name: 'PyTorch', slug: 'pytorch-icon' },
			{ name: 'ONNX', slug: null, mono: 'ONNX' },
			{ name: 'TFLite', slug: 'tensorflow' },
			{ name: 'OpenCV', slug: 'opencv' },
		],
		image: '/projects/indonesian-alpr-preview.webp',
		imageFit: 'contain',
		website: null,
		links: [
			{ label: 'Hugging Face detector', href: 'https://huggingface.co/carlravel/indonesian-plate-detector-yolo11' },
			{ label: 'Hugging Face recognizer', href: 'https://huggingface.co/carlravel/indonesian-plate-recognizer-yolo11' },
			{ label: 'GitHub source', href: 'https://github.com/crlnravel/indonesian-plate-alpr' },
		],
	},
	{
		name: 'Trisurya',
		platform: 'Research · E-government AI',
		types: ['AI & ML', 'Research', 'Web'],
		description: "An omnichannel chatbot for government and public-service information in Indonesian, Javanese, Sundanese, and Balinese, published at ICIMCIS 2024.",
		contribution: "I worked as an author of the paper. My job was to gather and scrape the data using automation, and to build the software architecture that serves the model. I also deployed it.",
		tech: [
			{ name: 'GPT-4 / GPT-4o', slug: 'openai-icon' },
			{ name: 'Neo4j', slug: 'neo4j' },
			{ name: 'PostgreSQL', slug: 'postgresql' },
			{ name: 'Next.js', slug: 'nextjs-icon' },
			{ name: 'nginx', slug: 'nginx' },
		],
		image: '/projects/trisurya-preview.webp',
		imageFit: 'contain',
		website: null,
	},
	{
		name: 'COMPFEST',
		platform: 'Web · IT event platform',
		types: ['Web', 'DevOps'],
		description: "COMPFEST is an annual, student-run IT event from the Faculty of Computer Science, Universitas Indonesia, held since 2009 and recognized as Indonesia's biggest IT event.",
		contribution: "I worked as Vice PIC (DevOps) in the Software Engineering Division. My job was to lead the web developers, strengthen development and deployment practices, build CI/CD pipelines, and automate repetitive operational work.",
		tech: [
			{ name: 'GitHub Actions', slug: 'github-actions' },
			{ name: 'Neon', slug: 'neon-icon' },
			{ name: 'Redis', slug: 'redis-icon' },
			{ name: 'Uptime Kuma', slug: null, src: '/logos/uptime-kuma.svg' },
			{ name: 'Resend', slug: null, src: '/logos/resend.svg' },
		],
		image: '/projects/compfest-preview.webp',
		website: null,
	},
	{
		name: 'Lookals',
		platform: 'Apple platforms',
		types: ['Mobile'],
		description: "A location-based social experience that helps newcomers explore unfamiliar places together.",
		contribution: "I worked as the tech lead. I started the project and set the technical direction with a layered SwiftUI architecture, built guided tours with MapKit routing and arrival detection, engineered live location sharing on a Node.js WebSocket server, and set up CI build checks for the team.",
		tech: [
			{ name: 'SwiftUI', slug: 'swift' },
			{ name: 'Node.js', slug: 'nodejs-icon' },
		],
		image: '/projects/LookalsPresentation.webp',
		website: null,
		links: [{ label: 'GitHub', href: 'https://github.com/crlnravel/lookals' }],
	},
	{
		name: 'RISTEK.Link',
		platform: 'Web · URL shortener',
		types: ['Web', 'Open source'],
		description: "A no-login, open-source URL shortener built around a simple paste, shorten, and copy workflow.",
		contribution: "I worked as the project lead. My job was to collaborate with the PM, help the team ship features, build the new QR system, and fix earlier architectural issues.",
		tech: [
			{ name: 'Next.js', slug: 'nextjs-icon' },
			{ name: 'TypeScript', slug: 'typescript-icon' },
			{ name: 'Tailwind CSS', slug: 'tailwind-icon' },
			{ name: 'Chakra UI', slug: null, src: '/logos/chakra-ui.svg' },
			{ name: 'Cloudflare Workers', slug: 'cloudflare-workers-icon' },
			{ name: 'Cloudflare KV', slug: 'cloudflare-icon' },
		],
		image: '/projects/ristek-link.webp',
		imageFit: 'contain',
		website: 'https://www.ristek.link/',
		links: [{ label: 'GitHub source', href: 'https://github.com/ristekoss/ristek-link' }],
	},
];

export const githubIcon = 'M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2.17c-3.2.7-3.87-1.54-3.87-1.54-.53-1.34-1.28-1.7-1.28-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.2 1.77 1.2 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.56-.29-5.26-1.28-5.26-5.69 0-1.26.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.12 3.04.74.8 1.19 1.82 1.19 3.08 0 4.42-2.7 5.4-5.27 5.69.42.36.78 1.08.78 2.18v3.23c0 .31.21.68.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z';
export const globeIcon = 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2Zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93Zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39Z';

export const actions = (project: Project) => [
	...(project.website ? [{ label: 'Visit website', href: project.website, icon: globeIcon }] : []),
	...(project.links ?? []).map((link) => ({
		label: link.label,
		href: link.href,
		icon: link.href.includes('github.com') ? githubIcon : globeIcon,
	})),
];

export const toolId = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** Identity of a tool for filtering: tools that share a logo (OpenAI and GPT-4) count as one. */
export const toolKey = (tool: Tool) => toolId(tool.slug ?? tool.src ?? tool.name);

/** Every distinct tool across all projects, in first-seen order. */
export const allTools: Tool[] = Array.from(
	new Map(projects.flatMap((project) => project.tech).map((tool) => [toolKey(tool), tool])).values(),
);
