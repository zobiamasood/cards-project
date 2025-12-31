import React from 'react'
import "../App.css"
import { BookmarkPlus } from "lucide-react"

const Card = ({ title, desc, price, topPick, img }) => {
  return (
    <div
      className="card"
      style={{
        backgroundImage: `url(${img})`,
        backgroundPosition: "center",
        backgroundSize: "cover",
        color: "white"
      }}
    >
      {/* Top Section */}
      <div className="top">
        {topPick && <button className="pick">{topPick}</button>}
        <button className="icon"><BookmarkPlus /></button>
      </div>

      {/* Center Section */}
      <div className="center content-shadow">
        <h1>{title}</h1>
        <p>{desc}</p>
      </div>

      {/* Bottom Section */}
      <div className="bottom content-shadow">
        <p className="price">{price}</p>
        <button className="pick">Add to Cart</button>
      </div>
    </div>
  )
}

export default Card
