import {Link,useNavigate} from 'react-router-dom'
import {useApp} from '../context/AppContext'
import {categories,regions,services} from '../data/services'
import ServiceCard from '../components/ServiceCard'
export default function Home(){
  const {t,li}=useApp(),go=useNavigate()
  const submit=e=>{e.preventDefault();go('/services?'+new URLSearchParams(new FormData(e.target)))}
  return <>
    <section className="wrap flex min-h-[85vh] flex-col justify-center gap-10 py-16">
      <h1 className="text-[clamp(2.4rem,7.5vw,6.5rem)] leading-[1.05] font-bold">{t('hero')}</h1>
      <form onSubmit={submit} className="flex flex-col gap-3 md:flex-row">
        <input name="q" aria-label={t('search')} placeholder={t('search')} className="field flex-1"/>
        <select name="r" aria-label={t('all')} className="field"><option value="">{t('all')}</option>{regions.map((r,i)=><option key={i} value={i}>{r[li]}</option>)}</select>
        <button className="btn">{t('find')}</button>
      </form>
    </section>
    <div className="overflow-hidden bg-[#1f4fff] py-5 text-white"><div className="marquee">
      {[...categories,...categories].map((c,i)=><Link key={i} to={`/services?c=${i%15}`} className="display px-6 text-2xl whitespace-nowrap">{c[li]} ✦</Link>)}
    </div></div>
    <section className="wrap py-24"><h2 className="text-3xl md:text-5xl mb-10">{t('top')}</h2>
      <div className="grid gap-5 md:grid-cols-3">{[...services].sort((a,b)=>b.rating-a.rating).slice(0,6).map(s=><ServiceCard key={s.id} s={s}/>)}</div></section>
    <section className="wrap pb-24"><h2 className="text-3xl md:text-5xl mb-10">{t('how')}</h2>
      <ol>{['s1','s2','s3'].map((k,i)=><li key={k} className="reveal flex items-baseline gap-6 border-t border-blue-600/25 py-10">
        <span className="display text-5xl md:text-8xl text-[#1f4fff]">{i+1}</span><h3 className="text-xl md:text-4xl">{t(k)}</h3></li>)}</ol></section>
  </>
}