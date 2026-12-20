import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import First from './First'
import Test from './Test'
import { Second } from './Second'


const MyRoutes = () => {
    return (
        <Router>
            <Routes>
                <Route path='/' element={<First />} />
                <Route path='/test' element={<Test />} />
                <Route path='/demo' element={<Second />} />

            </Routes>
        </Router>
    )
}

export default MyRoutes