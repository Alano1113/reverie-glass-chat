import {useEffect,useState} from 'react'
import Splash from './pages/Splash'
const route=()=>location.hash.replace(/^#\/?/,'')||'home'
export default function App(){const [r,setR]=useState(route());useEffect(()=>{const f=()=>setR(route());addEventListener('hashchange',f);return()=>removeEventListener('hashchange',f)},[]);useEffect(()=>{if(r==='chat')location.replace('/legacy/chat.html');if(r==='settings')location.replace('/legacy/chat.html#settings')},[r]);return r==='chat'||r==='settings'?null:<Splash/>}