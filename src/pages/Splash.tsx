import {useEffect,useRef,useState} from 'react'
const HOME='/legacy/index.html'
export default function Splash(){
 const v=useRef<HTMLVideoElement>(null),[out,setOut]=useState(false),[tap,setTap]=useState(false),[muted,setMuted]=useState(true)
 const done=()=>{if(out)return;setOut(true);sessionStorage.setItem('splashed','1');setTimeout(()=>location.replace(HOME),450)}
 useEffect(()=>{if(sessionStorage.getItem('splashed'))location.replace(HOME);else v.current?.play().catch(()=>setTap(true))},[])
 return <div className="fixed inset-0 bg-black transition-opacity duration-[450ms]" style={{opacity:out?0:1}}><video ref={v} src="/splash.mp4" className="w-full h-full object-cover" muted playsInline preload="auto" onEnded={done} onError={done}/><button onClick={done} className="absolute right-4 top-[max(16px,env(safe-area-inset-top))] rounded-full bg-black/35 px-4 py-1.5 text-sm text-white backdrop-blur">跳过</button><button onClick={()=>{const e=v.current;if(!e)return;e.muted=!e.muted;setMuted(e.muted)}} className="absolute right-4 bottom-[max(20px,env(safe-area-inset-bottom))] rounded-full bg-black/35 px-4 py-1.5 text-sm text-white backdrop-blur">{muted?'🔇 开启声音':'🔊 声音已开'}</button>{tap&&<button onClick={()=>{setTap(false);v.current?.play()}} className="absolute inset-0 grid place-items-center bg-black/40 text-white text-lg">轻触播放</button>}</div>}
