#!/bin/bash
# Mette insieme il palco 3D in un solo file: assets/main/palco3d/palco3d.js. Servono esbuild e three.js r170 (percorsi in ESBUILD e THREE).
# Il gioco non ne ha bisogno: il file costruito sta nel repository. Va rifatto solo quando cambia qualcosa in palco3d.
cd "$(dirname "$0")/.." || exit 1
ESBUILD=${ESBUILD:-$(ls /opt/npm-tools/node_modules/esbuild/bin/esbuild ../node_modules/esbuild/bin/esbuild 2>/dev/null | head -1)}
THREE=${THREE:-$(ls /home/claude/legends/three/repo/build/three.module.min.js ../node_modules/three/build/three.module.min.js 2>/dev/null | head -1)}
OUT=../assets/main/palco3d/palco3d.js
IMPRONTA=$(node strumenti/impronta.mjs) || exit 1
node "$ESBUILD" gioco.js --bundle --minify --format=iife --target=es2020 --alias:three="$THREE" --legal-comments=inline --line-limit=150 \
  --banner:js="/* Palco 3D di Tiny Track Rivals. Contiene three.js r170 (MIT). Sorgenti: $IMPRONTA */" --outfile=$OUT --log-level=warning || exit 1
echo "$OUT $(($(wc -c < $OUT) / 1024)) KB"
