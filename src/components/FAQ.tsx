"use client";

import { useEffect, useRef } from "react";

const faqs = [
  { q: "Is there a minimum follower count to apply?", a: "There's no hard minimum — we evaluate creators holistically based on content quality, engagement, and audience connection. Even nano-creators with highly engaged communities are welcome." },
  { q: "Is travel reimbursement provided?", a: "We cover accommodation for all selected creators. Travel reimbursement is offered on a case-by-case basis for international creators. Details are shared in your acceptance letter." },
  { q: "Can I apply as a team or co-creators?", a: "Yes! You can apply as a duo or small team. Each member should be listed in the application and all relevant social links included." },
  { q: "What is the Creator Code of Conduct?", a: "FanFest 2026 requires all participating creators to maintain a respectful, inclusive environment for fans and fellow creators. The full CoC is available on our website." },
  { q: "Will I be paid to participate?", a: "Selected creators receive a comprehensive perks package including accommodation, a dedicated stage slot, and promotional exposure. Paid partnerships are available separately through our brand matching program." },
];

export default function FAQ() {
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.classList.contains("faq-q")) return;

      const item = target.closest(".faq-item") as HTMLElement;
      if (!item) return;

      const wasOpen = item.classList.contains("open");
      list.querySelectorAll(".faq-item").forEach((i) => i.classList.remove("open"));
      if (!wasOpen) item.classList.add("open");
    };

    list.addEventListener("click", handleClick);
    return () => list.removeEventListener("click", handleClick);
  }, []);

  return (
    <section className="who" id="faq">
      <p className="section-tag">Frequently Asked Questions</p>
      <h2 className="section-title">Got Questions?</h2>
      <div className="faq-list" ref={listRef}>
        {faqs.map((faq, i) => (
          <div key={i} className="faq-item">
            <div className="faq-q">{faq.q}</div>
            <div className="faq-a">{faq.a}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
