import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const linksFile = resolve(process.cwd(), 'public/links.json');
const folderSlugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

interface LinkFolderInput {
	slug?: unknown;
	label?: unknown;
	description?: unknown;
	folders?: unknown;
}

export interface LinkFolderRoute {
	path: string[];
	label: string;
	description?: string;
	breadcrumbs: Array<{ label: string; href: string }>;
}

function readFolders(): unknown[] {
	const contents = JSON.parse(readFileSync(linksFile, 'utf8')) as { folders?: unknown };
	if (contents.folders == null) return [];
	if (!Array.isArray(contents.folders)) {
		throw new Error('The "folders" field in public/links.json must be an array.');
	}
	return contents.folders;
}

export function getLinkFolderRoutes(): LinkFolderRoute[] {
	const routes: LinkFolderRoute[] = [];

	function visit(
		folders: unknown[],
		parentPath: string[],
		breadcrumbs: Array<{ label: string; href: string }>,
	) {
		const seenSlugs = new Set<string>();

		for (const [index, candidate] of folders.entries()) {
			if (!candidate || typeof candidate !== 'object' || Array.isArray(candidate)) {
				throw new Error(`Folder ${index + 1} must be an object in public/links.json.`);
			}

			const folder = candidate as LinkFolderInput;
			const slug = typeof folder.slug === 'string' ? folder.slug.trim() : '';
			const label = typeof folder.label === 'string' ? folder.label.trim() : '';
			if (!folderSlugPattern.test(slug)) {
				throw new Error(`Folder "${label || index + 1}" needs a lowercase kebab-case slug in public/links.json.`);
			}
			if (!label) {
				throw new Error(`Folder "${slug}" needs a non-empty label in public/links.json.`);
			}
			if (seenSlugs.has(slug)) {
				throw new Error(`Folder slug "${slug}" is duplicated at the same level in public/links.json.`);
			}
			seenSlugs.add(slug);

			const path = [...parentPath, slug];
			const href = `/links/${path.map(encodeURIComponent).join('/')}`;
			const route: LinkFolderRoute = {
				path,
				label,
				breadcrumbs,
			};
			if (typeof folder.description === 'string' && folder.description.trim()) {
				route.description = folder.description.trim();
			}
			routes.push(route);

			if (folder.folders == null) continue;
			if (!Array.isArray(folder.folders)) {
				throw new Error(`The "folders" field on "${label}" must be an array in public/links.json.`);
			}
			visit(folder.folders, path, [...breadcrumbs, { label, href }]);
		}
	}

	visit(readFolders(), [], []);
	return routes;
}
