import { NextResponse } from "next/server";

export async function GET() {
  const products = [
    {
      id: "0001",
      name: "Caramel Latte",
      description: "Espresso with caramel syrup and steamed milk",
      price: 16.9,
      imageUrl: "",
      category: "coffee",
    },
    {
      id: "0002",
      name: "Mocha",
      description: "Chocolate flavored espresso with milk",
      price: 17.9,
      imageUrl: "",
      category: "coffee",
    },
    {
      id: "0003",
      name: "Ice Tea Peach",
      description: "Refreshing iced tea with peach flavor",
      price: 14.5,
      imageUrl: "",
      category: "tea",
    },
  ];

  return NextResponse.json(products);
}
