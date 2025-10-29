import Header from '../components/Header'
import Footer from '../components/Footer'
import Link from 'next/link'
import {useRef,useEffect} from 'react'
export default function Home(){
  const demoRef = useRef(null)
  useEffect(()=>{const lines=['Think.','Design.','Build. With Ora AI.'];let i=0;function typeLine(line,cb){const el=demoRef.current;if(!el)return;el.textContent='';let j=0;function tick(){if(j<=line.length){el.textContent=line.substring(0,j);j++;setTimeout(tick,60)}else setTimeout(cb,800)}tick()}function run(){typeLine(lines[i],()=>{i=(i+1)%lines.length;run()})}setTimeout(()=>{if(demoRef.current)run()},300)},[])
  return (<div><Header /><main className='container' style={{paddingTop:120}}><section><h1 style={{fontSize:40}}>Ora‑AI — Intelligent Assistant for Professionals</h1><p style={{color:'#B8B8D1'}}>AI tools for professionals — <strong ref={demoRef}>Think.</strong></p><div style={{marginTop:16}}><Link href='/writing'><a style={{padding:'10px 16px',borderRadius:999,background:'linear-gradient(90deg,#8A2BE2,#E09EFF)',color:'#07060a',fontWeight:700}}>Try AI Writing</a></Link></div></section><section style={{marginTop:40}}><h2>AI Writing Features</h2><div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:18,marginTop:12}}><div className='card'><h4>Blog Writer</h4><p style={{color:'#B8B8D1'}}>Generate SEO-friendly blog posts fast.</p></div><div className='card'><h4>Content Rewriter</h4><p style={{color:'#B8B8D1'}}>Improve tone and clarity.</p></div></div></section></main><Footer /></div>)}
