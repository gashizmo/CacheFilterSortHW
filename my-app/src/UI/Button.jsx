import React from 'react'
import s from './Button.module.scss'
import cn from 'classnames'

const Button = ({onClick, border, disabled, children, type = 'button'}) => {
  return (
    <button
        type={type}
        disabled={disabled}
        onClick={onClick}
        className={
            cn(s.wrapper, {
                [s.bordered]: border,
                [s.disabled]: disabled
            })
        }
    >
        {children}
    </button>
  )
}

export default Button