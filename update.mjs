// Puts the repo.json of every project in plugins.json into one: node update.mjs
// Changes nothing if any of them has a problem, so a plugin never drops out of the list by accident.
import { readFileSync, writeFileSync } from "node:fs";

const here = (file) => new URL(file, import.meta.url);
const projects = JSON.parse(readFileSync(here("plugins.json"), "utf8"));

const plugins = (await Promise.all(projects.map(async (project) => {
  // Not raw.githubusercontent.com, which can be minutes behind after a push
  const answer = await fetch(`https://api.github.com/repos/SamerBlack/${project}/contents/repo.json`, { headers: { Accept: "application/vnd.github.raw+json", "User-Agent": "plugin-list" } });
  if (!answer.ok) throw new Error(`${project}: no public repo.json (${answer.status})`);
  const entries = await answer.json();
  for (const e of entries) {
    if (!e.InternalName || !e.AssemblyVersion || !e.DalamudApiLevel) throw new Error(`${project}: incomplete repo.json`);
    for (const link of [e.DownloadLinkInstall, e.DownloadLinkUpdate, e.IconUrl]) {
      const file = await fetch(link, { method: "HEAD" });
      if (!file.ok) throw new Error(`${project}: ${link} can't be downloaded (${file.status})`);
    }
  }
  return entries;
}))).flat();

if (new Set(plugins.map((e) => e.InternalName)).size !== plugins.length) throw new Error("two plugins have the same InternalName");
writeFileSync(here("repo.json"), JSON.stringify(plugins, null, 2) + "\n");
for (const e of plugins) console.log(e.Name, e.AssemblyVersion);
