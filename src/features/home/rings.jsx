import { useMemo, useState } from "react";
import "./rings.css";
import Header from "../../components/layout/header";
import Navbar from "../../components/layout/navbar";
import { useLanguage } from "../../components/common/useLanguage";

import ring1 from "../../assets/Images/rings/rings.jpg";
import ring2 from "../../assets/Images/rings/rings1.jpg";
import ring3 from "../../assets/Images/rings/rings2.jpg";
import ring4 from "../../assets/Images/rings/rings3.jpg";

const catalog = [
  {
    id: 1,
    key: "firoza",
    img: ring1,
    price: 1450,
    oldPrice: 2100,
    inStock: true,
    isBestSeller: true,
  },
  {
    id: 2,
    key: "hakik",
    img: ring2,
    price: 699,
    oldPrice: 899,
    inStock: true,
    isBestSeller: false,
  },
  {
    id: 3,
    key: "pyrite",
    img: ring3,
    price: 699,
    oldPrice: 899,
    inStock: false,
    isBestSeller: false,
  },
  {
    id: 4,
    key: "quartz",
    img: ring4,
    price: 699,
    oldPrice: 899,
    inStock: true,
    isBestSeller: true,
  },
];

function Rings() {
  const { t } = useLanguage();
  const ui = t.rings;

  const [availabilityFilter, setAvailabilityFilter] = useState("all");
  const [priceFilter, setPriceFilter] = useState("all");
  const [sortBy, setSortBy] = useState("best");
  const [searchTerm, setSearchTerm] = useState("");

  const products = useMemo(() => {
    const localizedProducts = catalog.map((item) => {
      const translated = ui.products[item.key] || {};
      return {
        ...item,
        name: translated.name || item.key,
        shortDesc: translated.desc || "",
      };
    });

    const filtered = localizedProducts.filter((item) => {
      if (availabilityFilter === "in" && !item.inStock) {
        return false;
      }
      if (availabilityFilter === "out" && item.inStock) {
        return false;
      }

      if (priceFilter === "under1000" && item.price >= 1000) {
        return false;
      }
      if (priceFilter === "1000plus" && item.price < 1000) {
        return false;
      }

      if (
        searchTerm.trim() &&
        !item.name.toLowerCase().includes(searchTerm.trim().toLowerCase())
      ) {
        return false;
      }

      return true;
    });

    const sorted = [...filtered];
    if (sortBy === "priceLow") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === "priceHigh") {
      sorted.sort((a, b) => b.price - a.price);
    } else {
      sorted.sort((a, b) => Number(b.isBestSeller) - Number(a.isBestSeller));
    }

    return sorted;
  }, [availabilityFilter, priceFilter, searchTerm, sortBy, ui.products]);

  return (
    <>
      <Header />
      <Navbar />

      <section className="rings-page">
        <div className="rings-container">
          <div className="rings-hero">
            <p>{ui.subtitle}</p>
            <h1>{ui.title}</h1>
          </div>

          <div className="rings-toolbar">
            <label className="rings-search">
              <span>{ui.searchLabel}</span>
              <input
                type="text"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder={ui.searchPlaceholder}
              />
            </label>

            <div className="rings-controls">
              <label>
                <span>{ui.filterLabel}</span>
                <select
                  value={availabilityFilter}
                  onChange={(event) => setAvailabilityFilter(event.target.value)}
                >
                  <option value="all">{ui.availability.all}</option>
                  <option value="in">{ui.availability.inStock}</option>
                  <option value="out">{ui.availability.outOfStock}</option>
                </select>
              </label>

              <label>
                <span>{ui.priceLabel}</span>
                <select
                  value={priceFilter}
                  onChange={(event) => setPriceFilter(event.target.value)}
                >
                  <option value="all">{ui.priceOptions.all}</option>
                  <option value="under1000">{ui.priceOptions.under1000}</option>
                  <option value="1000plus">{ui.priceOptions.above1000}</option>
                </select>
              </label>

              <label>
                <span>{ui.sortLabel}</span>
                <select value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
                  <option value="best">{ui.sortOptions.bestSelling}</option>
                  <option value="priceLow">{ui.sortOptions.priceLowToHigh}</option>
                  <option value="priceHigh">{ui.sortOptions.priceHighToLow}</option>
                </select>
              </label>
            </div>
          </div>

          <div className="rings-grid">
            {products.length === 0 ? (
              <div className="rings-empty-state">
                <h3>{ui.emptyTitle}</h3>
                <p>{ui.emptySubtitle}</p>
              </div>
            ) : (
              products.map((item) => {
                const hasDiscount = item.oldPrice > item.price;
                const discount = hasDiscount
                  ? Math.round(((item.oldPrice - item.price) / item.oldPrice) * 100)
                  : 0;

                return (
                  <article className="ring-card" key={item.id}>
                    {hasDiscount ? <span className="sale">{ui.saleTag} {discount}%</span> : null}

                    <div className="img-box">
                      <img src={item.img} alt={item.name} loading="lazy" />
                    </div>

                    <div className="card-content">
                      <p className="name">{item.name}</p>
                      <p className="desc">{item.shortDesc}</p>

                      <div className="price">
                        {hasDiscount ? <span className="old">₹{item.oldPrice}</span> : null}
                        <span className="new">₹{item.price}</span>
                      </div>

                      <div className="ring-card-meta">
                        <span className={`stock ${item.inStock ? "in" : "out"}`}>
                          {item.inStock ? ui.availability.inStock : ui.availability.outOfStock}
                        </span>
                        <button type="button">{ui.viewProduct}</button>
                      </div>
                    </div>
                  </article>
                );
              })
            )}
          </div>
        </div>
      </section>
    </>
  );
}

export default Rings;