import React from 'react'
import s from './UserCard.module.scss'

const UserCard = ({name = "User", age = "unknown"}) => {
  return (
    <div className={s.container}>
        <h2>{name}</h2>
        <p>Age: {age}</p>
    </div>
  )
}

export default UserCard