import { useState } from 'react'
import './App.css'

function App() {
  const [open, setOpen] = useState(false)

  return (
    <div className='
      '>
      <div className='
        flex
        text-white
        justify-between
        mx-4
        my-1
        '>
        <div>
          Logo
        </div>
        <div className='
          hidden
          sm:flex
          gap-3
          '>
          <span>Home</span>
          <span>About</span>
          <span>Contact</span>
        </div>
        <button onClick={() => setOpen(!open)} className='
          text-3xl
          cursor-pointer
          sm:hidden
          '>=</button>
      </div>
      <div className='
        text-center
        text-white
        transition-all
        duration-500
        sm:hidden
        '>
        {open &&
          <div className='
            flex
            flex-col
            gap-3
            '>
            <span>Home</span>
            <span>About</span>
            <span>Contact</span>
          </div>
        }
      </div>
      <div>
        <h1 className='
          text-3xl
          text-center
          text-rose-500
          mt-2
          '>
          Hello world
        </h1>
      </div>
    </div>
  )
}

export default App
