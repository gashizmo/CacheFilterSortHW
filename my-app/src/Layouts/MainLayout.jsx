import React from 'react'

const MainLayout = ({children}) => {
  return (
    <div>
        <header>header</header>
        <main>{children}</main>
        <footer>footer</footer>
    </div>
  )
}

export default MainLayout