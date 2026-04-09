import React from 'react'
import { useState } from 'react'
import Button from '../../UI/Button'
import { useMemo } from 'react'

const List = ({items}) => {
  const [query, setQuery] = useState("")

  const [query2, setQuery2] = useState("")

  const [sortOrder, setSortOrder] = useState("asc")

  const [sortOrder2, setSortOrder2] = useState("asc")

  const [minPrice, setMinPrice] = useState("")

  const [maxPrice, setMaxPrice] = useState("")

  const [sortPriority, setSortPriority] = useState("price")

  const visible = useMemo(() => {
    const filtered = items
      .filter(i => i.title.toLowerCase().includes(query.toLowerCase()))
      .filter(i => i.title.toLowerCase().startsWith(query2.toLowerCase()))
      .filter(i => {
          if (!minPrice && !maxPrice) return true
          else if (minPrice && !maxPrice) return i.price >= Number(minPrice) 
          else if (!minPrice && maxPrice) return i.price <= Number(maxPrice)
          else if (minPrice && maxPrice) return i.price >= Number(minPrice) && i.price <= Number(maxPrice)
      })  

    if (sortPriority === "price") return [...filtered].sort((a, b) => sortOrder === "asc" ? a.price - b.price : b.price - a.price)
    return [...filtered].sort((a, b) => sortOrder2 === "asc" ? a.title.localeCompare(b.title) : b.title.localeCompare(a.title))
  }, [minPrice, maxPrice, sortOrder, sortOrder2, query, query2]) //if any of these change recalc in useMemo

  

  return (
    <div>
      <h2>Product List</h2>
      <input 
        placeholder='Product name...'
        type="text" 
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <input 
        placeholder='Product name2...'
        type="text" 
        value={query2}
        onChange={(e) => setQuery2(e.target.value)}
      />

      <input 
        placeholder='Min product price'
        type="text"
        value={minPrice}
        onChange={(e) => setMinPrice(e.target.value)}
      />

      <input 
        placeholder='Max product price'
        type="text"
        value={maxPrice}
        onChange={(e) => setMaxPrice(e.target.value)}
      />

      <Button onClick={() => setSortOrder(s => (s === "asc" ? "desc" : "asc"))}>
        Sort by price {sortOrder}
      </Button>
      <br />
      <Button onClick={() => setSortOrder2(s => (s === "asc" ? "desc" : "asc"))}>
        Sort by title {sortOrder2}
      </Button>
      <br />
      <Button onClick={() => setSortPriority(s => (s === "price" ? "title" : "price"))}>
        Sort priortity {sortPriority}
      </Button>

      <hr/>
      <ul>
        {visible.length === 0 ? 
              <p>No elements</p> :
              visible.map((item) => (
                  <li key={item.id}>
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                      <p>{item.price}</p>
                      <hr />
                  </li>
              ))
          }
      </ul>
    </div>
  )
}

export default List