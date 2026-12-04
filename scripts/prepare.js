const fs=require('fs');const cp=require('child_process');const path=require('path');
const archive='samary-city-build-source.zip';
if(!fs.existsSync(archive)) throw new Error('Upload samary-city-build-source.zip to the repository root first.');
const dir='.bundle';fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(dir,{recursive:true});cp.execFileSync('unzip',['-q',archive,'-d',dir]);
const root=path.join(dir,'samary-city-build');
for(const name of ['index.html','style.css','script.js','three.min.js']){const src=path.join(root,name);if(!fs.existsSync(src))throw new Error('Missing '+name+' in build bundle');fs.copyFileSync(src,name);}
for(const name of ['assets','resources']){const src=path.join(root,name);if(fs.existsSync(src)){fs.rmSync(name,{recursive:true,force:true});fs.cpSync(src,name,{recursive:true});}}
console.log('Full Samary City Build source and branded assets prepared.');
