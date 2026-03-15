import foodPizza from "@/assets/food-pizza.jpg";
import foodBurger from "@/assets/food-burger.jpg";
import foodFries from "@/assets/food-fries.jpg";
import foodCola from "@/assets/food-cola.jpg";
import foodSalad from "@/assets/food-salad.jpg";
import foodWings from "@/assets/food-wings.jpg";
import foodPasta from "@/assets/food-pasta.jpg";
import foodDessert from "@/assets/food-dessert.jpg";

export type Category = "All" | "Pizza" | "Burgers" | "Sides" | "Drinks" | "Pasta" | "Salads" | "Desserts";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: Category;
  rating: number;
  reviews: number;
  popular?: boolean;
}

export const categories: Category[] = ["All", "Pizza", "Burgers", "Sides", "Drinks", "Pasta", "Salads", "Desserts"];

export const menuItems: MenuItem[] = [
  {
    id: "1",
    name: "Pepperoni Pizza",
    description: "Classic pepperoni with mozzarella cheese and tomato sauce",
    price: 14.99,
    image: foodPizza,
    category: "Pizza",
    rating: 4.8,
    reviews: 234,
    popular: true,
  },
  {
    id: "2",
    name: "Classic Cheeseburger",
    description: "Angus beef patty with cheddar, lettuce, tomato & pickles",
    price: 12.49,
    image: foodBurger,
    category: "Burgers",
    rating: 4.7,
    reviews: 189,
    popular: true,
  },
  {
    id: "3",
    name: "Crispy French Fries",
    description: "Golden crispy fries with sea salt seasoning",
    price: 4.99,
    image: foodFries,
    category: "Sides",
    rating: 4.5,
    reviews: 312,
  },
  {
    id: "4",
    name: "Iced Cola",
    description: "Refreshing ice-cold cola with ice cubes",
    price: 2.99,
    image: foodCola,
    category: "Drinks",
    rating: 4.3,
    reviews: 156,
  },
  {
    id: "5",
    name: "Caesar Salad",
    description: "Fresh romaine with croutons, parmesan & caesar dressing",
    price: 9.99,
    image: foodSalad,
    category: "Salads",
    rating: 4.6,
    reviews: 98,
  },
  {
    id: "6",
    name: "BBQ Chicken Wings",
    description: "Crispy wings tossed in smoky BBQ sauce",
    price: 11.99,
    image: foodWings,
    category: "Sides",
    rating: 4.9,
    reviews: 267,
    popular: true,
  },
  {
    id: "7",
    name: "Spaghetti Marinara",
    description: "Al dente spaghetti with homemade marinara & fresh basil",
    price: 13.49,
    image: foodPasta,
    category: "Pasta",
    rating: 4.6,
    reviews: 145,
  },
  {
    id: "8",
    name: "Chocolate Brownie",
    description: "Warm fudge brownie topped with vanilla ice cream",
    price: 7.99,
    image: foodDessert,
    category: "Desserts",
    rating: 4.8,
    reviews: 203,
    popular: true,
  },
];
