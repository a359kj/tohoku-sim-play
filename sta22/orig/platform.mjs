// Three.js r170. Rail level y=0. Local -Z points toward Shin-Aomori.
export function crossSection(s){
 let pi=0,x=0,arr=s.layout.split(' ').map((v,i,a)=>{
 let info=v==='P'?s.platforms[pi++]:null,w=info?info.width:4.6
 let b={info,v,x:x+w/2,w};x+=w;return b})
 // Fit platform centre spacing while keeping a minimum track separation.
 let islands=arr.filter(b=>b.info)
 for(let q=1;q<islands.length;q++){
 let u=islands[q-1],v=islands[q],a=arr.indexOf(u),b=arr.indexOf(v),m=b-a-1
 if(!u.info.osm||!v.info.osm)continue
 let delta=v.info.localX-u.info.localX,span=delta-(u.w+v.w)/2
 if(span/m<3.95||span/m>5.9)continue
 let diff=u.x+delta-v.x
 for(let k=1;k<=m;k++){arr[a+k].w=span/m;arr[a+k].x=u.x+u.w/2+(k-.5)*span/m}
 for(let k=b;k<arr.length;k++)arr[k].x+=diff
 x+=diff
 }
 arr.forEach(b=>b.x-=x/2);return {arr,width:x}
}
export function platformModel(T,s,{roof=true,tracks=true,equipment=true,anchorTrack=null}={}){
 const group=new T.Group(),bins=new Map(),labels=new Map(),{arr,width}=crossSection(s),L=s.length,H=L/2,i=s.index,closed=s.style!=='上屋',sub=i===1
 const grey=0xa5a8a7,metal=0x747e83,cream=0xeeeae0,dark=0x344148,yellow=0xf2bc32,accent=i>=18?0x557887:sub?0x90785b:0x56837f
 const origin=anchorTrack==null?0:arr.find(t=>t.v===String(anchorTrack))?.x
 if(origin===undefined)throw Error('Unknown platform')
 let dz=0;function box(x,y,z,w,h,l,c,a=0){
 if(!bins.has(c))bins.set(c,[]);bins.get(c).push([x-origin,y,z+dz,w,h,l,a])}
 function sign(x,y,z,w,h,rot,key,paint){
 if(!labels.has(key)){
 let cv=document.createElement('canvas');cv.width=1024;cv.height=Math.round(1024*h/w)
 let g=cv.getContext('2d'),R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)},txt=(v,x,y,size,c,max=985)=>{g.fillStyle=c;g.font='bold '+size+'px "Hiragino Sans","Noto Sans CJK JP",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(v,x,y,max)}
 paint(R,txt,cv.height,g);let map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
 labels.set(key,new T.MeshBasicMaterial({map}))}
 let p=new T.Mesh(new T.PlaneGeometry(w,h),labels.get(key));p.position.set(x-origin,y,z+dz);p.rotation.y=rot;group.add(p)}
 const inox=0xa8afb3,cap=0xd9dddf,post=0x81898e,steel=0xbec4c7
 function station(x,z,rot){sign(x,i===12?3.42:3.99,z,2.28,.83,rot,'name'+rot,(r,t,h,g)=>{
 if(i===12){
 r(0,0,1024,h,'#f7f7ef')
 t(s.name,494,74,110,'#101317',522);t('くりこまこうげん',505,158,48,'#191e20',474)
 t('栗驹高原',866,60,32,'#303537',185);t('구리코마 고원',866,110,32,'#303537',223)
 g.save();if(rot<0){g.translate(1024,0);g.scale(-1,1)}
 r(0,202,944,67,'#116640');g.fillStyle='#116640';g.beginPath();g.moveTo(943,202);g.lineTo(996,235);g.lineTo(943,269);g.fill();g.restore()
 t(rot>0?s.before:s.after,157,235,49,'white',165);t(rot>0?s.after:s.before,853,235,49,'white',165)
 t(rot>0?'Furukawa':'Ichinoseki',157,310,32,'#131719',197);t(rot>0?'Ichinoseki':'Furukawa',853,310,32,'#131719',197)
 t(s.roma,512,313,60,'#151719',490);return
 }
 r(0,0,1024,h,'#fafbf6');t(s.name,512,i===12?80:98,126,'#10171a',900)
 
 r(0,194,1024,88,'#147d42');r(460,194,104,88,'#68b548');t(s.roma,512,327,60,'#17242c')
 t(rot>0?s.before:s.after,212,236,50,'white',397);t(rot>0?s.after:s.before,812,236,50,'white',397)
 if(s.after&&s.before)t(rot>0?'→':'←',512,232,77,'white',98)})}
 const Y=1.25,deck=(x,z,w,l)=>box(x,Y-.125,z,w,.25,l,0xb7b6af)
 if(tracks)box(0,-.54,0,width,.65,L,0x676863)
 for(let j=0;j<arr.length;j++){
 let {v,x,w,info}=arr[j],L=info?.length??s.length,H=L/2;dz=info?.localZ||0
 if(v!=='P'){
 if(!tracks)continue
 const end=i===0?H-4:H
 box(x,-.15,(end-H)/2,3.2,.17,end+H,0x878884)
 for(let z=-H;z<end;z+=.625)box(x,-.07,z,2.42,.1,.21,0x666969)
 for(let a of [-1,1]){
 box(x+a*.7175,-.04,(end-H)/2,.068,.08,end+H,0xbcc4c7)
 box(x+a*.7175,-.075,(end-H)/2,.14,.026,end+H,0x775e4d)}
 if(!i){box(x,.51,end,2.7,1.05,.42,dark);box(x,.87,end-.23,2.4,.2,.04,0xfafafa);box(x,.87,end-.26,1.45,.2,.03,0xbf3225)}
 continue}
 const side=j===0?-1:j===arr.length-1?1:0,core=x+side*(w/2-1.65),faces=side?[-side]:[-1,1]
 box(x,.27,0,w-.96,1.45,L,0x838783)
 // Openings at platform level only.
 let gaps=equipment?info.fixtures.filter(f=>f.kind!=='ev').map(f=>f.z):[],last=-H
 if(equipment)for(let f of info.fixtures){
 let z=f.z
 if(f.kind==='ev'){
 box(x,2.65,z,2.35,2.8,2.38,metal)
 for(let d of [-1,1]){
 for(let u of [-1,1])box(x+u*.407,2.36,z+1.20*d,.799,2.21,.05,0xc8d0d4)
 sign(x,3.75,z+d*1.23,1.96,.42,d<0?Math.PI:0,'lift',(r,t,h)=>{r(0,0,1024,h,'#173438');t('↕ エレベーター',512,h/2,117,'white')})}}
 if(f.kind==='es')for(let d of [-1,1]){
 box(x+d*.63,1.75,z,.11,1,9.9,0x8cabae);box(x+d*.63,2.27,z,.153,.079,9.9,dark)}
 }
 for(let z of gaps){let escalator=info.fixtures.some(f=>f.z===z&&f.kind==='es');deck(x,(last+z-5)/2,w,z-5-last);last=z+5
 for(let d of [-1,1]){deck(x+d*(w/4+.64),z,w/2-1.28,10);box(x+d*1.24,Y+.48,z,.12,.96,10,grey);box(x+d*1.24,Y+1,z,.15,.07,10,metal)}
 box(x,Y+.5,z+4.94,2.45,1,.12,grey)
 for(let a=0;a<12;a++)box(x,Y-.07-a*.135,z-4.79+a*.37,2.39,.15,.37,escalator?metal:0x939594)
 box(x,3.91,z-4.6,2.6,.56,.11,dark)
 for(let d of [-1,1])sign(x,3.91,z-4.6+d*.06,2.55,.53,d<0?Math.PI:0,escalator?'es':'exit',(r,t,h)=>{r(0,0,1024,h,'#ffcc26');t(escalator?'エスカレーター':'↓  出口   Exit',512,h/2,112,'#172129')})}
 deck(x,(H+last)/2,w,H-last)
 for(let d of faces){
 let ex=x+d*w/2,num=arr[j+d].v
 box(ex-d*.15,Y+.007,0,.3,.015,L,0xe5e2d7)
 box(ex-d*.55,Y+.012,0,.34,.025,L,yellow)
 box(ex-d*.88,Y+.008,0,.09,.017,L,0xf8f6e9)
 for(let z=-H+.5;z<H;z+=1){box(ex-d*.55,Y+.026,z,.34,.004,.019,0xb8902a);box(ex-d*.15,Y+.017,z,.28,.005,.028,0x696e6c)}
 for(let z=-H+1;z<H;z+=2)box(ex-d*.31,.94,z,.16,.07,.8,0xfff5d2)
 if(i===12&&equipment){
 const f=ex-d*.46
 function part(z,y,l,h,w,c,off=0){box(f+d*off,Y+y,z,w,h,l,c)}
 function grille(a,b){
 let n=Math.ceil((b-a)/2.1)
 for(let k=0;k<n;k++){
 let l=(b-a)/n,u=a+l*k
 part(u,.65,.063,1.30,.088,post);part(u,.034,.154,.068,.18,steel)
 part(u+l/2,1.274,l,.057,.086,steel);part(u+l/2,1.306,l,.009,.072,cap)
 for(let e of [-1,1])box(f+e*.041,Y+1.303,u+l/2,.012,.012,l,cap,e*.785)
 part(u+l/2,.147,l,.047,.048,post)
 let m=Math.round(l/.119)
 for(let q=1;q<m;q++)part(u+q*l/m,.704,.022,1.087,.027,inox)
 }}
 let end=-H+.15
 for(let z=-187.5;z<=188;z+=12.5){
 grille(end,z-2.86)
 for(let a of [-1,1]){
 let u=z+a*2.06
 part(u,.706,1.59,1.36,.226,inox);part(u,1.394,1.6,.026,.238,cap)
 for(let e of [-1,1])box(f+e*.115,Y+1.383,u,.017,.017,1.594,cap,e*.785)
 part(u,.078,1.59,.094,.233,post)
 for(let e of [-1,1])part(u+e*.77,.71,.04,1.35,.235,steel)
 part(z+a*.628,.68,1.249,1.18,.077,steel,.033)
 part(z+a*.628,1.277,1.254,.026,.085,cap,.033)
 part(z+a*.017,.68,.031,1.19,.092,dark,.033)
 part(z+a*1.292,.68,.044,1.24,.244,post)
 for(let v of [-.645,.645])for(let y of [.185,1.276])part(u+v,y,.022,.022,.239,post)
 }
 end=z+2.86
 }
 grille(end,H-.15)
 }else if(s.barrier&&equipment)for(let z=-H+.5;z<H-2;z+=2.5){
 let f=ex-d*.32;box(f,Y+.61,z+1.25,.16,1.22,.105,metal);box(f,Y+.57,z+1.25,.10,.86,2.45,0xb5c6c6);box(f,Y+1.15,z+1.25,.13,.12,2.5,0x617980);box(f,Y+.9,z+1.25,.115,.09,2.5,accent)}
 if(equipment)for(let z=-100;z<=100;z+=50){
 let a=x+d*(w/2-1.75)
 box(a,4.02,z,1.02,.82,.13,dark)
 for(let f of [-1,1]){box(a+f*.34,4.82,z,.036,.82,.036,metal)
 sign(a,4.02,z+f*.071,.99,.79,f===1?0:Math.PI,'N'+num,(r,t,h)=>{r(0,0,1024,h,'#172633');r(0,h-77,1024,77,'#219665');t(num,512,h*.45,641,'white')})}}
 }
 if(side)box(x+side*(w/2-.1),2.03,0,.18,1.56,L,grey)
 for(let a=-w/2+1;a<w/2-.92;a+=1.05)box(x+a,1.251,0,.009,.002,L,0x888883)
 for(let z=-H+4;z<H-2;z+=8){
 let cx=core
 if(roof){
 if(!equipment||(info.fixtures.every(f=>Math.abs(f.z-z)>6)&&Math.abs(z-info.room)>6&&info.vending.every(v=>Math.abs(v-z)>1)&&info.benches.every(v=>Math.abs(v-z)>2))){
 box(cx,1.256,z,.78,.008,.87,0x959590)
 if(closed)box(cx,5.34,z,.31,(sub?.54:i>=18?3.79:2.12),.33,metal)
 box(cx,3.19,z,.34,3.88,.41,cream);box(cx,1.65,z,.43,.8,.5,grey);box(cx,2.8,z,.35,.17,.42,accent)
 for(let d of [-1,1])box(cx+d*.59,4.76,z,.15,1.81,.24,metal,-d*.78)}
 box(x,5.33,z,w+.4,.27,.21,metal)}
 box(x,1.253,z,w-.07,.006,.027,0x777b7a)}
 if(roof){
 if(!closed)box(x,5.63,0,w+.48,.26,L,0xc7cdcc)
 for(let d of [-1,1]){
 box(x+d*(w/2-.3),5.42,0,.24,.28,L,metal)
 for(let z=-H+2;z<H-1;z+=4)box(x+d*(w/2-1.5),5.145,z,.18,.08,3.52,0xfffce7)}
 for(let u=-w/2+.18;u<w/2;u+=.52)box(x+u,5.495,0,.047,.085,L,0xb6bcb9)}
 if(!equipment)continue
 if(i===12){
 const wall=x+side*(w/2-.14)
 box(wall,3.34,0,.13,4.18,L,0xc9c9c4)
 for(let z=-H;z<H;z+=.135)box(wall-side*.069,3.37,z,.016,4.02,.019,0xaaaead)
 for(let y of [1.36,5.26])box(wall-side*.093,y,0,.075,.17,L,post)
 for(let z=-H+4;z<H;z+=8)box(wall-side*.145,3.33,z,.16,4.16,.23,cream)
 }
 for(let z of info.benches){
 if(i===12){
 let a=x+side*(w/2-.34)
 box(a,3.42,z,.15,.9,2.36,post);station(a-side*.078,z,-side*Math.PI/2)
 }else{
 box(core,3.99,z,.12,.86,2.32,dark)
 for(let d of [-1,1]){station(core+d*.064,z,d*Math.PI/2);box(core,4.8,z+d*.81,.034,.85,.034,metal)}
 }
 let cx=core-(side||1)*.74
 for(let b=-2;b<=2;b++){let zz=z+b*.59
 box(cx,1.257,zz,.54,.007,.575,0x979995)
 box(cx,1.68,zz,.49,.1,.54,accent);box(cx+(side||1)*.235,1.96,zz,.083,.51,.54,accent)
 box(cx,1.46,zz,.1,.41,.085,metal);box(cx,1.47,zz,.39,.07,.11,metal)}
 }
 let q=side?core:x
 for(let bz of info.vending){
 let bx=q
 box(bx,2.17,bz,1.34,1.84,.79,0xf5f5f4)
 for(let v of [-1,1]){
 box(bx,2.44,bz+v*.399,1.21,1.02,.025,0x253e50)
 for(let row=0;row<3;row++){
 for(let n=0;n<9;n++)box(bx-.51+n*.127,2.12+row*.32,bz+v*.42,.078,.193,.026,[0xbee5e0,0x4289ac,0xcb6447,0x92b966,0xdfd9b9][(row+n+i)%5])
 box(bx,1.99+row*.32,bz+v*.422,1.18,.032,.022,cream)}
 box(bx,1.5,bz+v*.402,.94,.181,.03,dark)
 box(bx+.46,1.77,bz+v*.402,.17,.192,.03,metal)}
 }
 dz+=info.room;box(q,1.32,0,2.8,.14,11,grey);box(q,4.17,0,2.98,.24,11.3,cream)
 for(let d of [-1,1]){box(q+d*1.34,2.67,0,.064,2.62,10.92,0x829da6);box(q+d*1.34,2.39,0,.09,.115,11,accent)
 for(let z=-5.5;z<=5.5;z+=1.375)box(q+d*1.34,2.7,z,.12,2.75,.079,metal)
 box(q,2.66,d*5.45,2.7,2.63,.09,0x8da2a7)
 sign(q,3.62,d*5.51,2,.38,d===1?0:Math.PI,'room',(r,t,h)=>{r(0,0,1024,h,'#24363d');t('待合室  Waiting Room',512,h/2,81,'white')})}
 }
 dz=0;if(closed&&roof){
 let h=sub?5.75:i>=18?7.32:6.4
 box(0,h,0,width+.5,.32,L,sub?0x676968:0xd6d9d7)
 for(let d of [-1,1]){let a=d*(width/2+.04)
 box(a,h/2,0,.17,h,L,sub?0x525654:0x9bafb8)
 box(a-d*.12,1.2,0,.19,2.4,L,grey)
 for(let z=-H;z<H;z+=4)box(a-d*.12,h/2,z,.23,h,.14,cream)}
 for(let z=-H;z<H;z+=8)box(0,h-.36,z,width,.46,.28,metal)}
 group.name='Tohoku_'+s.key
 let grain
 if(i===12&&equipment){
 const data=new Uint8Array(128*1024*4)
 let seed=247
 function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 for(let y=0;y<1024;y++){
 let v=(rnd()-.5)*32
 for(let x=0;x<128;x++){
 const j=(y*128+x)*4
 data[j]=128+4*Math.sin(x*.108+y*.004);data[j+1]=128+v+(rnd()-.5)*14;data[j+2]=255;data[j+3]=255
 }}
 grain=new T.DataTexture(data,128,1024);grain.generateMipmaps=true;grain.minFilter=T.LinearMipmapLinearFilter;grain.anisotropy=8;grain.needsUpdate=true
 }
 const cube=new T.BoxGeometry(),dummy=new T.Object3D()
 for(let [c,list]of bins){
 let shiny=[inox,steel,post,cap,metal,0xc8d0d4,0xb5c6c6,0x617980].includes(c)
 let mat=new T.MeshStandardMaterial({color:c,roughness:shiny?(c===cap?.17:c===metal?.38:.285):.77,metalness:shiny?(c===metal?.56:.82):.04})
 if(grain&&(c===inox||c===steel)){
 mat.normalMap=grain;mat.normalScale.set(1.1,.56);mat.roughness=c===inox?.235:.195;mat.metalness=.87
 }
 if(c===0xfffce7){mat.emissive.setHex(0xfff4df);mat.emissiveIntensity=2.7}
 let b=new T.InstancedMesh(cube,mat,list.length)
 list.forEach(([x,y,z,w,h,l,a],n)=>{dummy.position.set(x,y,z);dummy.rotation.z=a;dummy.scale.set(w,h,l);dummy.updateMatrix();b.setMatrixAt(n,dummy.matrix)})
 b.receiveShadow=true;b.castShadow=true;group.add(b)}
 group.userData={station:s.key,km:s.km,trackOrigin:origin}
 return group
}

// Capture once after adding the station and lights. Release the returned target on unload.
export function reflectPlatform(T,renderer,scene,root,point){
 const rt=new T.WebGLCubeRenderTarget(128,{type:T.HalfFloatType})
 const camera=new T.CubeCamera(.1,105,rt)
 camera.position.copy(root.localToWorld(point.clone()))
 camera.update(renderer,scene)
 const gen=new T.PMREMGenerator(renderer),env=gen.fromCubemap(rt.texture)
 gen.dispose();rt.dispose()
 root.traverse(o=>{if(o.material?.metalness>.5){o.material.envMap=env.texture;o.material.envMapIntensity=1.45;o.material.needsUpdate=true}})
 return env
}
