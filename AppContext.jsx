import {createContext,useContext,useEffect,useState} from 'react'
import T from '../data/translations'
const Ctx=createContext()
export const useApp=()=>useContext(Ctx)
function useStored(key,init){
  const [v,set]=useState(()=>{try{return JSON.parse(localStorage.getItem(key))??init}catch{return init}})
  useEffect(()=>localStorage.setItem(key,JSON.stringify(v)),[key,v])
  return [v,set]
}
export function AppProvider({children}){
  const [li,setLang]=useStored('xb-lang',0)
  const [dark,setDark]=useStored('xb-dark',false)
  const [favs,setFavs]=useStored('xb-favs',[])
  const [orders,setOrders]=useStored('xb-orders',[])
  const [toast,setToast]=useState('')
  const t=k=>T[k][li]
  useEffect(()=>{document.documentElement.classList.toggle('dark',dark)},[dark])
  useEffect(()=>{document.documentElement.lang=['uz','ru','en'][li]},[li])
  useEffect(()=>{if(!toast)return;const id=setTimeout(()=>setToast(''),2500);return()=>clearTimeout(id)},[toast])
  const toggleFav=id=>setFavs(f=>f.includes(id)?f.filter(x=>x!==id):[...f,id])
  const request=id=>{if(!orders.includes(id))setOrders([...orders,id]);setToast('sent')}
  return <Ctx.Provider value={{li,setLang,t,dark,setDark,favs,toggleFav,orders,request}}>
    {children}
    {toast&&<div role="status" className="fixed bottom-5 right-5 z-50 btn">{t(toast)}</div>}
  </Ctx.Provider>
}