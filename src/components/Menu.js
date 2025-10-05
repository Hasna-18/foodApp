import React, { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";

function MenuItem({ imgSrc, name, description, reverse }) {
  const { ref, inView } = useInView({ triggerOnce: false, threshold: 0.3 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (inView) setVisible(true);
    else setVisible(false);
  }, [inView]);

  return (
    <div
      ref={ref}
      style={{
        display: "flex",
        flexDirection: reverse ? "row" : "row-reverse", // image right by default
        alignItems: "center",
        justifyContent: "center",
        gap: "30px",
        width: "100%",
        maxWidth: 1100,
        margin: "60px auto",
        padding: "20px",
      }}
    >
      {/* img fade and move */}
      <img
        src={imgSrc}
        alt={name}
        style={{
          width: 300,
          borderRadius: 12,
          transform: visible
            ? "translateX(0)"
            : reverse
            ? "translateX(-120px)"
            : "translateX(120px)", // slide from side
          opacity: visible ? 1 : 0,
          transition: "all 1s ease",
        }}
      />

      {/* fade text */}
      <div
        style={{
          flex: 1,
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(30px)",
          transition: "all 1.2s ease",
        }}
      >
        <h3 style={{ color: "#e67e22", fontSize: "1.5rem", marginBottom: "10px" }}>
          {name}
        </h3>
        <p style={{ fontSize: "1.05rem", color: "#555" }}>{description}</p>
      </div>
    </div>
  );
}

function Menu() {
  const menuItems = [
    {
      imgSrc: "/img/strawberry.jpg",
      name: "Strawberry Cheesecake",
      description:"A creamy, velvety cheesecake layered with fresh strawberries and buttery graham crust — a perfect mix of sweet and tangy",
      reverse: false,
    },
    {
      imgSrc: "/img/chocolava.jpg",
      name: "Chocolate Lava Cake",
      description:"A rich chocolate cake with a molten, gooey center that melts in your mouth — pure bliss for every chocolate lover",
      reverse: true,
    },
    {
      imgSrc: "/img/creme.jpg",
      name: "Crème Brûlée",
      description:"Silky vanilla custard topped with a golden caramelized sugar crust — crack it open to taste luxury in every bite",
      reverse: false,
    },///
    {
      imgSrc: "/img/tiramisu.jpg",
      name: "Tiramisu",
      description:"An Italian masterpiece made with espresso-soaked ladyfingers, mascarpone cream, and a dusting of cocoa — elegant and irresistible",
      reverse: true,
    },
    {
      imgSrc: "/img/redvelvet.jpg",
      name: "Red Velvet Cupcake",
      description:"Soft crimson cake crowned with smooth cream cheese frosting — a delightful balance of sweetness and charm",
      reverse: false,
    },
    {
      imgSrc: "/img/baklava.jpg",
      name: "Baklava",
      description:"Layers of crispy filo pastry filled with chopped nuts and drenched in honey syrup — a heavenly Middle Eastern delight",
      reverse: true,
    },
    {
      imgSrc: "/img/macarons.jpg",
      name: "Macarons",
      description:"Colorful French almond cookies with a crisp shell and soft ganache center — a bite-sized piece of art",
      reverse: false,
    },
  ];

  return (
    <div id="menu">
      <h2
        style={{
          textAlign: "center",
          color: "#e67e22",
          marginTop: "40px",
          marginBottom: "30px",
          fontSize: "2rem",
        }}
      >
        Our Menu 🍽️
      </h2>

      {menuItems.map((item, index) => (
        <MenuItem
          key={index}
          imgSrc={item.imgSrc}
          name={item.name}
          description={item.description}
          reverse={item.reverse}
        />
      ))}
    </div>
  );
}

export default Menu;
