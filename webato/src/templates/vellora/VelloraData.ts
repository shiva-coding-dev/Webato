// Types
export interface FoodItem {
    id: number;
    title: string;
    calories: string;
    imageURL: string;
    price: number | string;
    category: string;
    qty?: number;
    description?: string;
}

export interface FoodCategory {
    id: number;
    name: string;
    urlParam: string;
    icon?: any;
}

// Images
import c1 from "./img/c1.png";
import f1 from "./img/f1.png";
import f2 from "./img/f2.png";
import d1 from "./img/d1.png";
import i1 from "./img/i1.png";
import fi1 from "./img/fi1.png";
import r1 from "./img/r1.png";

// Categories
import { MdFastfood, MdIcecream } from "react-icons/md";
import { GiChickenOven, GiBowlOfRice, GiFishCooked } from "react-icons/gi";
import { FaAppleAlt } from "react-icons/fa";

export const Categories: FoodCategory[] = [
    { id: 1, name: "Chicken", urlParam: "chicken", icon: GiChickenOven },
    { id: 2, name: "Curry", urlParam: "curry", icon: MdFastfood },
    { id: 3, name: "Rice", urlParam: "rice", icon: GiBowlOfRice },
    { id: 4, name: "Fish", urlParam: "fish", icon: GiFishCooked },
    { id: 5, name: "Fruits", urlParam: "fruits", icon: FaAppleAlt },
    { id: 6, name: "Icecreams", urlParam: "icecreams", icon: MdIcecream },
    { id: 7, name: "Soft Drinks", urlParam: "drinks", icon: MdFastfood },
];

export const mockFoodItems: FoodItem[] = [
    {
        id: 1,
        title: "Spicy Chicken",
        calories: "450",
        imageURL: c1,
        price: "12.50",
        category: "chicken",
        description: "Spicy and crispy chicken wings.",
        qty: 1
    },
    {
        id: 2,
        title: "Fresh Strawberries",
        calories: "50",
        imageURL: f1,
        price: "5.00",
        category: "fruits",
        description: "Freshly picked strawberries.",
        qty: 1
    },
    {
        id: 3,
        title: "Mixed Fruit Bowl",
        calories: "120",
        imageURL: f2,
        price: "8.50",
        category: "fruits",
        qty: 1
    },
    {
        id: 4,
        title: "Cool Lime",
        calories: "80",
        imageURL: d1,
        price: "4.50",
        category: "drinks",
        qty: 1
    },
    {
        id: 5,
        title: "Chocolate Icecream",
        calories: "250",
        imageURL: i1,
        price: "6.00",
        category: "icecreams",
        qty: 1
    },
    {
        id: 6,
        title: "Grilled Fish",
        calories: "300",
        imageURL: fi1,
        price: "15.00",
        category: "fish",
        qty: 1
    },
    {
        id: 7,
        title: "Fried Rice",
        calories: "350",
        imageURL: r1,
        price: "10.00",
        category: "rice",
        qty: 1
    }
];

// Showcase Data
import Chicken from "./img/c3.png";
import Fish from "./img/fi3.png";
import Icecream from "./img/i1.png";
import Strawberry from "./img/f5.png";

export const showcaseData = [
    { id: 2, title: 'Strawberries', desc: "Fresh Strawberries", price: '7.25', imgSrc: Strawberry },
    { id: 3, title: 'Chicken', desc: "Mixed Kebab", price: '15.65', imgSrc: Chicken },
    { id: 4, title: 'Tilapia', desc: "Roasted Tilapia", price: '10.25', imgSrc: Fish },
    { id: 1, title: 'Icream', desc: "Chocolate & Vanila", price: '5.25', imgSrc: Icecream },
];
