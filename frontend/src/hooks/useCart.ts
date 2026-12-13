import { useState } from "react";
import type { ClothingProduct } from "../data/data";

export default function useCart(products: ClothingProduct[]){  const [itemsQuantity, setItemsQuantity] = useState<ItemsQuantity[]>([]);
  const [checkoutItems, setCheckoutItems] = useState<CheckoutItem[]>([]);
  const [PreviousProducts, setPrevoiusProducts] = useState(products);

    
}