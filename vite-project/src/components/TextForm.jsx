import React from 'react'
import { useState } from 'react'

export default function TextForm(props) {
  const [text, setText] = useState('')

  const handleChange = (event) => {
    setText(event.target.value)
  }

  const handleUppercase = () => {
    setText(text.toUpperCase())
  }
  const handleLowercase = () => {
    setText(text.toLowerCase())
  }

  return (
    <>
    <div className='container my-3'>
        
        <h1 className='text-center'> Enter your topic</h1>
    </div>
    <h1>{props.heading}</h1>
    <div className='mb-3'>
      <label htmlFor='exampleFormControlTextarea1' className='form-label'>Generate your topic text</label>
      <textarea className='form-control' id='exampleFormControlTextarea1' rows='8' value={text} onChange={handleChange}></textarea>
    </div>
    <button className='btn btn-primary' onClick={handleUppercase}> Convert to uppercase</button>
    <button className='btn btn-secondary mx-5' onClick={handleLowercase}> Convert to lowercase</button>
    <button className='btn btn-copy bg-blue-800' onClick={() => navigator.clipboard.writeText(text)}>Copy And Paste</button>

    <div className='container my-3 items-center text-center'>
        <br></br>
        <br></br>
        <hr></hr>
      <h2>Your text summary</h2>
      <p>{text.split(' ').length} words and {text.length} characters</p>
    </div>
    
    </>
  )
}
