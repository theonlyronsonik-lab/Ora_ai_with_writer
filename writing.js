import Header from '../components/Header'
import Footer from '../components/Footer'
import {useState} from 'react'
export default function Writing(){
  const [mode,setMode]=useState('Blog')
  const [input,setInput]=useState('')
  const [output,setOutput]=useState('')
  const generate = ()=>{
    if(!input) return setOutput('Please type something to generate from.')
    setOutput('Generating...')
    setTimeout(()=>{
      const sample = {
        'Blog': `Intro: ${input.slice(0,120)}...\n\nMain points:\n- Point 1 about ${input.split(' ')[0]}\n- Point 2 with examples\n\nConclusion: Wrap up with a strong CTA.`,
        'Essay': `Thesis: ${input.slice(0,80)}...\n\nParagraph 1: Discuss context.\nParagraph 2: Analysis.\n\nConclusion.`,
        'Rewrite': `Edited: ${input.slice(0,300)}... (improved clarity, shorter sentences).`,
        'Idea': `Here are 5 ideas based on your input: 1) ${input.slice(0,30)} idea; 2) expand; 3) case study; 4) checklist; 5) FAQ.`
      }
      setOutput(sample[mode]||sample['Blog'])
    },900)
  }
  return (<div><Header /><main className='container' style={{paddingTop:120}}><h1>AI Writing Playground</h1><p style={{color:'#B8B8D1'}}>Try different modes to simulate AI output.</p><div style={{marginTop:12}} className='card'><div style={{display:'flex',gap:8,marginBottom:8}}><select value={mode} onChange={(e)=>setMode(e.target.value)}><option>Blog</option><option>Essay</option><option>Rewrite</option><option>Idea</option></select><button onClick={generate} style={{marginLeft:8,padding:'8px 12px',borderRadius:8,background:'linear-gradient(90deg,#8A2BE2,#E09EFF)',color:'#07060a',fontWeight:700}}>Generate</button></div><textarea value={input} onChange={(e)=>setInput(e.target.value)} placeholder='Type your brief or paste a draft here' /><div style={{marginTop:10}} className='card'>{output}</div></div></main><Footer /></div>)}
