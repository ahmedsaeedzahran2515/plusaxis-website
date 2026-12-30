import math, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from studio import *
DARK = "#0b0c0e"


def dark_stage():
    slab(60, 60, .01, .1, mat("#08090a", .22), (0, 0, -.012))
    area((-4.6, 4.2, 3), (0, 0, .7), (.5, 5), 130, "#ff2a30"); area((4.6, 3.4, 3), (0, 0, .7), (.5, 5), 150, "#dfe6ff"); area((0, -2, 7), (0, 0, 0), (6, 2.5), 90)


def open_wide(lang, out, frames, only=None, size=(1440, 810), samples=24):
    """The laptop opens while the camera moves in."""
    start(*size, samples); dark_stage(); root = empty(); hinge = laptop(png("property", "main", lang), root)
    for i in range(frames):
        if only is not None and i not in only: continue
        t = i / (frames - 1); o = ease(t / .72); c = ease(t)
        hinge.rotation_euler = (-math.radians(mix(26, 109, o)), 0, 0); root.rotation_euler = (0, 0, math.radians(mix(-24 if lang == "en" else 24, 0, c)))
        camera(mix((0, -7.2, 2.9), (0, -5.7, 1.5), c), (0, mix(.1, .6, c), mix(.42, 1.06, ease(t / .5))), mix(56, 60, c)); save(f"{out}/{i:02d}.png")


def open_tall(lang, out, frames, only=None, size=(810, 990), samples=24):
    """The phone rises from the floor and turns to face the visitor."""
    start(*size, samples); dark_stage(); a, b = empty(), empty()
    phone(png("delivery", "mobile-1", lang), a); phone(png("restaurant", "mobile-1", lang), b); d = 1 if lang == "en" else -1
    for i in range(frames):
        if only is not None and i not in only: continue
        t = ease(i / (frames - 1))
        a.rotation_euler = [math.radians(x) for x in mix((18, 0, 38 * d), (86, 0, 9 * d), t)]; a.location = mix((-.1 * d, -.5, .32), (-.36 * d, -.35, .98), t)
        b.rotation_euler = [math.radians(x) for x in mix((8, 0, 62 * d), (87, 0, -13 * d), t)]; b.location = mix((.55 * d, 1.3, .1), (.5 * d, .55, 1.08), t)
        camera(mix((0, -5.2, 3.6), (0, -5.6, 1.35), t), mix((.12 * d, .1, .3), (0, 0, .98), t), mix(92, 80, t)); save(f"{out}/{i:02d}.png")


TINT = {"property": "#c9d4ea", "clinic": "#a9dcdc", "store": "#c3d8c6", "delivery": "#ffc9a8", "restaurant": "#c4342b", "learning": "#c9bffa", "finance": "#10191c", "warehouse": "#a9c0ff"}


def cover(lang, out, slug, size=(1600, 1000), samples=36):
    """One picture for each project. The arrangement changes, so the gallery does not repeat itself."""
    dark = slug == "finance"; start(*size, samples, TINT[slug], .55 if not dark else .3); d = 1 if lang == "en" else -1
    if dark:
        dark_stage(); area((-3, -4, 5), (0, 0, .5), (4, 4), 160)
    else: room(TINT[slug], .8)
    main, admin, m1, m2 = (png(slug, n, lang) for n in ("main", "admin", "mobile-1", "mobile-2")); kind = list(TINT).index(slug) % 4
    if kind == 0:
        laptop(main, empty((-.35 * d, .3, 0), (0, 0, -16 * d))); phone(m1, empty((1.62 * d, -.75, .93), (84, 0, -20 * d))); camera((0, -7.6, 2.5), (.12 * d, 0, .86), 62)
    if kind == 1:
        phone(m1, empty((-1.05 * d, 0, 1), (82, 0, 20 * d))); phone(m2, empty((.05 * d, -.55, 1), (84, 0, 4 * d))); laptop(admin, empty((1.5 * d, 1.5, 0), (0, 0, -20 * d))); camera((0, -7.6, 1.9), (.5 * d, 0, .95), 54)
    if kind == 2:
        for n, (shot, x, y, z) in enumerate(((admin, -.95, 1.0, 1.42), (main, .55, 0, 1.12))):
            r = empty((x * d, y, z), (80, 0, 14 * d)); slab(3.2, 2.02, .06, .09, mat("#1a1c20", .3, .8), parent=r, bevel=.012); face(3.12, 1.95, .06, picture(shot), (0, 0, .0615), r)
        phone(m1, empty((-1.35 * d, -.9, .95), (82, 0, 24 * d))); camera((0, -7.8, 2.1), (-.1 * d, 0, 1.08), 58)
    if kind == 3:
        r = empty((0, 0, 0), (0, 0, 0)); laptop(admin, empty((-.2 * d, .5, 0), (0, 0, 18 * d))); phone(m2, empty((-1.75 * d, -.7, .12), (12, 0, 24 * d))); phone(m1, empty((1.55 * d, -.8, .93), (84, 0, 14 * d))); camera((0, -7.4, 3.2), (-.12 * d, 0, .86), 50)
    save(f"{out}/{slug}-{lang}.png")


