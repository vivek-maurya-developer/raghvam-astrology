import { useMemo, useState } from "react";
import "./rudraksha.css";
import { useLanguage } from "../../components/common/useLanguage";

import r1 from "../../assets/Images/rudraksha/r.jpg";
import r2 from "../../assets/Images/rudraksha/r1.jpg";
import r3 from "../../assets/Images/rudraksha/r2.jpg";
import r4 from "../../assets/Images/rudraksha/r3.jpg";

import Header from "../../components/layout/header";
import Navbar from "../../components/layout/navbar";

const catalog = [
  {
    id: 1,
    key: "ganesh",
    img: r1,
    price: 1100,
    oldPrice: 1500,
    inStock: true,
    isBestSeller: true,
  },
  {
    id: 2,
    key: "mukhi7",
    img: r2,
    price: 850,
    oldPrice: 1100,
    inStock: true,
    isBestSeller: true,
  },
  {
    id: 3,
    key: "mukhi5",
    img: r3,
    price: 850,
    oldPrice: 1100,
    inStock: false,
    isBestSeller: false,
  },
  {
    id: 4,
    key: "mukhi3",
    img: r4,
    price: 850,
    oldPrice: 1100,
    inStock: true,
    isBestSeller: false,
  },
];

function Rudraksha() {
  const { t } = useLanguage();
  const ui = t.rudraksha;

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

      <section className="rudraksha-page">
        <div className="rudraksha-container">
          <div className="rudraksha-hero">
            <p>{ui.subtitle}</p>
            <h1 className="rudraksha-title">{ui.title}</h1>
          </div>

          <div className="rudraksha-toolbar">
            <label className="rudraksha-search">
              <span>{ui.searchLabel}</span>
              <input
                type="text"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder={ui.searchPlaceholder}
              />
            </label>

            <div className="rudraksha-controls">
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

          <div className="rudraksha-grid">
            {products.length === 0 ? (
              <div className="rudraksha-empty-state">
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
                  <article className="rudraksha-card" key={item.id}>
                    {hasDiscount ? <span className="rudraksha-sale">{ui.saleTag} {discount}%</span> : null}

                    <div className="rudraksha-img-box">
                      <img src={item.img} alt={item.name} loading="lazy" />
                    </div>

                    <div className="rudraksha-card-content">
                      <p className="rudraksha-name">{item.name}</p>
                      <p className="rudraksha-desc">{item.shortDesc}</p>

                      <div className="rudraksha-price">
                        {hasDiscount ? <span className="rudraksha-old">₹{item.oldPrice}</span> : null}
                        <span className="rudraksha-new">₹{item.price}</span>
                      </div>

                      <div className="rudraksha-card-meta">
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

export default Rudraksha;