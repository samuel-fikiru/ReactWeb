import React from "react";

function Menu({ ulStyle, liStyle }) {
  return (
    <ul className={ulStyle}>
      <li className={liStyle}>HOME</li>
      <li className={liStyle}>COMPANY</li>
      <li className={liStyle}>RESOURCES</li>
      <li className={liStyle}>ABOUT</li>
      <li className={liStyle}>CONTACT</li>
    </ul>
  );
}

export default Menu;
