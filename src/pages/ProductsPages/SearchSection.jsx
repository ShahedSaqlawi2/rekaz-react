import { useEffect, useState } from "react";
function SearchSection({ setsearchData, products }) {
  const [search, setSearch] = useState("");

  const searchInput = (e) => {
    e.preventDefault();
    const filteredProducts = products.filter((item) =>
      item.name.includes(search.trim())
    );
    setsearchData(filteredProducts);
    console.log(filteredProducts, filteredProducts);
  };

  return (
    <>
      <form action="">
        <div className="d-flex align-items-center gap-2">
          <label htmlFor="search">اسم المنتج</label>
          <input
            type="search"
            id="search"
            className="form-control"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button className="blueBtn" onClick={searchInput} type="submit">
            ابحث
          </button>
        </div>
      </form>
    </>
  );
}

export default SearchSection;
