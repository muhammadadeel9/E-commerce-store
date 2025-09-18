import { useEffect, useRef, useState } from "react";
import { useLoaderData, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { Button } from "../components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../components/ui/card";

const Products = () => {
  const { addToCart } = useCart();
  const allProducts = useLoaderData(); 
  const [query, setQuery] = useState("");
  const [results, setResults] = useState(allProducts);
  const inputRef = useRef(null);
  const typingTimeoutRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    setResults(allProducts);
  }, [allProducts]);

  useEffect(() => {
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }
    typingTimeoutRef.current = setTimeout(() => {
      const q = query.trim().toLowerCase();
      if (!q) {
        setResults(allProducts);
        return;
      }
      setResults(
        allProducts.filter((p) =>
          (p.title || p.name || "").toLowerCase().includes(q)
        )
      );
    }, 400);

    return () => {
      if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    };
  }, [query, allProducts]);

  return (
    <section>
      <div className="mb-6">
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search products..."
          className="w-full max-w-md px-4 py-2 border rounded dark:bg-neutral-900 dark:border-neutral-700"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {results.map((p) => (
          <Card key={p.id}>
            <CardHeader>
              <Link to={`/products/${p.id}`} className="hover:underline">
                <CardTitle>{p.title || p.name}</CardTitle>
              </Link>
              <CardDescription>${Number(p.price).toFixed(2)}</CardDescription>
            </CardHeader>
            <CardContent>
              {p.image ? (
                <Link to={`/products/${p.id}`}>
                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-full h-40 object-contain cursor-pointer hover:opacity-80 transition-opacity"
                  />
                </Link>
              ) : null}
            </CardContent>
            <CardFooter>
              <Button
                onClick={() =>
                  addToCart({
                    id: p.id,
                    name: p.title ,
                    price: p.price,
                    image: p.image,
                  })
                }
                className="cursor-pointer"
              >
                Add to Cart
              </Button>
            </CardFooter>
          </Card>
        ))}
        {!results.length && (
          <p className="col-span-full text-center text-neutral-600 dark:text-neutral-400">
            No products found.
          </p>
        )}
      </div>
    </section>
  );
};

export default Products;
