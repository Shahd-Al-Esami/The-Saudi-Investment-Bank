import React from 'react'
import MainLayout from './layouts/MainLayout'
import OverViewPage from './pages/OverViewPage'
import SanstainabilityReviewPage from './pages/SanstainabilityReviewPage'
import NotFoundPage from './pages/NotFoundPage'
import { Navigate, Route,Routes } from 'react-router-dom'

function App() {
  return <MainLayout>
    <Routes>

        <Route path="/" element={<OverViewPage/>}/>
        <Route path="/about" element={<SanstainabilityReviewPage/>}/>

        <Route path="*" element={<Navigate to={"/NotFound404"} />} />
        <Route path="/NotFound404" element={<NotFoundPage/>}/>



    </Routes>
  </MainLayout>

}

export default App
