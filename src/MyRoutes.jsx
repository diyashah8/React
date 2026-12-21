import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import First from './First'
import Test from './Test'
import { Second } from './Second'
import TestLayout from './Testlayout'


const MyRoutes = () => {
    return (
        <Router>
            <Routes>
                <Route path='/' element={<TestLayout />}>
                    <Route index element={<First />} />
                    <Route path='test' element={<Test />} />
                    <Route path='demo' element={<Second />} />
                    Route path ='content' element= {<Content />}
                </Route>

            </Routes>
        </Router>
    )
}

export default MyRoutes