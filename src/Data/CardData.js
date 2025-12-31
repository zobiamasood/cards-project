import burgerImg from "../assets/burger.webp"
import friedChickenImg from "../assets/fried chicken.jpg"
import bologneseImg from "../assets/carbonara.jpg"
import sushiImg from "../assets/sushi.jpg"
import steakImg from "../assets/steak1.jpg"
import PizzaImg from "../assets/pizza.jpg"
import tikkaImg from "../assets/tikka.jpg"
import pastaImg from "../assets/Tuscan-Chicken-Pasta-1-of-1.jpg"
import React from 'react'

const CardData = [
    {
        title: "Classic Cheese Burger",
        desc: "A delicious classic cheese burger featuring a juicy beef patty, creamy melted cheese, fresh vegetables, and signature sauces in a warm toasted bun.",
        price: "$5.99",
        topPick: "Top Pick",
        img: burgerImg
    },
    {
        title: "Spicy Fried Chicken",
        desc: "Crispy, golden-fried chicken coated with bold spices and a fiery kick ,Juicy on the inside with a perfectly crunchy texture, perfect for spice lovers.",
        price: "$3.45",
        topPick: "Hot & Spicy",
        img: friedChickenImg
    },
    {
        title: "Bolognese Spaghetti",
        desc: "Perfectly cooked spaghetti served with a rich and hearty tomato-based Bolognese sauce, slow-cooked to perfection with aromatic herbs and spices",
        price: "$2.95",
        topPick: "Recommended",
        img: bologneseImg
    },
    {
        title: "Sushi",
        desc: "Freshly prepared sushi made with perfectly seasoned rice, carefully rolled with fresh ingredients and balanced flavors",
        price: "$6.00",
        topPick: "Chef's Special",
        img: sushiImg
    },
    {
        title: "Beef Steak",
        desc: "Juicy, tender beef steak grilled to perfection and infused with garlic and a blend of herbs and spices for a rich, savory flavor,with a perfectly seared crust, offering a hearty and flavorful meal.",
        price: "$7.49",
        topPick: "Chef's Special",
        img: steakImg

    },
    {
        title: "Pepperoni Pizza",
        desc: "Freshly baked pizza with a crispy golden crust, topped with rich tomato sauce, melted cheese, and spicy pepperoni slices",
        price: "$5.00",
        topPick: "Top Rated",
        img: PizzaImg
    },
    {
        title: "Chicken Tikka",
        desc: "Tender chicken pieces marinated in spices and yogurt, grilled to perfection for a juicy, flavorful, and smoky taste",
        price: "$4.50",
        topPick: "Hot & Spicy",
        img: tikkaImg
    },
    {
        title: "Tuscan Chicken Pasta",
        desc: "Grilled chicken tossed with pasta in a creamy sun-dried tomato and garlic sauce, flavored with fresh herbs.A rich, hearty, and flavorful dish.",
        price: "$5.50",
        topPick: "New!",
        img: pastaImg
    }
]
export default CardData
