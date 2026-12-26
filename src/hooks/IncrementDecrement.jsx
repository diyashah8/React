import React, { useState } from 'react'

const IncrementDecrement = () => {
    const [num, setNum] = useState(1)
    const [data, setdata] = useState(1)
    // const increase = () => {
    //     setNum(num + 1)
    // }
    // const decrease = () => {
    //     setNum(num - 1)
    // }
    return (
        <>
            <h1 className='text-success'>{num}</h1>
            <button className='btn btn-primary' onClick={() => setNum(num + 1)}>Increment</button>&nbsp;
            {num > 1 &&
                <button className='btn btn-primary' onClick={() => setNum(num - 1)}>Decrement</button>
            }
        </>
    )
}

export default IncrementDecrement