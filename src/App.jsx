import { Outlet } from 'react-router'

import NavbarItem from './components/Shared/Navbar'
import Footer from './components/Footer'


function App() {


  return (
    <div className = "min-h-full bg-slate-950">
     <NavbarItem />
     <div className='bg-slate-950 min-h-full'>
      <Outlet></Outlet>
     </div>
     <Footer/>
    </div>
  )
}

export default App
