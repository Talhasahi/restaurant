"use client";

import { useEffect, useState } from "react";
import { useStore } from "@/context/StoreContext";

export default function MenuModal() {
  const { activeItem, closeItem, addToCart } = useStore();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  // reset quantity/added state whenever a new item opens
  useEffect(() => {
    setQty(1);
    setAdded(false);
  }, [activeItem]);

  const item = activeItem;
  const full = item ? Math.round(item.rating) : 0;

  const handleAdd = () => {
    if (!item) return;
    addToCart(qty);
    setAdded(true);
    setTimeout(() => {
      closeItem();
    }, 1000);
  };

  return (
    <div
      id="menuPop"
      className={item ? "open" : ""}
      onClick={(e) => {
        if (e.target === e.currentTarget) closeItem();
      }}
    >
      {item && (
        <div className="mpbox">
          <button className="mpclose" aria-label="Close" onClick={closeItem}>
            <i className="fas fa-times" />
          </button>
          <div className="mpimg">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={item.img} alt={item.title} />
          </div>
          <div className="mpbody">
            <div className="mpcat">{item.categoryLabel}</div>
            <div className="mptitle">{item.title}</div>
            <div className="mpstars">
              {Array.from({ length: full }).map((_, i) => (
                <i className="fas fa-star" key={i} />
              ))}
              {Array.from({ length: 5 - full }).map((_, i) => (
                <span key={"e" + i}>☆</span>
              ))}{" "}
              <span className="rev">
                {item.rating} ({item.reviews} reviews)
              </span>
            </div>
            <div className="mpdesc">{item.desc}</div>
            <div className="mpprice">
              {item.price}
              {item.oldPrice && <small>{item.oldPrice}</small>}
            </div>
            <div className="mpmeta">
              <div className="mpm">
                <div className="mpmv">{item.cal} kcal</div>
                <div className="mpml">Calories</div>
              </div>
              <div className="mpm">
                <div className="mpmv">{item.time} min</div>
                <div className="mpml">Prep Time</div>
              </div>
              <div className="mpm">
                <div className="mpmv">{item.rating}/5</div>
                <div className="mpml">Rating</div>
              </div>
            </div>
            <div className="mpqty">
              <button className="mpqbtn" onClick={() => setQty((q) => Math.max(1, q - 1))}>
                -
              </button>
              <span className="mpqnum">{qty}</span>
              <button className="mpqbtn" onClick={() => setQty((q) => q + 1)}>
                +
              </button>
              <span className="mpqlabel">portion</span>
            </div>
            <div className="mptags">
              {item.tags.map((t) => (
                <span className="mptag" key={t}>
                  {t}
                </span>
              ))}
            </div>
            <button className={`mpaddcart${added ? " added" : ""}`} onClick={handleAdd}>
              {added ? (
                <>
                  <i className="fas fa-check" /> Added to Cart!
                </>
              ) : (
                <>
                  <i className="fas fa-shopping-cart" /> Add to Cart
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
