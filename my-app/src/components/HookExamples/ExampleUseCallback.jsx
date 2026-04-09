import React from 'react'
import { useMemo } from 'react'
import { useState } from 'react'
import Button from '../../UI/Button'
import { useCallback } from 'react'

const Child = React.memo(({onClick}) => {
    console.log("Render Child");
    return <Button onClick={onClick}>Increase</Button>
})

const ExampleUseCallback = () => {

    const [count, setCount] = useState(0)
    const [other, setOther] = useState(false)

    const increment = useCallback(() => {
        setCount((prev) => prev + 1)
    }, [])

    const stupidIncrement = () => {
        setCount((prev) => prev + 1)
    }
  return (
    <div>
        <p>Result: {count}</p>
        <Child onClick={increment} />
        <Button border={true} onClick={() => setOther(!other)}>Other</Button>
    </div>
  )
}

export default ExampleUseCallback