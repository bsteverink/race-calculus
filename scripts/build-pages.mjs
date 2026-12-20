import { writeFileSync } from "node:fs";
import { build } from "vite";

await build({
  base: "./",
  build: {
    outDir: "pages-dist",
    emptyOutDir: true,
  },
});

writeFileSync("pages-dist/.nojekyll", "");
writeFileSync(
  "pages-dist/README.md",
  `# RekenRace GitHub Pages package

Deze map is de kant-en-klare site. Host de inhoud van \`pages-dist\` als root van GitHub Pages.

Lokaal controleren:

\`\`\`bash
npx serve pages-dist
\`\`\`
`
);
