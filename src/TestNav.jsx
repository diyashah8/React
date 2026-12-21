import React from 'react'
import { Link } from 'react-router-dom'

const TestNav = () => {
    return (
        <>
            <Link to='/demo'>Demo</Link>
            <Link to='/test'>Test</Link>
            <Link to='/'>Show</Link>
        </>
    )
}

export default TestNav