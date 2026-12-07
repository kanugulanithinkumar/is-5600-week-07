import React, { useEffect, useState } from 'react'
import { BASE_URL } from '../config'
import AddToCart from './AddToCart'
import { useParams } from 'react-router-dom';
import '../App.css';


export default function SingleView() {
  // get the id from the url using useParams
  const { id } = useParams();
  
  const [product, setProduct] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    setProduct(null);
    setError('');

    async function fetchProduct() {
      try {
        const response = await fetch(
          `${BASE_URL}/products/${encodeURIComponent(id)}`,
          { signal: controller.signal }
        );
        if (!response.ok) {
          throw new Error(`Could not load product (HTTP ${response.status}).`);
        }
        setProduct(await response.json());
      } catch (error) {
        if (!controller.signal.aborted) setError(error.message);
      }
    }

    fetchProduct();
    return () => controller.abort();
  }, [id]);

  if (error) return <p role="alert">{error}</p>;
  if (!product) return <p>Loading product…</p>;

  const { user } = product;

  const title = product.description ?? product.alt_description;
  const style = {
    backgroundImage: `url(${product.urls["regular"]})`
  }

  return (
    <article className="bg-white center mw7 ba b--black-10 mv4">
      <div className="pv2 ph3">
        <div className="flex items-center">
          <img src={user?.profile_image?.medium} className="br-100 h3 w3 dib" alt={user.instagram_username} />
          <h1 className="ml3 f4">{user.first_name} {user.last_name}</h1>
        </div>
      </div>
      <div className="aspect-ratio aspect-ratio--4x3">
        <div className="aspect-ratio--object cover" style={style}></div>
      </div>
      <div className="pa3 flex justify-between">
        <div className="mw6">
          <h1 className="f6 ttu tracked">Product ID: {id}</h1>
          <a href={`/products/${id}`} className="link dim lh-title">{title}</a>
        </div>
        <div className="gray db pv2">&hearts;<span>{product.likes}</span></div>
      </div>
      <div className="pa3 flex justify-end">
        <span className="ma2 f4">${product.price}</span>
        <AddToCart product={product} />
      </div>
    </article>

  )
}
