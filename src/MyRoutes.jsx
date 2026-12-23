
// import React from 'react'
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

// import First from './First'
// import Test from './Test'
// import { Second } from './Second'
// import TestLayout from './Testlayout'
// import Content from './Content'

// const MyRoutes = () => {
//     return (
//         <Router>
//             <Routes>

//                 <Route path='/' element={<TestLayout />}>
//                     <Route index element={<First />} />
//                     <Route path='test' element={<Test />} />
//                     <Route path='demo' element={<Second />} />
//                     <Route path='content' element={<Content />} />
//                 </Route>

//             </Routes>
//         </Router>
//     )
// }

// export default MyRoutes


import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

import Layout from './components/Layout'
import Homepage from './pages/Homepage'

const MyRoutes = () => {
    return (
        <Router>
            <Routes>

                <Route path='/' element={<Layout />}>
                    <Route index element={<Homepage />} />
                </Route>

            </Routes>

        </Router>

    )
}

export default MyRoutes


