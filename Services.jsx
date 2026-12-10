import {useSearchParams} from 'react-router-dom'
import {useApp} from '../context/AppContext'
import {categories,regions,services} from '../data/services'
import ServiceCard from '../components/ServiceCard'
export default function Services(){
  const {t,li,favs}=useApp(),[p,setP]=useSearchParams()
  const get=k=>p.get(k)||''
  const set=(k,v)=>{const n=new URLSearchParams(p);v?n.set(k,v):n.delete(k);setP(n,{replace:true})}
  const q=get('q').toLowerCase()
  const key={cheap:(a,b)=>a.price-b.price,rating:(a,b)=>b.rating-a.rating}[get('s')]||((a,b)=>b.views-a.views)
  const list=services.filter(s=>(!q||(categories[s.cat][li]+s.name).toLowerCase().includes(q))
    &&(!get('c')||s.cat===+get('c'))&&(!get('r')||s.region===+get('r'))&&(!get('f')||favs.includes(s.id))).sort(key)
  const select=(k,label,items)=><select aria-label={label} value={get(k)} onChange={e=>set(k,e.target.value)} className="field">
    <option value="">{label}</option>{items.map(([v,n])=><option key={v} value={v}>{n}</option>)}</select>
  return <section className="wrap py-12 min-h-screen">
    <h1 className="text-4xl md:text-6xl mb-8">{t('services')}</h1>
    <div className="mb-8 flex flex-wrap gap-3">
      <input value={get('q')} onChange={e=>set('q',e.target.value)} placeholder={t('search')} aria-label={t('search')} className="field flex-1"/>
      {select('c',t('allCat'),categories.map((c,i)=>[i,c[li]]))}
      {select('r',t('all'),regions.map((r,i)=>[i,r[li]]))}
      {select('s',t('popular'),[['cheap',t('cheap')],['rating',t('rating')]])}
      <button className="btn" aria-pressed={!!get('f')} onClick={()=>set('f',get('f')?'':'1')}>{t('fav')} ({favs.length})</button>
    </div>
    {list.length?<div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{list.map(s=><ServiceCard key={s.id} s={s}/>)}</div>:<p>{t('empty')}</p>}
  </section>
}