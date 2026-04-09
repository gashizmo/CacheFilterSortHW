import React from 'react'
import { useMemo } from 'react'
import { useState } from 'react'
import Button from '../../UI/Button'

const ExampleUseMemo = () => {
    const [count, setCount] = useState(0)
    const [other, setOther] = useState(false)

    const expensiveValue = useMemo(() => {
        console.log("Heavy calculation...");
        let result = 0
        for (let index = 0; index < 100000; index++) {
            result += index
        }
        return result + count // useMemo remembers the result of calc before what's given into the array of dependencies
    }, [count]) // needed for optimization, to avoid repeated calculation
  return (
    <div>
        <p>Result: {expensiveValue}</p>
        <Button onClick={() => setCount(count + 1)}>Click</Button>
        <Button border={true} onClick={() => setOther(!other)}>Other</Button>
    </div>
  )
}

export default ExampleUseMemo