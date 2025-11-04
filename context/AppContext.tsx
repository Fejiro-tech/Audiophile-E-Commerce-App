"use client";

import {
  createContext,
  useContext,
  ReactNode,
  useState,
} from "react";

interface AppContextType {
  [key: string]: any;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [activeCategory, setActiveCategory] = useState<any>();
  const [activeProduct, setActiveProduct] = useState();
  const [cart, setCart] = useState<any[]>([]); // 🛒 cart state added

  function fetchProduct(product: any) {
    setActiveProduct(product);
  }

  async function fetchActiveCategory(category: string) {
    fetch("/assets/db.json")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load data");
        return res.json();
      })
      .then((json) => {
        const activeCategoryData = json.data.filter(
          (item: any) => item.category == category
        );
        console.log(activeCategoryData[0].categoryImage.desktop);
        setActiveCategory(activeCategoryData);
      })
      .catch((err) => {
        console.log("error fetching data");
        console.error(err);
      });
  }

  // 🧩 Add to cart logic
  const addToCart = (product: any, quantity: number) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        // If product already exists, update quantity
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        // Otherwise, add as new item
        return [...prevCart, { ...product, quantity }];
      }
    });
  };

  // (optional helper functions if you’ll need them later)
  const removeFromCart = (id: number) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const clearCart = () => setCart([]);

  return (
    <AppContext.Provider
      value={{
        activeCategory,
        fetchActiveCategory,
        fetchProduct,
        activeProduct,
        cart, // 🛒 added
        addToCart, // 🛒 added
        removeFromCart, // optional
        clearCart, // optional
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error("Context must be used inside a provider");
  }

  return context;
};
