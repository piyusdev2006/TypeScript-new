import { ChaiCard } from "./components/ChaiCard";
import { Counter } from "./components/Counter";
import { ChaiList } from "./components/ChaiList";
import OrderForm from "./components/OrderForm";
import { Card } from "./components/Card";
import type { Chai } from "./types";

function App() {
  const menu: Chai[] = [
    { id: 1, name: "Masala", price: 30 },
    { id: 2, name: "Ginger", price: 25 },
    { id: 3, name: "Lemon", price: 40 },
  ];

  return (
    <div>
      {/* 1. Basic Props */}
      <ChaiCard name="Headphones" price={5000} />

      {/* 2. Counter Hook */}
      <Counter />

      {/* 3. Typed Array List */}
      <ChaiList items={menu} />

      {/* 4. Typed Form */}
      <OrderForm
        onSubmit={(order) => {
          console.log(`Placed order: ${order.name}, Cups: ${order.cups}`);
        }}
      />

      {/* 5. Props with Children */}
      <Card title="Chai and TypeScript" footer={<span>Footer Content</span>}>
        <p>This is wrapper content passed as children.</p>
      </Card>
    </div>
  );
}

export default App;
