const d = {
  arrow: "M4 12h15M13 6l6 6-6 6", menu: "M3 8h18M3 16h18", check: "m5 12.5 4.5 4.5L19 7.5", alert: "M12 3 2.5 20h19zM12 10v4.5M12 17.4v.2", plus: "M12 4v16M4 12h16",
  whatsapp: "M4 20l1.3-4A8 8 0 1 1 8.3 18.800zM9 9c.3 3 2.7 5.5 6 6l1-1.8-2-1-1 .8c-1-.4-1.7-1.2-2.2-2.200l.9-1-.9-2z", phone: "M6 3h4l1.5 5-2.5 2c1 2.5 2.5 4 5 5l2-2.5 5 1.500v4c0 2-2 3-4 2.500C10 19 5 14 3.5 7 3 5 4 3 6 3", email: "M3 6h18v13H3zM3.5 7l8.5 6.500L20.5 7",
};
export function Icon({ name, flip }: { name: keyof typeof d; flip?: boolean }) {
  return <svg className={flip ? "icon flip" : "icon"} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d[name]} /></svg>;
}
