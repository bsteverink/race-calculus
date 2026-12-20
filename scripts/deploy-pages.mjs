import { execSync } from "node:child_process";
import { cpSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

execSync("npm run build:pages", { stdio: "inherit" });

const dir = mkdtempSync(join(tmpdir(), "race-pages-"));
cpSync("pages-dist", dir, { recursive: true });

const remote = execSync("git remote get-url origin", { encoding: "utf8" }).trim();
execSync("git init -b gh-pages", { cwd: dir, stdio: "inherit" });
execSync("git add -A", { cwd: dir, stdio: "inherit" });
execSync('git commit -m "Deploy GitHub Pages package"', { cwd: dir, stdio: "inherit" });
execSync(`git push ${remote} gh-pages`, { cwd: dir, stdio: "inherit" });
rmSync(dir, { recursive: true, force: true });

console.log("Pushed pages-dist to the gh-pages branch.");
