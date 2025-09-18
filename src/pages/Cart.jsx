import { useCart } from "../context/CartContext";
import { Button } from "../components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription,
} from "../components/ui/card";

const Cart = () => {
  const { items, removeFromCart } = useCart();
  const total = items.reduce((acc, i) => acc + i.price * i.qty, 0);

  return (
    <section>
      <h2 className="text-2xl font-semibold mb-4">Your Cart</h2>
      {!items.length ? (
        <p className="text-neutral-600 dark:text-neutral-400">
          Your cart is empty.
        </p>
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <Card key={item.id}>
              <CardHeader className="flex-row items-center gap-4">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-contain rounded"
                  />
                ) : null}
                <div>
                  <CardTitle>{item.name}</CardTitle>
                  <CardDescription>
                    ${Number(item.price).toFixed(2)} each • Qty: {item.qty} •
                    Subtotal: ${(item.price * item.qty).toFixed(2)}
                  </CardDescription>
                </div>
              </CardHeader>
              <CardContent></CardContent>
              <CardFooter className="justify-end">
                <Button
                  variant="outline"
                  className="text-red-600 border-red-200 dark:border-neutral-700"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </Button>
              </CardFooter>
            </Card>
          ))}
          <div className="flex items-center justify-end font-semibold">
            Total: ${total.toFixed(2)}
          </div>
        </div>
      )}
    </section>
  );
};

export default Cart;
