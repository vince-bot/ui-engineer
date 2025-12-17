export interface Car {
  name: string;
  price: string;
  color: "purple" | "skyblue";
  hex: string;
}

export const carData: Car[] = [
  {
    name: "Sports Car Purple",
    price: "$32,000",
    color: "purple",
    hex: "#544ae5",
  },
  {
    name: "Sports Car Purple",
    price: "$32,000",
    color: "purple",
    hex: "#544ae5",
  },
  {
    name: "Sports Car Blue",
    price: "$32,000",
    color: "skyblue",
    hex: "#7af1ff",
  },
  {
    name: "Sports Car Blue",
    price: "$32,000",
    color: "skyblue",
    hex: "#7af1ff",
  },
];