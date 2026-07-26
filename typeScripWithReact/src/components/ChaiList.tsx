import type { Chai } from "../types";
import { ChaiCard } from "./ChaiCard";

interface ChaiListProps {
  items: Chai[];
}

export function ChaiList({ items }: ChaiListProps) {
  return (
    <div>
      {items.map((itemChai) => (
        <ChaiCard
          key={itemChai.id}
          name={itemChai.name}
          price={itemChai.price}
          isSpecial={itemChai.price > 30}
        />
      ))}
    </div>
  );
}
