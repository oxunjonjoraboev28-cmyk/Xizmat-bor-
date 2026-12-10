import {createRoot} from 'react-dom/client'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import {AppProvider} from './context/AppContext'
import Layout from './components/Layout'
import Home from './pages/Home'
import Services from './pages/Services'
import './index.css'
createRoot(document.getElementById('root')).render(
<AppProvider><BrowserRouter><Routes><Route element={<Layout/>}>
<Route path="/" element={<Home/>}/><Route path="*" element={<Services/>}/>
</Route></Routes></BrowserRouter></AppProvider>)
