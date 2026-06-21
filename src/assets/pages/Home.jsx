import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Home() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const itemsPerPage = 5;

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  // 🔍 FILTER
  const filteredProducts = products.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  // 📄 PAGINATION
  const start = (page - 1) * itemsPerPage;
  const end = start + itemsPerPage;
  const visibleProducts = filteredProducts.slice(start, end);

  return (
    <div>
      <h3>Products List</h3>

      {/* SEARCH */}
      <input
        placeholder="Search product..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setPage(1);
        }}
      />

      {/* PRODUCT LIST */}
      {visibleProducts.map((item) => (
        <div key={item.id} className="card">
          <Link to={`/product/${item.id}`}>
            📦 {item.title}
          </Link>
        </div>
      ))}

      {/* PAGINATION BUTTONS */}
      <div style={{ marginTop: "20px" }}>
        <button
          onClick={() => setPage(page - 1)}
          disabled={page === 1}
        >
          Prev
        </button>

        <button
          onClick={() => setPage(page + 1)}
          disabled={end >= filteredProducts.length}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default Home;