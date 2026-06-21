import { useParams } from "react-router-dom";

function ProductDetail() {
  const { id } = useParams();

  return (
    <div>
      <h3>Product Detail Page</h3>
      <p>Product ID: {id}</p>
    </div>
  );
}

export default ProductDetail;