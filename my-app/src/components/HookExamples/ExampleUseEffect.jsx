import React, { useState } from 'react'
import { useEffect } from 'react'
import Button from '../../UI/Button'

const ExampleUseEffect = () => {
    const [count, setCount] = useState(0)
    
    useEffect(()=> {
        console.log("Component rendered");
    }, []) // if array of dependencies is empty works upon render


    useEffect(() => {
        console.log("Count changed");
    }, [count]) // watch from Vue is the same
  return (
    <div>
        <p>Clicker: {count}</p>
        <Button onClick={() => setCount(count + 1)}/>
    </div>
    
  )
}

export default ExampleUseEffect