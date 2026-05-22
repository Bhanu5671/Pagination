import { useEffect, useState } from "react";
import Pagination from "./components/Pagination"
import "./App.css"

function App() {

  const [products, setProducts] = useState();
  const [totalPages, setTotalPages] = useState();
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    const result = await fetch(`https://dummyjson.com/products?limit=10&skip=${(currentPage - 1) * 10}`);
    const product = await result.json();
    setProducts(product.products)
    setTotalPages(Math.ceil(product.total / 10))
    setLoading(false);
  }

  useEffect(() => {
    fetchData()
  }, [currentPage])

  const handlePageChange = (page) => {
    setCurrentPage(page)
  }


  return (
    <main className="app-shell">
      <header className="app-header">
        <div>
          <p className="eyebrow">Product Pagination</p>
          <h1>Discover sample items with smooth paging</h1>
          <p className="subtitle">A responsive product grid with modern controls, shadows, and soft gradients.</p>
        </div>
      </header>

      <div className="product-grid">
        {
          products?.map(((product, index) => (
            <article key={index} className="product-card">
              <img src={product.thumbnail} alt={product.title} className="product-image" />
              <span className="product-title">{product.title}</span>
            </article>
          )))
        }
      </div>

      <Pagination totalPages={totalPages} onPageChange={handlePageChange} currentPage={currentPage} />

      {
        loading && <div className="loading">
          <div className="loading-text">Loading...</div>
        </div>
      }
    </main>
  )
}

export default App
