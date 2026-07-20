"use client";

import { scrollToId } from "@/lib/scroll";

const FEATURES = [
  {
    cls: "r",
    icon: "fa-leaf",
    title: "100% Fresh Ingredients",
    text: "We source locally and sustainably. Every ingredient is hand-picked daily for maximum freshness.",
  },
  {
    cls: "y",
    icon: "fa-award",
    title: "Award-Winning Recipes",
    text: "Our signature recipes have won national culinary awards 5 years in a row.",
  },
  {
    cls: "g",
    icon: "fa-shipping-fast",
    title: "Lightning-Fast Delivery",
    text: "Order online and get hot, fresh food at your door in under 25 minutes, guaranteed.",
  },
];

export default function About() {
  return (
    <section id="about">
      <div className="container">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5" data-aos="fade-right">
            <div className="astack">
              <div className="aexp">
                <span className="anum">12+</span>
                <small>Years of<br />Excellence</small>
              </div>
              <div className="amain">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/img/about1.jpg" alt="Restaurant" />
              </div>
              <div className="asm">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/img/about2.jpg" alt="" />
              </div>
            </div>
          </div>
          <div className="lg:col-span-7" data-aos="fade-left">
            <span className="slbl">Our Story</span>
            <h2 className="stitle text-left">
              We Invite You to Visit
              <br />
              Our <span>Food Restaurant</span>
            </h2>
            <div className="sline lft" />
            <p className="sdesc mb-6">
              Founded in 2012, Cafe Delites began as a small corner joint with a big dream - to serve food
              that brings people together. Today we&apos;re proud to serve thousands of happy
              customers every week with the same passion that started it all.
            </p>
            <div className="mb-6">
              {FEATURES.map((f) => (
                <div className="fti" key={f.title}>
                  <div className={`ftico ${f.cls}`}>
                    <i className={`fas ${f.icon}`} />
                  </div>
                  <div>
                    <h6>{f.title}</h6>
                    <p>{f.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <a
              href="#menu"
              className="btn-red"
              onClick={(e) => {
                e.preventDefault();
                scrollToId("#menu");
              }}
            >
              <i className="fas fa-book-open" />
              View Full Menu
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
