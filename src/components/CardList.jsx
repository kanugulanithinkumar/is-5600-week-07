import React, { useEffect, useState } from 'react'
import Card from './Card'
import Button from './Button'
import Search from './Search'
import { BASE_URL } from '../config'

const limit = 10

const CardList = () => {
  const [offset, setOffset] = useState(0)
  const [tag, setTag] = useState('')
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    const fetchProducts = async () => {
      setLoading(true)
      setError('')

      const params = new URLSearchParams({ offset, limit })
      if (tag) params.set('tag', tag)

      try {
        const response = await fetch(`${BASE_URL}/products?${params}`, {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error(`Could not load products (HTTP ${response.status}).`)
        }

        const data = await response.json()
        setProducts(data)
      } catch (error) {
        if (!controller.signal.aborted) setError(error.message)
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    fetchProducts()
    return () => controller.abort()
  }, [offset, tag])

  const filterTags = (tagQuery) => {
    setTag(tagQuery.trim())
    setOffset(0)
  }

  return (
    <div className="cf pa2">
      <Search handleSearch={filterTags} />

      <div className="mt2 mb2">
        {loading && <p>Loading products…</p>}
        {error && <p role="alert">{error}</p>}
        {!loading && !error && products.length === 0 && <p>No products found.</p>}
        {!loading && !error && products.map((product) => (
          <Card key={product._id} {...product} />
        ))}
      </div>

      <div className="flex items-center justify-center pa4">
        {offset > 0 && (
          <Button text="Previous" handleClick={() => setOffset(offset - limit)} />
        )}
        {!loading && !error && products.length === limit && (
          <Button text="Next" handleClick={() => setOffset(offset + limit)} />
        )}
      </div>
    </div>
  )
}

export default CardList
