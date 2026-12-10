import {Heart,Star} from 'lucide-react'
import {useApp} from '../context/AppContext'
import {categories,regions} from '../data/services'
export default function ServiceCard({s}){
  const {t,li,favs,toggleFav,orders,request}=useApp(),on=favs.includes(s.id)
  return <article className="reveal flex flex-col gap-3 rounded-3xl border border-blue-600/15 bg-white p-6 dark:bg-white/5">
    <div className="flex justify-between gap-3"><h3 className="text-lg">{categories[s.cat][li]}</h3>
      <button aria-label={t('fav')} aria-pressed={on} onClick={()=>toggleFav(s.id)}><Heart className={on?'fill-blue-600 text-blue-600':''}/></button></div>
    <p>{s.name}, {regions[s.region][li]}</p>
    <p className="flex items-center gap-1"><Star size={16} className="fill-current text-blue-500"/>{s.rating.toFixed(1)}</p>
    <p className="display text-xl mt-auto">{s.price.toLocaleString('ru-RU')} <small className="text-xs">{t('from')}</small></p>
    <button className="btn" onClick={()=>request(s.id)}>{t(orders.includes(s.id)?'done':'send')}</button>
  </article>
}