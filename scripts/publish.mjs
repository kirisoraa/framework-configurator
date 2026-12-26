// node scripts/publish.mjs "message"   pushes the source to main and the built site to gh-pages of the public repository.
// Works from a fresh clone each time and never force-pushes. Only the files listed here are published: no photos, notes or logs.
import { execFileSync as run } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const REPO = 'https://github.com/kirisoraa/framework-configurator.git', ROOT = path.resolve(import.meta.dirname, '..'), message = process.argv[2], dry = process.argv.includes('--dry');
const SOURCE = ['.github/FUNDING.yml', '.gitignore', 'CREDITS.md', 'LICENSE', 'README.md', 'docs', 'package.json', 'package-lock.json', 'shoot.mjs', 'test.mjs', 'cad', 'public', 'scripts', 'src'];
if (!message) throw new Error('Give a commit message.');
const sh = (cwd, ...a) => run(a[0], a.slice(1), { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] }).trim(), git = (cwd, ...a) => sh(cwd, 'git', '-c', 'credential.helper=', '-c', 'credential.helper=!gh auth git-credential', ...a);
if (sh(ROOT, 'git', 'status', '--porcelain')) throw new Error('Commit the changes first.');
sh(ROOT, 'node', 'scripts/build.mjs'); const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'publish-'));
try {
  for (const branch of ['main', 'gh-pages']) {
    const dir = path.join(tmp, branch); git(tmp, 'clone', '-q', '--branch', branch, '--single-branch', REPO, dir);
    const [name, email] = sh(dir, 'git', 'log', '-1', '--format=%an%n%ae').split('\n'); sh(dir, 'git', 'config', 'user.name', name); sh(dir, 'git', 'config', 'user.email', email);
    for (const f of fs.readdirSync(dir)) if (f !== '.git' && f !== '.github') fs.rmSync(path.join(dir, f), { recursive: true });
    if (branch === 'main') { for (const f of sh(ROOT, 'git', 'ls-files', '--', ...SOURCE).split('\n')) { fs.mkdirSync(path.dirname(path.join(dir, f)), { recursive: true }); fs.copyFileSync(path.join(ROOT, f), path.join(dir, f)); } }
    else fs.cpSync(path.join(ROOT, 'dist'), dir, { recursive: true });
    for (const f of sh(dir, 'git', 'ls-files', '-co', '--exclude-standard').split('\n')) if (/\.(m?js|css|html|md|json|py)$/.test(f) && fs.existsSync(path.join(dir, f)) && /\/home\/[a-z]|\/Users\/[a-z]/.test(fs.readFileSync(path.join(dir, f), 'utf8'))) throw new Error(`${branch}: ${f} contains a local path`);
    sh(dir, 'git', 'add', '-A'); const changed = sh(dir, 'git', 'diff', '--cached', '--stat'); console.log(`${branch}:\n${changed || 'no change'}`); if (!changed) continue;
    sh(dir, 'git', 'commit', '-q', '-m', message); if (!dry) { git(dir, 'push', '-q', 'origin', branch); console.log(`${branch} pushed ${sh(dir, 'git', 'rev-parse', '--short', 'HEAD')}`); }
  }
} finally { fs.rmSync(tmp, { recursive: true, force: true }); }
