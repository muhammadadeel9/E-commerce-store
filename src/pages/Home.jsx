import { Link } from "react-router-dom";

const Home = () => {
  return (
    <section className="text-center py-16">
      <h1 className="text-4xl font-bold mb-4">Welcome to E‑Commerce</h1>
      <p className="text-neutral-600 dark:text-neutral-300 mb-8">
        Find the best products at great prices.
      </p>
      <Link to={"/products"} className="inline-block">
        <span className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:pointer-events-none disabled:opacity-50 bg-blue-600 text-white hover:bg-blue-700 h-10 px-6">
          Shop Now
        </span>
      </Link>
    </section>
  );
};

export default Home;
