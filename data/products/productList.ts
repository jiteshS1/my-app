export interface Product {
    id: number;
    name: string;
    description: string;
    price: number;
    quantity: number;
    image: string;
  }
  
  export const products: Product[] = [
    {
      id: 1,
      name: "Wireless Headphones",
      description: "Noise-cancelling over-ear wireless headphones with 20-hour battery life.",
      price: 129.99,
      quantity: 15,
      image: "https://images.unsplash.com/photo-1580894908361-967195033215?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 2,
      name: "Smart Watch",
      description: "Fitness tracking smartwatch with heart rate monitor and GPS.",
      price: 99.99,
      quantity: 0,
      image: "https://images.unsplash.com/photo-1519744792095-2f2205e87b6f?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 3,
      name: "Bluetooth Speaker",
      description: "Portable waterproof Bluetooth speaker with deep bass.",
      price: 59.99,
      quantity: 0,
      image: "https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 4,
      name: "Laptop Stand",
      description: "Adjustable aluminum laptop stand for desk ergonomics.",
      price: 39.99,
      quantity: 30,
      image: "https://images.unsplash.com/photo-1593642532842-98d0fd5ebc1a?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: 5,
      name: "Mechanical Keyboard",
      description: "RGB backlit mechanical keyboard with blue switches.",
      price: 79.99,
      quantity: 20,
      image: "https://images.unsplash.com/photo-1610395219791-6d1c92e6a0de?auto=format&fit=crop&w=800&q=80",
    },
  ];
  