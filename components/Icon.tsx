const d = {
  arrow: "M4 12h15M13 6l6 6-6 6", menu: "M3 8h18M3 16h18", check: "m5 12.5 4.5 4.5L19 7.5", alert: "M12 3 2.5 20h19zM12 10v4.5M12 17.4v.2", plus: "M12 4v16M4 12h16",
  whatsapp: "M4 20l1.3-4A8 8 0 1 1 8.3 18.800zM9 9c.3 3 2.7 5.5 6 6l1-1.8-2-1-1 .8c-1-.4-1.7-1.2-2.2-2.200l.9-1-.9-2z", phone: "M6 3h4l1.5 5-2.5 2c1 2.5 2.5 4 5 5l2-2.5 5 1.500v4c0 2-2 3-4 2.500C10 19 5 14 3.5 7 3 5 4 3 6 3", play: "M8 5v14l11-7z", minus: "M5 12h14", chevron: "m6 9 6 6 6-6", cart: "M3 4h3l2.4 11h10L21 8H7M9.5 19.5h.1M17 19.5h.1", box: "M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8", receipt: "M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6", truck: "M3 6h11v11H3zM14 10h4l3 3.5V17h-7M7 19.5h.1M17 19.5h.1", bell: "M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20.5h4", down: "M12 4v15M6 13l6 6 6-6",
  email: "M3 6h18v13H3zM3.5 7l8.5 6.500L20.5 7",
};
export function Icon({ name, flip }: { name: keyof typeof d; flip?: boolean }) {
  return <svg className={flip ? "icon flip" : "icon"} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d[name]} /></svg>;
}
