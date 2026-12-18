const all=s=>Array.from(document.querySelectorAll(s))
const icons=['M3 18V6M3 18H22M6 14L11 9L15 12L21 4','M9 3H15V9H9ZM3 16H9V22H3ZM15 16H21V22H15ZM12 9V12M6 16V12H18V16','M2 12H6L10 3L14 21L18 12H22','M2 7L12 2L22 7L12 12ZM2 12L12 17L22 12M2 17L12 22L22 17','M4 4H10V10H4ZM14 4H20V10H14ZM4 14H10V20H4ZM14 14H20V20H14Z','M5 5H19V19H5ZM9 9H15V15H9ZM9 2V5M15 2V5M9 19V22M15 19V22M2 9H5M2 15H5M19 9H22M19 15H22']
all('i').forEach(i=>i.innerHTML='<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="'+icons[i.dataset.i]+'"/></svg>')
all('.source').forEach(el=>el.prepend(document.querySelector('.gh svg').cloneNode(true)))
const controls=all('.filters button')
controls.forEach((b,i)=>b.onclick=()=>{controls.forEach(x=>x.setAttribute('aria-pressed',x===b));all('.card').forEach((c,j)=>c.hidden=i===0?j>=7:i===1?j<7:false)})
controls[0].click()
const input=document.querySelector('input')
input.oninput=()=>{let q=input.value.trim().toLowerCase().split(/\s+/);all('article').forEach(a=>a.hidden=!q.every(t=>(a.textContent+" "+a.dataset.code).toLowerCase().includes(t)));document.querySelector('#empty').hidden=!!all('article:not([hidden])').length}
let art='<defs><linearGradient id="top" x2=".9" y2=".8"><stop stop-color="#fff"/><stop offset="1" stop-color="#cfe3ff"/></linearGradient><linearGradient id="glass" x2="1" y2=".6"><stop stop-color="#70ddff"/><stop offset="1" stop-color="#1961eb"/></linearGradient><linearGradient id="side"><stop stop-color="#143580"/><stop offset="1" stop-color="#275ed2"/></linearGradient><filter id="blur" x="-50%" y="-100%" width="200%" height="300%"><feGaussianBlur stdDeviation="10"/></filter><radialGradient id="fade"><stop offset=".42" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/></radialGradient><pattern id="grid" width="72" height="40" patternUnits="userSpaceOnUse"><path d="M0 0L72 40M72 0L0 40" stroke="#afc7ed" stroke-width=".8"/><circle cx="36" cy="20" r="1.8" fill="#82a9e4"/></pattern><mask id="mask"><ellipse cx="350" cy="290" rx="440" ry="330" fill="url(#fade)"/></mask></defs><path d="M-100 -30H800V580H-100Z" fill="url(#grid)" mask="url(#mask)"/>'
function path(d,fill,stroke='none',width=1){art+='<path d="'+d+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+width+'" stroke-linejoin="round"/>'}
const motion=!matchMedia('(prefers-reduced-motion: reduce)').matches
let k=0
for(let d of ['M54 325l90 -50 90 50 108 -60','M126 165l216 120 216 -120','M54 205l72 -40 108 -60 108 60 0 120','M342 285l180 100 108 -60 -90 -50 -90 50','M342 285l-180 100 162 90 162 -90','M324 475l-90 -50 108 -60 72 40 108 -60','M558 165l72 40 -108 60 -72 -40','M234 105l90 -50 126 70 108 40','M162 385l-108 -60','M630 325l54 30','M126 165l-54 -30','M324 475l-72 40']){
 path(d,'none','#fff',6);path(d,'none','#578fe3',2)
 if(motion)art+='<circle r="4.3" fill="#0052e8" stroke="white" stroke-width="1.5"><animateMotion dur="'+(3+k%4)+'s" begin="-'+(k++*.76)+'s" repeatCount="indefinite" path="'+d+'"/></circle>'
}
function box(x,y,r,h,t,l,b,s='#5078bd'){
 let a=r*.555
 path('M'+(x-r)+' '+y+'l'+r+' '+a+'v'+h+'l-'+r+' -'+a+'Z',l,s)
 path('M'+(x+r)+' '+y+'l-'+r+' '+a+'v'+h+'l'+r+' -'+a+'Z',b,s)
 path('M'+(x-r)+' '+y+'l'+r+' -'+a+' '+r+' '+a+' -'+r+' '+a+'Z',t,s)
}
function server(x,y,r,n){
 art+='<ellipse cx="'+x+'" cy="'+(y+12)+'" rx="'+r+'" ry="'+(r*.46)+'" fill="#144da5" opacity=".25" filter="url(#blur)"/>'
 box(x,y-6,r,8,'url(#top)','#99bdf3','#7299db')
 box(x,y-10,r*.86,5,'#d6f0ff','#55c4ff','#237ff4')
 let w=r*.76,h=r*.27
 for(let i=0;i<n;i++){
 let z=y-14-h-i*(h+5)
 box(x,z,w,h,'url(#top)','#477ff1','url(#side)','#1449a8')
 art+='<g transform="translate('+(x-w)+' '+z+') skewY(29)">'
 for(let j=0;j<3;j++)art+='<circle cx="'+(w*(.14+j*.11))+'" cy="'+(h*.5)+'" r="'+(r*.029)+'" fill="'+(j==0?'#77ffff':'#fff')+'"/>'
 path('M'+(w*.5)+' '+(h*.5)+'h'+(w*.39),'none','#143d98',h*.2)
 art+='</g><g transform="translate('+x+' '+(z+w*.555)+') skewY(-29)">'
 for(let j=0;j<9;j++)path('M'+(w*(.14+j*.088))+' '+(h*.26)+'v'+(h*.5),'none','#0b2562',r*.028)
 art+='</g>'
 if(i===n-1){
 box(x,z-2,w*.81,2,'url(#top)','#d9eeff','#accbff','#a5c3f1')
 box(x,z-5,w*.41,4,'url(#glass)','#2789fc','#1159d1','#357ced')
 for(let j=-1;j<2;j++)path('M'+(x-w*.17+j*6)+' '+(z-5+w*.09+j*3.3)+'l'+(w*.34)+' -'+(w*.18),'none','#cdfaff',2)
 }
 }}
for(let [x,y] of [[54,325],[234,325],[450,325],[234,425],[540,275],[342,365],[324,55],[126,165],[54,205],[630,205],[630,325],[324,475]]){box(x,y-5,14,6,'#f9fdff','#598ce6','#2056ab');box(x,y-7,8,2,'#368aff','#287cef','#0651ce')}
for(let a of [[234,105,53,2],[450,125,56,2],[126,165,64,2],[558,165,70,3],[342,285,117,4],[630,325,45,1],[162,385,74,2],[522,385,77,2],[324,475,53,1]])server(...a)
document.querySelector('#art').innerHTML=art
all('.jump').forEach(link=>link.onclick=()=>{
 input.value=link.dataset.key
 all('article').forEach(a=>a.hidden=!a.dataset.code.split(' ').includes(input.value))
 document.querySelector('#empty').hidden=true
})
