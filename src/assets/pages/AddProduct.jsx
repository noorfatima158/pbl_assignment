import { useState } from "react";

function AddProduct() {
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name) {
      setMsg("⚠ Product name required");
    } else {
      setMsg("✅ Product Added: " + name);
      setName("");
    }
  };

  return (
    <div>
      <h3>Add Product</h3>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Enter product name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button type="submit">Add</button>
      </form>

      <p>{msg}</p>
    </div>
  );
}

export default AddProduct;