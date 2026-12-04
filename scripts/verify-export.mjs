import fs from 'node:fs';
import crypto from 'node:crypto';
const config=JSON.parse(fs.readFileSync('public/game/gbstudio.json','utf8'));
const rom=fs.readFileSync('public/game/'+config.rom);
if(rom.length<32768||rom[0x143]!==0xc0)throw Error('Expected genuine color-only Game Boy cartridge');
for(const file of ['index.html','game/index.html','game/js/binjgb.wasm','game/js/binjgb.js','game/js/script.js'])if(!fs.existsSync('public/'+file))throw Error('Missing export: '+file);
console.log('Official web export verified. ROM SHA-256: '+crypto.createHash('sha256').update(rom).digest('hex'));
