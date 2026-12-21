import React from 'react'
import { Link } from 'react-router-dom'

const TestNav = () => {
    return (
        <>
            <Link to='/demo'>Demo</Link>
            <Link to='/test'>Test</Link>
            <Link to='/'>Show</Link>
            <Link to='/content'>Hello</Link>
        </>
    )
}

export default TestNav