PRODUCT = {"beltamam": "#0f4a57", "mawaeed": "#c79a80", "adhkari": "#e5c98f"}


def product(out, slug, size=(1600, 1000), samples=36):
    """Covers of our own live products. Their screens are Arabic, so both languages share one picture."""
    start(*size, samples, PRODUCT[slug], .55); room(PRODUCT[slug], .85); shot = lambda n: f"{WORK}/{slug}/{n}.webp"
    if slug == "beltamam":
        laptop(shot("main"), empty((.45, .45, 0), (0, 0, -14))); phone(shot("mobile-2"), empty((-1.5, -.65, .93), (84, 0, 18))); phone(shot("mobile-1"), empty((1.95, -.85, .93), (84, 0, -16))); camera((0, -7.8, 2.4), (.2, 0, .9), 53)
    if slug == "mawaeed":
        laptop(shot("main"), empty((-.55, .5, 0), (0, 0, 15))); phone(shot("mobile-1"), empty((.98, -.75, .93), (84, 0, -6))); phone(shot("mobile-2"), empty((2.0, -.35, .93), (84, 0, -20))); camera((0, -7.8, 2.4), (.15, 0, .9), 53)
    if slug == "adhkari":
        for n, x, y, z, a in (("mobile-1", 0, -.5, .93, 0), ("mobile-3", -1.15, .25, .9, 18), ("mobile-2", 1.15, .25, .9, -18)): phone(shot(n), empty((x, y, z), (84, 0, a)), "#8f8a80" if n != "mobile-3" else "#26282c", 1.378)
        camera((0, -7.4, 1.7), (0, 0, .9), 66)
    save(f"{out}/{slug}.png")


