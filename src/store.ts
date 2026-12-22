// 与 public/legacy/chat.html 共用 localStorage 键
export type Msg={role:'user'|'assistant';content:string;think?:string;t?:number}
const g=(k:string,d='')=>localStorage.getItem(k)??d
export const getCfg=()=>({ep:g('cfg_ep'),key:g('cfg_key'),model:g('cfg_model'),name:g('cfg_name','小云'),persona:g('cfg_persona'),uname:g('cfg_uname','im1ssu'),temp:g('cfg_temp'),mem:g('cfg_mem')!=='0',think:g('cfg_think')!=='0'})
export const setCfg=(k:string,v:string)=>localStorage.setItem('cfg_'+k,v)
export const loadHist=():Msg[]=>{try{return JSON.parse(g('chat_history','[]'))}catch{return[]}}
export const saveHist=(h:Msg[])=>localStorage.setItem('chat_history',JSON.stringify(h))
export const getAv=(u:boolean)=>g(u?'av_u':'av_a')
export const setAv=(u:boolean,v:string)=>localStorage.setItem(u?'av_u':'av_a',v)
export const home=()=>{location.href='/legacy/index.html'}
export const go=(p:string)=>{location.hash='#/'+p}
export function split(full:string,rc:string){let t=rc;const m=full.match(/<think>([\s\S]*?)(<\/think>|$)/);if(m)t+=m[1];return{c:full.replace(/<think>[\s\S]*?(<\/think>|$)/g,'').trim(),t:t.trim()}}
export function compress(f:File,max=220):Promise<string>{return new Promise((res,rej)=>{const u=URL.createObjectURL(f),i=new Image();i.onload=()=>{const k=Math.min(1,max/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=i.width*k;c.height=i.height*k;c.getContext('2d')!.drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);res(c.toDataURL('image/jpeg',.82))};i.onerror=rej;i.src=u})}