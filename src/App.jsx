import { useState } from "react";
import productsData from "./data/products.json";
import ProductList from "./components/ProductList";
import CategoryFilter from "./components/CategoryFilter";

function App() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", ...new Set(productsData.map(p => p.category))];

  const filteredProducts =
    selectedCategory === "All"
      ? productsData
      : productsData.filter(p => p.category === selectedCategory);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-center mb-6">My Shop</h1>
      <CategoryFilter
        categories={categories}
        selected={selectedCategory}
        onSelect={setSelectedCategory}
      />
      <ProductList products={filteredProducts} />
    </div>
  );
}

export default App;
