// Tiny RLE entrypoint: run-length encode each /input/*.in into /output/*.out.
import{readdirSync as r,readFileSync as f,writeFileSync as w}from'node:fs';for(const i of r('/input'))w('/output/'+i.slice(0,-2)+'out',(''+f('/input/'+i)).match(/[A-Z]+/g)?.map(s=>s.replace(/(.)\1*/g,m=>m.length+m[0])).join('\n')??'')
