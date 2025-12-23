import React from 'react'
import Hero from './components/Hero'
import { RouterProvider } from 'react-router-dom'
import { router } from './router'

function App() {
  return (
    <>
      <RouterProvider router={router}/>
    </>
  )
}

export default App