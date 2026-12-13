import fs from 'node:fs'
const read=name=>fs.readFileSync('dist/'+name,'utf8')
const html=read('index.html').replace(/<link [^>]*href="\/(.*?)"[^>]*>/,(_,css)=>'<style>'+read(css).replace(/\/assets\/[\w-]+\.(png|woff2)/g,(path,ext)=>'data:'+(ext==='png'?'image/png':'font/woff2')+';base64,'+fs.readFileSync('dist'+path).toString('base64'))+'</style>')
.replace(/<script [^>]*src="\/(.*?)"[^>]*><\/script>/,(_,js)=>{
 const code=read(js).replace(/\/assets\/[\w-]+\.(jpg|png)/g,(path,ext)=>'data:image/'+(ext==='png'?'png':'jpeg')+';base64,'+fs.readFileSync('dist'+path).toString('base64'))
 return '<script type="module">'+code+'</script>'
})
if(!html.includes('8RVGK4gDtZe')||!html.includes('9,059')||html.split('data:image/jpeg;base64,').length!==20||html.includes('/assets/'))throw Error('Check assets')
fs.writeFileSync('Atall.html',html)