def service(lang, out, name, size=(1600, 1200), samples=36):
    d = 1 if lang == "en" else -1; start(*size, samples, "#e9ebee", .6)
    if name == "web":
        room("#e4e7ec", .8); laptop(png("property", "admin", lang), empty((0, .2, 0), (0, 0, 14 * d)), body="#b9bec6")
        for shot, x, y, z, s, a in ((png("clinic", "main", lang), 1.75, -.35, 1.95, 1.5, -12), (png("store", "main", lang), -1.85, .7, 2.2, 1.35, 16)):
            r = empty((x * d, y, z), (84, 0, a * d)); slab(s + .04, s * .625 + .04, .03, .05, mat("#ffffff", .3), parent=r, bevel=.006); face(s, s * .625, .035, picture(shot), (0, 0, .031), r)
        camera((0, -7.4, 2.4), (0, 0, 1.18), 47)
    if name == "mobile":
        room("#e61e25", .85)
        for i, (slug, n) in enumerate((("learning", "mobile-1"), ("delivery", "mobile-2"), ("finance", "mobile-1"), ("restaurant", "mobile-1"))):
            phone(png(slug, n, lang), empty(((-1.72 + i * 1.12) * d, .5 - i * .28, 1.05 + (i % 2) * .3), (80, 0, (22 - i * 4) * d)))
        camera((0, -7, 1.55), (-.05 * d, 0, 1.1), 55)
    if name == "integration":
        room("#e4e7ec", .8); red, white, black = mat("#e61e25", .3, 0, .5), mat("#ffffff", .35), mat("#15171b", .3, .3); hub = (0, 0)
        slab(1.15, 1.15, .62, .2, red, (0, 0, 0), bevel=.05); slab(.5, .13, .05, .04, white, (0, 0, .61), bevel=.01); slab(.13, .5, .05, .04, white, (0, 0, .61), bevel=.01)
        for i, (x, y, s) in enumerate(((-2.2, .9, .85), (-1.8, -1.35, .7), (2.1, 1.05, .8), (2.05, -1.2, .75), (.15, 2.3, .8))):
            slab(s, s, .42, .15, black if i in (1, 2) else white, (x, y, 0), bevel=.04); tube([(x * .82, y * .82, .21), (x * .55, y * .55 + .12 * (1 if i % 2 else -1), .13), (x * .25, y * .25, .24)], .055, red)
            for k in range(3): slab(s * (.5 - .12 * k), .055, .012, .025, red if k == 0 else mat("#9aa1ab", .5), (x, y + .14 - k * .13, .42))
        camera((0, -6.6, 5.6), (0, .15, .1), 49)
    if name == "design":
        room("#e4e7ec", .8); r = empty((0, 0, 1.25), (44, 0, 32 * d)); w = png("store", "wire", lang); m = png("store", "main", lang)
        slab(3.2, 2.0, .03, .08, mat("#ffffff", .4), (0, 0, -1.15), r, .006); face(3.2, 2.0, .08, picture(w, .92), (0, 0, -1.118), r)
        for i, c in enumerate(("#1f4d3a", "#e9efe9", "#c96f4a", "#e3b657", "#4f6f8c")): slab(.5, .5, .05, .1, mat(c, .35), ((-1.3 + i * .65) * d, -.55 - (i % 2) * .18, -.1), r, .012)
        slab(3.2, 2.0, .03, .08, mat("#ffffff", .3), (0, 0, 1.05), r, .006); face(3.2, 2.0, .08, picture(m), (0, 0, 1.082), r); camera((0, -8, 2.1), (0, 0, 1.22), 54)
    save(f"{out}/{name}-{lang}.png")


