import React from 'react'
import { Routes, Route, Navigate } from "react-router-dom"
import { Show } from '@clerk/react'
import { useAuth } from '@clerk/react'
import Home from './pages/Home'
import MyResultPage from './pages/MyResultPage'
const App = () => {
  const { isLoaded } = useAuth();
  if (!isLoaded) return null;
  return (
    <Routes>
      <Route path="/" element={ <Home /> } />
      <Route path='/result' element={
        <>
        <Show when="signed-in">
          <MyResultPage />
        </Show>

        <Show when="signed-out">
            <Navigate to="/" />
          </Show>
          </>
      } />
    </Routes>
  )
}

export default App
