import {
	siAndroidstudio,
	siBootstrap,
	siClaude,
	siCpanel,
	siCss,
	siCursor,
	siDjango,
	siGit,
	siGithub,
	siHtml5,
	siJavascript,
	siJquery,
	siLaravel,
	siMariadb,
	siMysql,
	siNextdotjs,
	siNodedotjs,
	siPhp,
	siPostman,
	siPython,
	siReact,
	siSourcetree,
	siSqlite,
	siSupabase,
	siTailwindcss,
	siTypescript,
	siVercel,
	siVite,
	siVscodium,
	siXampp,
	siZedindustries
} from 'simple-icons';

type TechIcon = { path: string; color: string };

const map: Record<string, { icon: { path: string; hex: string } }> = {
	TypeScript: { icon: siTypescript },
	JavaScript: { icon: siJavascript },
	Python: { icon: siPython },
	PHP: { icon: siPhp },
	HTML: { icon: siHtml5 },
	CSS: { icon: siCss },
	React: { icon: siReact },
	'Next.js': { icon: siNextdotjs },
	'Tailwind CSS': { icon: siTailwindcss },
	Bootstrap: { icon: siBootstrap },
	Vite: { icon: siVite },
	jQuery: { icon: siJquery },
	Django: { icon: siDjango },
	Laravel: { icon: siLaravel },
	'Node.js': { icon: siNodedotjs },
	MySQL: { icon: siMysql },
	MariaDB: { icon: siMariadb },
	SQLite: { icon: siSqlite },
	Supabase: { icon: siSupabase },
	Vercel: { icon: siVercel },
	v0: { icon: siVercel },
	cPanel: { icon: siCpanel },
	'Claude AI': { icon: siClaude },
	'Claude Code': { icon: siClaude },
	Git: { icon: siGit },
	GitHub: { icon: siGithub },
	'GitHub Desktop': { icon: siGithub },
	'VS Code': { icon: siVscodium },
	Cursor: { icon: siCursor },
	Zed: { icon: siZedindustries },
	'Android Studio': { icon: siAndroidstudio },
	Sourcetree: { icon: siSourcetree },
	'MySQL Workbench': { icon: siMysql },
	XAMPP: { icon: siXampp },
	Postman: { icon: siPostman }
};

export function techIcon(name: string): TechIcon | null {
	const entry = map[name];
	if (!entry) return null;
	return { path: entry.icon.path, color: `#${entry.icon.hex}` };
}
