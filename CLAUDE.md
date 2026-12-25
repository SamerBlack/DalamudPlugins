# Install link

Only Tabletop Chess is listed, because the user wants it that way. Raid Tools and Timeline Reminders are installed from the `repo.json` in their own repositories.

`repo.json` is made by `update.mjs` from the `repo.json` of each project in `plugins.json`. Never edit it by hand. The plugins themselves live in their own repositories, next to this folder.

## After a plugin's release is pushed
1. `node update.mjs`
2. Commit and push to `master`. Until then, people with this link don't get the update.

## A new plugin
Its own public repository needs `repo.json` on `master` and the zip on its GitHub Releases page, as in `../TabletopChessFFXIV`. Add the repository's name to `plugins.json` and a line to `README.md`, then do the steps above.

Don't push unless the user says so.
