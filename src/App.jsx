import React, { useState, useEffect, useContext, createContext, useRef, useMemo, useCallback,} from "react";

const ThemeContext = createContext();

function App() {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div
        style={{
          background: theme === "dark" ? "#222" : "#f4f4f4",
          color: theme === "dark" ? "#fff" : "#000",
          minHeight: "92vh",
          padding: "20px",
          fontFamily: "sans-serif",
          transition: "all 0.3s",
        }}
      >
        <Header />
        <ProductList />
      </div>
    </ThemeContext.Provider>
  );
}

function Header() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <header
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        borderBottom: "1px solid #ccc",
        paddingBottom: "10px",
      }}
    >
      <h2>Hooklar Do‘koni 🛒</h2>

      <button
        onClick={toggleTheme}
        style={{ padding: "8px 12px", cursor: "pointer" }}
      >
        {theme === "light" ? "🌙 Tungi rejim" : "☀️ Kunduzgi rejim"}
      </button>
    </header>
  );
}

function ProductList() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    const fakeData = [
      { id: 1, name: "iPhone 15 Pro", price: 1200 },
      { id: 2, name: "Samsung Galaxy S24", price: 1000 },
      { id: 3, name: "MacBook Air M3", price: 1400 },
      { id: 4, name: "Asus ROG Strix", price: 1800 },
      { id: 5, name: "AirPods Pro 2", price: 250 },
    ];

    const timer = setTimeout(() => {
      setProducts(fakeData);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const focusSearch = () => {
    inputRef.current.focus();
  };

  const filteredProducts = useMemo(() => {
    return products.filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [products, search]);

  const handleDelete = useCallback((id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  }, []);

  return (
    <div style={{ marginTop: "20px" }}>
      <div style={{ marginBottom: "10px" }}>
        <input
          ref={inputRef}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Qidirish..."
          style={{ padding: "8px", marginRight: "10px" }}
        />

        <button onClick={focusSearch} style={{ padding: "8px" }}>
          Focus
        </button>
      </div>

      {filteredProducts.map((p) => (
        <div
          key={p.id}
          style={{
            padding: "10px",
            border: "1px solid #ccc",
            marginBottom: "8px",
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <span>
            {p.name} - ${p.price}
          </span>

          <button onClick={() => handleDelete(p.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default App;