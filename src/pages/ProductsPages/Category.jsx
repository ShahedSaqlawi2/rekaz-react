import React, { useEffect, useState } from "react";
import axios from "axios";

function Category({ setsearchData, products, setCategory, category }) {
  useEffect(() => {
    axios
      .get("http://localhost:3001/category")
      .then((res) => {
        setCategory(res.data);
      })
      .catch((err) => console.error(err));
  }, []);

  const searchInput = (name) => {
    const filteredData = products.filter((item) => item.categry === name);
    console.log("filteredData", filteredData);
    setsearchData(filteredData);
  };

  return (
    <div className="d-flex flex-lg-column flex-row gap-2">
      {category.map((cat) => {
        return (
          <div
            className="p-2 cartName"
            key={cat.id}
            onClick={() => searchInput(cat.name)}
          >
            <h4>{cat.name}</h4>
          </div>
        );
      })}
      {/* {searchData.map((item) => {
        return (
          <>
            <div
              className="d-flex flex-column p-2 gap-3"
              key={item.id}
              onCanPlay={searchInput}
            >
              <p>{item.name}</p>
            </div>
          </>
        );
      })} */}
    </div>
  );
}

export default Category;
