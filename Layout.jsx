import {useEffect,useState} from 'react'
import {Link,Outlet} from 'react-router-dom'
import {Moon,Sun} from 'lucide-react'
import {useApp} from '../context/AppContext'
export default function Layout(){
  const {t,li,setLang,dark,setDark}=useApp()
  const [n,setN]=useState(0)
  useEffect(()=>{const id=setInterval(()=>setN(v=>{if(v>=100){clearInterval(id);return 100}return v+4}),30);return()=>clearInterval(id)},[])
  return <>
    <div aria-hidden className={`fixed inset-0 z-40 grid place-items-end bg-[#1f4fff] p-8 text-white transition-transform duration-700 ${n>=100?'-translate-y-full':''}`}><span className="display text-7xl">{n}%</span></div>
    <header className="sticky top-0 z-30 backdrop-blur-lg border-b border-blue-600/15">
      <nav className="wrap flex flex-wrap items-center gap-4 py-4">
        <Link to="/" className="display text-xl font-bold mr-auto">XizmatBor</Link>
        <Link to="/services">{t('services')}</Link>
        <select aria-label="Language" value={li} onChange={e=>setLang(+e.target.value)} className="bg-transparent">
          {['UZ','RU','EN'].map((l,i)=><option key={l} value={i} className="text-black">{l}</option>)}</select>
        <button aria-label={t('theme')} onClick={()=>setDark(!dark)}>{dark?<Sun size={20}/>:<Moon size={20}/>}</button>
      </nav>
    </header>
    <main><Outlet/></main>
    <footer className="bg-[#07122b] text-white py-16"><div className="wrap">
      <p className="display text-3xl md:text-6xl">{t('hero')}</p><p className="mt-8 opacity-70">© 2026 XizmatBor. {t('demo')}</p>
    </div></footer>
  </>
}