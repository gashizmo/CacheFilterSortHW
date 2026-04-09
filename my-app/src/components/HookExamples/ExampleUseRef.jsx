import React, { useState } from 'react'
import Button from '../../UI/Button';
import { useRef } from 'react';
import { useEffect } from 'react';

const ExampleUseRef = () => {
//   const countRef = useRef(0);

//     const increment = () => {
//         countRef.current++
//         console.log(countRef.current)
//     }
//   return (
//     <div>
//         <p>{countRef.current}</p>
//         <Button onClick={increment}>click + ref</Button>
//     </div>
//   )


    const inputRef = useRef(null)

    useEffect(() => {
        inputRef.current.focus()
    }, [])
    
    return (
        <>
            <input ref={inputRef} type="text" placeholder="autofocus" />
        </>
    )
}

export default ExampleUseRef