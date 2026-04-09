import React, { useState } from 'react'
import Button from '../../UI/Button'


const MyForm = ({setText}) => {
    const [inputText, setInputText] = useState('')

    const handleInput = (e) => {
        setInputText(e.target.value)
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        setText(inputText);
        setInputText('');
    }
  return (
    <form onSubmit={handleSubmit}>
        <p>Inputting: {inputText}</p>
        <input
            type="text"
            value={inputText}
            onChange={handleInput}
        />
        <Button border={true} disabled={true} type="submit">save text</Button>
    </form>
  )
}

export default MyForm