const d = {
  arrow: "M4 12h15M13 6l6 6-6 6", menu: "M3 8h18M3 16h18", search: "M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13M15.5 15.5 21 21",
  left: "M9 5 4 10l5 5M4 10h9a6 6 0 0 1 6 6v3", right: "m15 5 5 5-5 5M20 10h-9a6 6 0 0 0-6 6v3", check: "m5 12.5 4.5 4.5L19 7.5",
  alert: "M12 3 2.5 20h19zM12 10v4.5M12 17.4v.2", plus: "M12 4v16M4 12h16", wait: "M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18", cross: "m6 6 12 12M18 6 6 18",
};
export function Icon({ name, flip }: { name: keyof typeof d; flip?: boolean }) {
  return <svg className={flip ? "icon flip" : "icon"} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d[name]} /></svg>;
}
