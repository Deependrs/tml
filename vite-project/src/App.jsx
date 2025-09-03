import React from 'react'
import Navbar from './components/Navbar'
import TextForm from './components/TextForm'

export default function App() {
  return (
    <div className='bg-gradient-to-tl to-violet-700 min-h-screen text-white from-pink-500'>
      <Navbar title="texttile" />
      <TextForm heading="Enter text below" />
    </div>
  )
}
