// L'impronta dei sorgenti del palco: il file costruito la porta in testa, così un test si accorge se qualcuno cambia i sorgenti e non ricostruisce.
import crypto from 'node:crypto'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const qui = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), h = crypto.createHash('sha256');
for (const c of ['.', 'bagno-sprint', 'box-di-biliardo', 'colazione-turbo', 'desk-drift', 'motore'])
 for (const f of fs.readdirSync(path.join(qui, c)).filter(f => f.endsWith('.js')).sort()) h.update(c + '/' + f + '\0').update(fs.readFileSync(path.join(qui, c, f)));
console.log(h.digest('hex'));
