import fs from 'node:fs';
fs.cpSync('build/web','public/game',{recursive:true});
const file='public/game/index.html';
const css=`<style>
/* Adapt the official player's existing controls to embedded phones. */
@media(max-width:640px){
 body{background:#111c30!important}
 #game{position:absolute!important;top:0;width:100%;height:calc(100% - 185px)!important;justify-content:center}
 #game canvas{width:100%!important;height:100%!important;object-fit:contain;margin:0;display:block}
 #controller{display:block!important;height:185px;bottom:0!important;transform:none!important;opacity:.9}
 #controller_dpad{transform:scale(.75);transform-origin:bottom left;left:0;bottom:10px}
 #controller_a{right:12px;bottom:95px}
 #controller_b{right:82px;bottom:55px}
 #controller_start{right:12px;bottom:10px}
 #controller_select{right:82px;bottom:10px}
}
@media(min-width:641px){#controller{display:none!important}}
</style>`;
fs.writeFileSync(file,fs.readFileSync(file,'utf8').replace('</head>',css+'</head>'));
console.log('Packaged official player with responsive controls.');
