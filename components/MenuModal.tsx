"use client";

import { useStore } from "@/context/StoreContext";

export default function MenuModal() {
  const { activeItem, closeItem, dict } = useStore();
  const t = dict.menuModal;

  const item = activeItem;
  const full = item ? Math.round(item.rating) : 0;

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
          <button className="mpclose" aria-label={dict.common.close} onClick={closeItem}>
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
                {item.rating} ({item.reviews} {t.reviews})
              </span>
            </div>
            <div className="mpdesc">{item.desc}</div>
            <div className="mpprice">
              {item.price}
              {item.oldPrice && <small>{item.oldPrice}</small>}
            </div>
            <div className="mpmeta">
              <div className="mpm">
                <div className="mpmv">{item.cal} {t.kcal}</div>
                <div className="mpml">{t.calories}</div>
              </div>
              <div className="mpm">
                <div className="mpmv">{item.time} {t.min}</div>
                <div className="mpml">{t.prepTime}</div>
              </div>
              <div className="mpm">
                <div className="mpmv">{item.rating}/5</div>
                <div className="mpml">{t.rating}</div>
              </div>
            </div>
            <div className="mptags">
              {item.tags.map((t) => (
                <span className="mptag" key={t}>
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
