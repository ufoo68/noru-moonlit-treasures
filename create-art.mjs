import fs from 'node:fs';
import zlib from 'node:zlib';
import path from 'node:path';
const root=path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/i,'$1'));
function crc(b){let c=~0;for(const v of b){c^=v;for(let i=0;i<8;i++)c=(c>>>1)^((c&1)?0xedb88320:0);}return(c^~0)>>>0;}
function chunk(t,b){const n=Buffer.alloc(4),k=Buffer.from(t),c=Buffer.alloc(4);n.writeUInt32BE(b.length);c.writeUInt32BE(crc(Buffer.concat([k,b])));return Buffer.concat([n,k,b,c]);}
function canvas(w,h,colors){let p=new Uint8Array(w*h);return {rect(x,y,a,b,c){for(let j=y;j<y+b;j++)for(let i=x;i<x+a;i++)if(i>=0&&j>=0&&i<w&&j<h)p[j*w+i]=c;},save(file){let raw=Buffer.alloc((w*3+1)*h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){let v=colors[p[y*w+x]];for(let k=0;k<3;k++)raw[y*(w*3+1)+1+x*3+k]=parseInt(v.slice(k*2,k*2+2),16);}let ih=Buffer.alloc(13);ih.writeUInt32BE(w);ih.writeUInt32BE(h,4);ih[8]=8;ih[9]=2;fs.writeFileSync(path.join(root,file),Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),chunk('IHDR',ih),chunk('IDAT',zlib.deflateSync(raw)),chunk('IEND',Buffer.alloc(0))]));}};}
const c=canvas(256,256,['17233E','405878','88B8C0','F5E6BB']);
c.rect(0,0,256,256,1);
for(let y=48;y<248;y+=16){c.rect(8,y,240,1,0);for(let x=(y%32?24:8);x<248;x+=32)c.rect(x,y,1,16,0);}
c.rect(0,0,256,48,0);c.rect(0,0,8,256,0);c.rect(248,0,8,256,0);c.rect(0,248,256,8,0);
// Moonlit window and curtains.
c.rect(88,8,80,40,2);c.rect(92,12,72,32,0);c.rect(128,12,2,32,2);c.rect(92,28,72,2,2);
c.rect(145,16,10,10,3);c.rect(149,14,8,9,0);
for(const [x,y] of [[102,17],[117,23],[139,36],[158,33]]){c.rect(x,y,2,2,3);}
c.rect(80,8,8,40,1);c.rect(168,8,8,40,1);
// Bookshelves.
for(const x of [16,200]){c.rect(x,12,40,36,3);c.rect(x+3,15,34,29,0);for(let i=0;i<5;i++){c.rect(x+5+i*6,18,4,12,1+i%3);c.rect(x+5+i*6,34,4,8,3-i%2);}c.rect(x,30,40,3,3);}
// Rug, stitched border, low table.
c.rect(72,104,112,72,0);c.rect(76,108,104,64,2);c.rect(80,112,96,56,1);
for(let x=84;x<176;x+=8){c.rect(x,113,3,2,3);c.rect(x,163,3,2,3);}
c.rect(104,128,48,24,0);c.rect(104,124,48,24,3);c.rect(108,128,40,16,1);c.rect(120,130,12,8,2);
// Blue chair: Noru's home.
c.rect(25,181,38,42,0);c.rect(29,183,30,28,2);c.rect(33,187,22,20,1);c.rect(26,210,36,14,2);c.rect(22,202,7,20,0);c.rect(59,202,7,20,0);c.rect(30,224,5,9,0);c.rect(53,224,5,9,0);
// Plant, cardboard box, bowl, cushion.
c.rect(211,184,18,24,3);c.rect(216,164,4,22,2);c.rect(206,170,12,6,2);c.rect(219,160,12,6,2);
c.rect(193,91,32,25,0);c.rect(195,93,28,20,3);c.rect(207,93,3,20,1);c.rect(191,89,36,5,2);
c.rect(31,91,24,8,3);c.rect(35,94,16,3,2);c.rect(203,225,25,10,2);c.rect(207,223,17,3,3);
// Floor glints and pawprints guide exploration.
for(const [x,y] of [[64,64],[176,80],[40,144],[200,152],[136,216]]){c.rect(x,y,2,5,2);c.rect(x-1,y+2,4,1,2);}
c.save('assets/backgrounds/moonroom.png');
const s=canvas(96,16,['65ff00','071821','86c06c','e0f8cf']);
const down=['..11......11....','..121....121....','..1221111221....','..1222333221....','.122333333221...','.123233323321...','.123133313321...','..1333233331....','...13333331..11.','..12233332211221','.122233332221221','.12223333222221.','..122333322221..','..12333333221...','...13311331.....','...111..111.....'];
const up=['..11......11....','..121....121....','..1221111221....','..1222222221....','.122222222221...','.122122221221...','.122222222221...','..1222222221....','...12222221..11.','..12222222211221','.122222222221221','.12222222222221.','..122222222221..','..12333333221...','...13311331.....','...111..111.....'];
const side=['......11..11....','......121121....','.....12222221...','.....12233321...','..11112233231...','.1222222333111..','1222222233321...','122222233331....','11222223331.....','.1222223331.....','..122223331.....','..122223331.....','...12223321.....','...12333221.....','...131..131.....','...111..111.....'];
for(let f=0;f<6;f++){let a=[down,up,side][Math.floor(f/2)];for(let y=0;y<16;y++)for(let x=0;x<16;x++){let v=Number(a[y][x])||0;if(v)s.rect(f*16+x,y,1,1,v);}if(f%2){s.rect(f*16+3,15,3,1,0);s.rect(f*16+4,14,2,1,3);}}
s.save('assets/sprites/noru.png');
const star=canvas(16,16,['65ff00','071821','86c06c','e0f8cf']);
const shape=['.......11.......','.......11.......','......1331......','......1331......','..111113311111..','...1333333331...','....13333331....','.....133331.....','....13333331....','....13311331....','...1331..1331...','...111....111...'];
shape.forEach((row,y)=>[...row].forEach((v,x)=>{if(+v)star.rect(x,y+2,1,1,+v);}));star.save('assets/sprites/moonstar.png');
console.log('Authored room, six Noru frames and moon star.');
