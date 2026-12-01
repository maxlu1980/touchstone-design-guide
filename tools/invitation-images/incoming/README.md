# Invitation photos to import · 邀請函照片匯入處

Save each image under its id from [prompts.json](../prompts.json)
(e.g. `invite-opening.png`; anything after the id, such as `-v2`, is ignored) and run

    python3 tools/import-invitation-images.py --source codex
    node tools/build.mjs

The importer crops and enlarges each photo, saves it as `assets/invitation/<id>.webp`,
records it in `provenance.json`, lists it in `app/invitation-images.js` and removes it
from this folder.

依 [prompts.json](../prompts.json) 的代號命名（例如 `invite-opening.png`；代號後的文字如 `-v2` 會被忽略），
再執行上面兩行指令。匯入程式會裁切、放大、存成 `assets/invitation/<id>.webp`，記錄來源，
加入 `app/invitation-images.js`，並清空此資料夾。