def still(out, name, size=(1600, 1000), samples=36):
    """Pictures without words, shared by both languages."""
    start(*size, samples, "#e9ebee", .6); red, white, black, grey = mat("#e61e25", .3, 0, .5), mat("#ffffff", .4), mat("#15171b", .3, .3), mat("#c9ced6", .45)
    if name == "cost":
        room("#e4e7ec", .8)
        for i in range(5): slab(.92, .92, .35 + i * .42, .12, [white, grey, white, black, red][i], (-2.1 + i * 1.05, .1, 0), bevel=.035)
        ball(.3, red, (-1.05, .1, 1.07)); camera((0, -7.4, 2.9), (0, 0, .95), 49)
    if name == "choice":
        room("#e61e25", .85)
        for x in range(5):
            for y in range(4):
                if (x, y) != (3, 1): slab(.72, .72, .5, .14, white, ((x - 2) * .95, (y - 1.4) * .95, 0), bevel=.04)
        ball(.42, black, (.95, -.38, .42)); camera((1.4, -6.4, 5.2), (.1, -.1, .1), 58)
    if name == "questions":
        room("#15171b", 1.6)
        for i in range(10):
            a = math.radians(196 - i * 23); slab(.5, .16, .75 + (i % 3) * .28, .06, red if i == 6 else white, (2.1 * math.cos(a), .4 + 1.5 * math.sin(a), 0), bevel=.03, rot=(0, 0, a + math.pi / 2))
        ball(.32, red, (0, -.5, .32)); camera((0, -7, 3), (0, .2, .5), 56)
    if name == "about":
        dark_stage()
        area((-2, -4, 6), (0, 0, .5), (4, 3), 260)
        for i in range(5): slab(3.4 - i * .42, 2.3 - i * .28, .16, .2, [black, white, black, white, red][i], (0, 0, i * .42 + .05), bevel=.03, rot=(0, 0, math.radians(8 + i * 9)))
        camera((0, -8, 3.6), (0, 0, 1), 62)
    if name == "contact":
        room("#15171b", 1.5); up = math.radians(90)
        slab(2.9, 1.75, .3, .5, white, (-.55, .1, 1.35), bevel=.06, rot=(up, 0, .22)); slab(2.2, 1.35, .3, .42, red, (1.15, 1.15, 2.0), bevel=.06, rot=(up, 0, -.2))
        for i in range(3): ball(.17, red, (-1.2 + i * .62, -.36 + i * .14, 1.35))
        camera((0, -8, 2.3), (.1, .3, 1.35), 58)
    if name == "platform":
        room("#c9ced6", .85); tilt = math.radians(7)
        slab(5, 1.1, .14, .12, white, (0, 0, .92), bevel=.04, rot=(0, tilt, 0)); ball(.42, red, (0, 0, .42))
        slab(1.7, .16, 1.15, .06, black, (-1.4, 0, 1.24), bevel=.04, rot=(0, tilt, 0)); slab(.62, .16, 1.25, .06, red, (1.55, 0, .87), bevel=.04, rot=(0, tilt, 0))
        camera((0, -8.4, 2.6), (0, 0, 1), 50)
    if name == "brief":
        room("#15171b", 1.6)
        for i in range(3): slab(2.5, 3.2, .1, .16, [black, grey, white][i], (.12 * (2 - i), 0, .12 * i), bevel=.03, rot=(0, 0, math.radians(14 - i * 7)))
        for i, w in enumerate((1.1, 1.7, 1.7, 1.3)): slab(w, .16, .05, .07, red if i == 0 else grey, (-.85 + w / 2, 1.05 - i * .5, .35), bevel=.015)
        tube([(1.0, -1.5, .5), (2.3, .7, .95)], .11, red); camera((0, -6.2, 5.6), (.15, -.05, .2), 52)
    if name == "connect":
        room("#e9ebee", .85)
        for i, m in enumerate((white, black, red, white)): slab(.95, .95, .95, .2, m, (-2.4 + i * 1.6, (i % 2) * .7 - .2, 0), bevel=.06)
        tube([(-2.4 + i * 1.6, (i % 2) * .7 - .2, .48) for i in range(4)], .11, red); camera((0, -8.4, 4), (0, .2, .4), 48)
    if name == "plan":
        room("#15171b", 1.5); path = [(0, 0), (1, 0), (1, 1), (2, 1), (3, 1), (3, 2), (4, 2), (5, 2)]
        for x in range(6):
            for y in range(3): slab(.86, .86, .5 if (x, y) in path else .22, .14, red if (x, y) in path else white, ((x - 2.5) * .98, (y - 1) * .98, 0), bevel=.04)
        ball(.33, black, (2.45, .98, .83)); camera((-2.2, -7.2, 4.8), (0, 0, .2), 56)
    if name == "lost":
        room("#15171b", 1.6)
        for x in range(7):
            for y in range(4):
                if (x, y) != (4, 1): slab(.72, .72, .4, .14, white, ((x - 3) * .95, (y - 1.4) * .95, 0), bevel=.04)
        ball(.36, red, (1.3, -2.15, .36)); camera((0, -7.2, 5), (.3, -.5, 0), 54)
    save(f"{out}/{name}.png")


if __name__ == "__main__":
    what, lang, out = sys.argv[1], sys.argv[2], sys.argv[3]; os.makedirs(out, exist_ok=True); part = [int(x) for x in sys.argv[4].split("/")] if len(sys.argv) > 4 else None
    pick = lambda n: [i for i in range(n) if i % part[1] == part[0]] if part else None
    if what == "wide": open_wide(lang, out, 95, pick(95))
    elif what == "tall": open_tall(lang, out, 71, pick(71))
    elif what in TINT: cover(lang, out, what)
    elif what in PRODUCT: product(out, what)
    elif what in ("web", "mobile", "integration", "design"): service(lang, out, what)
    elif what == "test":
        for f, a in ((open_wide, {"size": (800, 450)}), (open_tall, {"size": (450, 550)})): f(lang, f"{out}/{f.__name__}", 5, [0, 2, 4], samples=16, **a)
        for s in ("clinic", "warehouse"): cover(lang, out, s, (800, 500), 24)
        for s in ("web", "integration", "design"): service(lang, out, s, (800, 600), 24)
        still(out, "cost", (800, 500), 24)
    else: still(out, what)
