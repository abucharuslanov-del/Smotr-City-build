const fs=require('fs');const cp=require('child_process');const path=require('path');
const archive='smart-city.zip';
if(!fs.existsSync(archive)) throw new Error('Upload smart-city.zip to the repository root first.');
const dir='.source';fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(dir,{recursive:true});cp.execFileSync('unzip',['-q',archive,'-d',dir]);
function findFile(name){const stack=[dir];while(stack.length){const d=stack.pop();for(const e of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,e.name);if(e.isDirectory())stack.push(p);else if(e.name===name)return p;}}return null;}
for(const name of ['index.html','style.css','script.js','three.min.js']){const src=findFile(name);if(!src)throw new Error('Missing required game file: '+name);fs.copyFileSync(src,name);}
console.log('Original SMART CITY game files prepared.');
