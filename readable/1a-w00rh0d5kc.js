(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 45060, e => {
    "use strict";
    let r = (e = new Map, r = null, o) => ({
            nextPart: e,
            validators: r,
            classGroupId: o
        }),
        o = [],
        t = (e, r, o) => {
            if (0 == e.length - r) return o.classGroupId;
            let l = e[r],
                a = o.nextPart.get(l);
            if (a) {
                let o = t(e, r + 1, a);
                if (o) return o
            }
            let n = o.validators;
            if (null === n) return;
            let s = 0 === r ? e.join("-") : e.slice(r).join("-"),
                i = n.length;
            for (let e = 0; e < i; e++) {
                let r = n[e];
                if (r.validator(s)) return r.classGroupId
            }
        },
        l = (e, o) => {
            let t = r();
            for (let r in e) a(e[r], t, r, o);
            return t
        },
        a = (e, r, o, t) => {
            let l = e.length;
            for (let a = 0; a < l; a++) n(e[a], r, o, t)
        },
        n = (e, r, o, t) => {
            "string" == typeof e ? s(e, r, o) : "function" == typeof e ? i(e, r, o, t) : d(e, r, o, t)
        },
        s = (e, r, o) => {
            ("" === e ? r : c(r, e)).classGroupId = o
        },
        i = (e, r, o, t) => {
            m(e) ? a(e(t), r, o, t) : (null === r.validators && (r.validators = []), r.validators.push({
                classGroupId: o,
                validator: e
            }))
        },
        d = (e, r, o, t) => {
            let l = Object.entries(e),
                n = l.length;
            for (let e = 0; e < n; e++) {
                let [n, s] = l[e];
                a(s, c(r, n), o, t)
            }
        },
        c = (e, o) => {
            let t = e,
                l = o.split("-"),
                a = l.length;
            for (let e = 0; e < a; e++) {
                let o = l[e],
                    a = t.nextPart.get(o);
                a || (a = r(), t.nextPart.set(o, a)), t = a
            }
            return t
        },
        m = e => "isThemeGetter" in e && !0 === e.isThemeGetter,
        p = [],
        b = (e, r, o, t, l) => ({
            modifiers: e,
            hasImportantModifier: r,
            baseClassName: o,
            maybePostfixModifierPosition: t,
            isExternal: l
        }),
        u = /\s+/,
        f = e => {
            let r;
            if ("string" == typeof e) return e;
            let o = "";
            for (let t = 0; t < e.length; t++) e[t] && (r = f(e[t])) && (o && (o += " "), o += r);
            return o
        },
        g = [],
        h = e => {
            let r = r => r[e] || g;
            return r.isThemeGetter = !0, r
        },
        k = /^\[(?:(\w[\w-]*):)?(.+)\]$/i,
        x = /^\((?:(\w[\w-]*):)?(.+)\)$/i,
        w = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/,
        v = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,
        y = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/,
        z = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/,
        j = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,
        G = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,
        M = e => w.test(e),
        C = e => !!e && !Number.isNaN(Number(e)),
        N = e => !!e && Number.isInteger(Number(e)),
        O = e => e.endsWith("%") && C(e.slice(0, -1)),
        S = e => v.test(e),
        T = () => !0,
        W = e => y.test(e) && !z.test(e),
        $ = () => !1,
        E = e => j.test(e),
        I = e => G.test(e),
        A = e => !R(e) && !D(e),
        L = e => e.startsWith("@container") && ("/" === e[10] && void 0 !== e[11] || "s" === e[11] && void 0 !== e[16] && e.startsWith("-size/", 10) || "n" === e[11] && void 0 !== e[18] && e.startsWith("-normal/", 10)),
        P = e => er(e, ea, $),
        R = e => k.test(e),
        B = e => er(e, en, W),
        q = e => er(e, es, C),
        K = e => er(e, ed, T),
        U = e => er(e, ei, $),
        _ = e => er(e, et, $),
        X = e => er(e, el, I),
        Y = e => er(e, ec, E),
        D = e => x.test(e),
        F = e => eo(e, en),
        H = e => eo(e, ei),
        J = e => eo(e, et),
        Q = e => eo(e, ea),
        V = e => eo(e, el),
        Z = e => eo(e, ec, !0),
        ee = e => eo(e, ed, !0),
        er = (e, r, o) => {
            let t = k.exec(e);
            return !!t && (t[1] ? r(t[1]) : o(t[2]))
        },
        eo = (e, r, o = !1) => {
            let t = x.exec(e);
            return !!t && (t[1] ? r(t[1]) : o)
        },
        et = e => "position" === e || "percentage" === e,
        el = e => "image" === e || "url" === e,
        ea = e => "length" === e || "size" === e || "bg-size" === e,
        en = e => "length" === e,
        es = e => "number" === e,
        ei = e => "family-name" === e,
        ed = e => "number" === e || "weight" === e,
        ec = e => "shadow" === e,
        em = ((e, ...r) => {
            let a, n, s, i, d = e => {
                let r = n(e);
                if (r) return r;
                let o = ((e, r) => {
                    let {
                        parseClassName: o,
                        getClassGroupId: t,
                        getConflictingClassGroupIds: l,
                        sortModifiers: a,
                        postfixLookupClassGroupIds: n
                    } = r, s = [], i = e.trim().split(u), d = "";
                    for (let e = i.length - 1; e >= 0; e -= 1) {
                        let r, c = i[e],
                            {
                                isExternal: m,
                                modifiers: p,
                                hasImportantModifier: b,
                                baseClassName: u,
                                maybePostfixModifierPosition: f
                            } = o(c);
                        if (m) {
                            d = c + (d.length > 0 ? " " + d : d);
                            continue
                        }
                        let g = !!f;
                        if (g) {
                            let e = (r = t(u.substring(0, f))) && n[r] ? t(u) : void 0;
                            e && e !== r && (r = e, g = !1)
                        } else r = t(u);
                        if (!r) {
                            if (!g || !(r = t(u))) {
                                d = c + (d.length > 0 ? " " + d : d);
                                continue
                            }
                            g = !1
                        }
                        let h = 0 === p.length ? "" : 1 === p.length ? p[0] : a(p).join(":"),
                            k = b ? h + "!" : h,
                            x = k + r;
                        if (s.indexOf(x) > -1) continue;
                        s.push(x);
                        let w = l(r, g);
                        for (let e = 0; e < w.length; ++e) {
                            let r = w[e];
                            s.push(k + r)
                        }
                        d = c + (d.length > 0 ? " " + d : d)
                    }
                    return d
                })(e, a);
                return s(e, o), o
            };
            return i = c => {
                var m;
                let u;
                return n = (a = {
                    cache: (e => {
                        if (e < 1) return {
                            get: () => void 0,
                            set: () => {}
                        };
                        let r = 0,
                            o = Object.create(null),
                            t = Object.create(null),
                            l = (l, a) => {
                                o[l] = a, ++r > e && (r = 0, t = o, o = Object.create(null))
                            };
                        return {
                            get(e) {
                                let r = o[e];
                                return void 0 !== r ? r : void 0 !== (r = t[e]) ? (l(e, r), r) : void 0
                            },
                            set(e, r) {
                                e in o ? o[e] = r : l(e, r)
                            }
                        }
                    })((m = r.reduce((e, r) => r(e), e())).cacheSize),
                    parseClassName: (e => {
                        let {
                            prefix: r,
                            experimentalParseClassName: o
                        } = e, t = e => {
                            let r, o = [],
                                t = 0,
                                l = 0,
                                a = 0,
                                n = e.length;
                            for (let s = 0; s < n; s++) {
                                let n = e[s];
                                if (0 === t && 0 === l) {
                                    if (":" === n) {
                                        o.push(e.slice(a, s)), a = s + 1;
                                        continue
                                    }
                                    if ("/" === n) {
                                        r = s;
                                        continue
                                    }
                                }
                                "[" === n ? t++ : "]" === n ? t-- : "(" === n ? l++ : ")" === n && l--
                            }
                            let s = 0 === o.length ? e : e.slice(a),
                                i = s,
                                d = !1;
                            return s.endsWith("!") ? (i = s.slice(0, -1), d = !0) : s.startsWith("!") && (i = s.slice(1), d = !0), b(o, d, i, r && r > a ? r - a : void 0)
                        };
                        if (r) {
                            let e = r + ":",
                                o = t;
                            t = r => r.startsWith(e) ? o(r.slice(e.length)) : b(p, !1, r, void 0, !0)
                        }
                        if (o) {
                            let e = t;
                            t = r => o({
                                className: r,
                                parseClassName: e
                            })
                        }
                        return t
                    })(m),
                    sortModifiers: (u = new Map, m.orderSensitiveModifiers.forEach((e, r) => {
                        u.set(e, 1e6 + r)
                    }), e => {
                        let r = [],
                            o = [];
                        for (let t = 0; t < e.length; t++) {
                            let l = e[t],
                                a = "[" === l[0],
                                n = u.has(l);
                            a || n ? (o.length > 0 && (o.sort(), r.push(...o), o = []), r.push(l)) : o.push(l)
                        }
                        return o.length > 0 && (o.sort(), r.push(...o)), r
                    }),
                    postfixLookupClassGroupIds: (e => {
                        let r = Object.create(null),
                            o = e.postfixLookupClassGroups;
                        if (o)
                            for (let e = 0; e < o.length; e++) r[o[e]] = !0;
                        return r
                    })(m),
                    ...(e => {
                        let r = (e => {
                                let {
                                    theme: r,
                                    classGroups: o
                                } = e;
                                return l(o, r)
                            })(e),
                            {
                                conflictingClassGroups: a,
                                conflictingClassGroupModifiers: n
                            } = e;
                        return {
                            getClassGroupId: e => {
                                if (e.startsWith("[") && e.endsWith("]")) {
                                    var o;
                                    let r, t, l;
                                    return -1 === (o = e).slice(1, -1).indexOf(":") ? void 0 : (t = (r = o.slice(1, -1)).indexOf(":"), (l = r.slice(0, t)) ? "arbitrary.." + l : void 0)
                                }
                                let l = e.split("-"),
                                    a = +("" === l[0] && l.length > 1);
                                return t(l, a, r)
                            },
                            getConflictingClassGroupIds: (e, r) => {
                                if (r) {
                                    let r = n[e],
                                        t = a[e];
                                    if (r) {
                                        if (t) {
                                            let e = Array(t.length + r.length);
                                            for (let r = 0; r < t.length; r++) e[r] = t[r];
                                            for (let o = 0; o < r.length; o++) e[t.length + o] = r[o];
                                            return e
                                        }
                                        return r
                                    }
                                    return t || o
                                }
                                return a[e] || o
                            }
                        }
                    })(m)
                }).cache.get, s = a.cache.set, i = d, d(c)
            }, (...e) => i(((...e) => {
                let r, o, t = 0,
                    l = "";
                for (; t < e.length;)(r = e[t++]) && (o = f(r)) && (l && (l += " "), l += o);
                return l
            })(...e))
        })(() => {
            let e = h("color"),
                r = h("font"),
                o = h("text"),
                t = h("font-weight"),
                l = h("tracking"),
                a = h("leading"),
                n = h("breakpoint"),
                s = h("container"),
                i = h("spacing"),
                d = h("radius"),
                c = h("shadow"),
                m = h("inset-shadow"),
                p = h("text-shadow"),
                b = h("drop-shadow"),
                u = h("blur"),
                f = h("perspective"),
                g = h("aspect"),
                k = h("ease"),
                x = h("animate"),
                w = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"],
                v = () => ["center", "top", "bottom", "left", "right", "top-left", "left-top", "top-right", "right-top", "bottom-right", "right-bottom", "bottom-left", "left-bottom"],
                y = () => [...v(), D, R],
                z = () => ["auto", "hidden", "clip", "visible", "scroll"],
                j = () => ["auto", "contain", "none"],
                G = () => [D, R, i],
                W = () => [M, "full", "auto", ...G()],
                $ = () => [N, "none", "subgrid", D, R],
                E = () => ["auto", {
                    span: ["full", N, D, R]
                }, N, D, R],
                I = () => [N, "auto", D, R],
                er = () => ["auto", "min", "max", "fr", D, R],
                eo = () => ["start", "end", "center", "between", "around", "evenly", "stretch", "baseline", "center-safe", "end-safe"],
                et = () => ["start", "end", "center", "stretch", "center-safe", "end-safe"],
                el = () => ["auto", ...G()],
                ea = () => [M, "auto", "full", "dvw", "dvh", "lvw", "lvh", "svw", "svh", "min", "max", "fit", ...G()],
                en = () => [M, "screen", "full", "dvw", "lvw", "svw", "min", "max", "fit", ...G()],
                es = () => [M, "screen", "full", "lh", "dvh", "lvh", "svh", "min", "max", "fit", ...G()],
                ei = () => [e, D, R],
                ed = () => [...v(), J, _, {
                    position: [D, R]
                }],
                ec = () => ["no-repeat", {
                    repeat: ["", "x", "y", "space", "round"]
                }],
                em = () => ["auto", "cover", "contain", Q, P, {
                    size: [D, R]
                }],
                ep = () => [O, F, B],
                eb = () => ["", "none", "full", d, D, R],
                eu = () => ["", C, F, B],
                ef = () => ["solid", "dashed", "dotted", "double"],
                eg = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"],
                eh = () => [C, O, J, _],
                ek = () => ["", "none", u, D, R],
                ex = () => ["none", C, D, R],
                ew = () => ["none", C, D, R],
                ev = () => [C, D, R],
                ey = () => [M, "full", ...G()];
            return {
                cacheSize: 500,
                theme: {
                    animate: ["spin", "ping", "pulse", "bounce"],
                    aspect: ["video"],
                    blur: [S],
                    breakpoint: [S],
                    color: [T],
                    container: [S],
                    "drop-shadow": [S],
                    ease: ["in", "out", "in-out"],
                    font: [A],
                    "font-weight": ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black"],
                    "inset-shadow": [S],
                    leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
                    perspective: ["dramatic", "near", "normal", "midrange", "distant", "none"],
                    radius: [S],
                    shadow: [S],
                    spacing: ["px", C],
                    text: [S],
                    "text-shadow": [S],
                    tracking: ["tighter", "tight", "normal", "wide", "wider", "widest"]
                },
                classGroups: {
                    aspect: [{
                        aspect: ["auto", "square", M, R, D, g]
                    }],
                    container: ["container"],
                    "container-type": [{
                        "@container": ["", "normal", "size", D, R]
                    }],
                    "container-named": [L],
                    columns: [{
                        columns: [C, R, D, s]
                    }],
                    "break-after": [{
                        "break-after": w()
                    }],
                    "break-before": [{
                        "break-before": w()
                    }],
                    "break-inside": [{
                        "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"]
                    }],
                    "box-decoration": [{
                        "box-decoration": ["slice", "clone"]
                    }],
                    box: [{
                        box: ["border", "content"]
                    }],
                    display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"],
                    sr: ["sr-only", "not-sr-only"],
                    float: [{
                        float: ["right", "left", "none", "start", "end"]
                    }],
                    clear: [{
                        clear: ["left", "right", "both", "none", "start", "end"]
                    }],
                    isolation: ["isolate", "isolation-auto"],
                    "object-fit": [{
                        object: ["contain", "cover", "fill", "none", "scale-down"]
                    }],
                    "object-position": [{
                        object: y()
                    }],
                    overflow: [{
                        overflow: z()
                    }],
                    "overflow-x": [{
                        "overflow-x": z()
                    }],
                    "overflow-y": [{
                        "overflow-y": z()
                    }],
                    overscroll: [{
                        overscroll: j()
                    }],
                    "overscroll-x": [{
                        "overscroll-x": j()
                    }],
                    "overscroll-y": [{
                        "overscroll-y": j()
                    }],
                    position: ["static", "fixed", "absolute", "relative", "sticky"],
                    inset: [{
                        inset: W()
                    }],
                    "inset-x": [{
                        "inset-x": W()
                    }],
                    "inset-y": [{
                        "inset-y": W()
                    }],
                    start: [{
                        "inset-s": W(),
                        start: W()
                    }],
                    end: [{
                        "inset-e": W(),
                        end: W()
                    }],
                    "inset-bs": [{
                        "inset-bs": W()
                    }],
                    "inset-be": [{
                        "inset-be": W()
                    }],
                    top: [{
                        top: W()
                    }],
                    right: [{
                        right: W()
                    }],
                    bottom: [{
                        bottom: W()
                    }],
                    left: [{
                        left: W()
                    }],
                    visibility: ["visible", "invisible", "collapse"],
                    z: [{
                        z: [N, "auto", D, R]
                    }],
                    basis: [{
                        basis: [M, "full", "auto", s, ...G()]
                    }],
                    "flex-direction": [{
                        flex: ["row", "row-reverse", "col", "col-reverse"]
                    }],
                    "flex-wrap": [{
                        flex: ["nowrap", "wrap", "wrap-reverse"]
                    }],
                    flex: [{
                        flex: [C, M, "auto", "initial", "none", R]
                    }],
                    grow: [{
                        grow: ["", C, D, R]
                    }],
                    shrink: [{
                        shrink: ["", C, D, R]
                    }],
                    order: [{
                        order: [N, "first", "last", "none", D, R]
                    }],
                    "grid-cols": [{
                        "grid-cols": $()
                    }],
                    "col-start-end": [{
                        col: E()
                    }],
                    "col-start": [{
                        "col-start": I()
                    }],
                    "col-end": [{
                        "col-end": I()
                    }],
                    "grid-rows": [{
                        "grid-rows": $()
                    }],
                    "row-start-end": [{
                        row: E()
                    }],
                    "row-start": [{
                        "row-start": I()
                    }],
                    "row-end": [{
                        "row-end": I()
                    }],
                    "grid-flow": [{
                        "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"]
                    }],
                    "auto-cols": [{
                        "auto-cols": er()
                    }],
                    "auto-rows": [{
                        "auto-rows": er()
                    }],
                    gap: [{
                        gap: G()
                    }],
                    "gap-x": [{
                        "gap-x": G()
                    }],
                    "gap-y": [{
                        "gap-y": G()
                    }],
                    "justify-content": [{
                        justify: [...eo(), "normal"]
                    }],
                    "justify-items": [{
                        "justify-items": [...et(), "normal"]
                    }],
                    "justify-self": [{
                        "justify-self": ["auto", ...et()]
                    }],
                    "align-content": [{
                        content: ["normal", ...eo()]
                    }],
                    "align-items": [{
                        items: [...et(), {
                            baseline: ["", "last"]
                        }]
                    }],
                    "align-self": [{
                        self: ["auto", ...et(), {
                            baseline: ["", "last"]
                        }]
                    }],
                    "place-content": [{
                        "place-content": eo()
                    }],
                    "place-items": [{
                        "place-items": [...et(), "baseline"]
                    }],
                    "place-self": [{
                        "place-self": ["auto", ...et()]
                    }],
                    p: [{
                        p: G()
                    }],
                    px: [{
                        px: G()
                    }],
                    py: [{
                        py: G()
                    }],
                    ps: [{
                        ps: G()
                    }],
                    pe: [{
                        pe: G()
                    }],
                    pbs: [{
                        pbs: G()
                    }],
                    pbe: [{
                        pbe: G()
                    }],
                    pt: [{
                        pt: G()
                    }],
                    pr: [{
                        pr: G()
                    }],
                    pb: [{
                        pb: G()
                    }],
                    pl: [{
                        pl: G()
                    }],
                    m: [{
                        m: el()
                    }],
                    mx: [{
                        mx: el()
                    }],
                    my: [{
                        my: el()
                    }],
                    ms: [{
                        ms: el()
                    }],
                    me: [{
                        me: el()
                    }],
                    mbs: [{
                        mbs: el()
                    }],
                    mbe: [{
                        mbe: el()
                    }],
                    mt: [{
                        mt: el()
                    }],
                    mr: [{
                        mr: el()
                    }],
                    mb: [{
                        mb: el()
                    }],
                    ml: [{
                        ml: el()
                    }],
                    "space-x": [{
                        "space-x": G()
                    }],
                    "space-x-reverse": ["space-x-reverse"],
                    "space-y": [{
                        "space-y": G()
                    }],
                    "space-y-reverse": ["space-y-reverse"],
                    size: [{
                        size: ea()
                    }],
                    "inline-size": [{
                        inline: ["auto", ...en()]
                    }],
                    "min-inline-size": [{
                        "min-inline": ["auto", ...en()]
                    }],
                    "max-inline-size": [{
                        "max-inline": ["none", ...en()]
                    }],
                    "block-size": [{
                        block: ["auto", ...es()]
                    }],
                    "min-block-size": [{
                        "min-block": ["auto", ...es()]
                    }],
                    "max-block-size": [{
                        "max-block": ["none", ...es()]
                    }],
                    w: [{
                        w: [s, "screen", ...ea()]
                    }],
                    "min-w": [{
                        "min-w": [s, "screen", "none", ...ea()]
                    }],
                    "max-w": [{
                        "max-w": [s, "screen", "none", "prose", {
                            screen: [n]
                        }, ...ea()]
                    }],
                    h: [{
                        h: ["screen", "lh", ...ea()]
                    }],
                    "min-h": [{
                        "min-h": ["screen", "lh", "none", ...ea()]
                    }],
                    "max-h": [{
                        "max-h": ["screen", "lh", ...ea()]
                    }],
                    "font-size": [{
                        text: ["base", o, F, B]
                    }],
                    "font-smoothing": ["antialiased", "subpixel-antialiased"],
                    "font-style": ["italic", "not-italic"],
                    "font-weight": [{
                        font: [t, ee, K]
                    }],
                    "font-stretch": [{
                        "font-stretch": ["ultra-condensed", "extra-condensed", "condensed", "semi-condensed", "normal", "semi-expanded", "expanded", "extra-expanded", "ultra-expanded", O, R]
                    }],
                    "font-family": [{
                        font: [H, U, r]
                    }],
                    "font-features": [{
                        "font-features": [R]
                    }],
                    "fvn-normal": ["normal-nums"],
                    "fvn-ordinal": ["ordinal"],
                    "fvn-slashed-zero": ["slashed-zero"],
                    "fvn-figure": ["lining-nums", "oldstyle-nums"],
                    "fvn-spacing": ["proportional-nums", "tabular-nums"],
                    "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
                    tracking: [{
                        tracking: [l, D, R]
                    }],
                    "line-clamp": [{
                        "line-clamp": [C, "none", D, q]
                    }],
                    leading: [{
                        leading: [a, ...G()]
                    }],
                    "list-image": [{
                        "list-image": ["none", D, R]
                    }],
                    "list-style-position": [{
                        list: ["inside", "outside"]
                    }],
                    "list-style-type": [{
                        list: ["disc", "decimal", "none", D, R]
                    }],
                    "text-alignment": [{
                        text: ["left", "center", "right", "justify", "start", "end"]
                    }],
                    "placeholder-color": [{
                        placeholder: ei()
                    }],
                    "text-color": [{
                        text: ei()
                    }],
                    "text-decoration": ["underline", "overline", "line-through", "no-underline"],
                    "text-decoration-style": [{
                        decoration: [...ef(), "wavy"]
                    }],
                    "text-decoration-thickness": [{
                        decoration: [C, "from-font", "auto", D, B]
                    }],
                    "text-decoration-color": [{
                        decoration: ei()
                    }],
                    "underline-offset": [{
                        "underline-offset": [C, "auto", D, R]
                    }],
                    "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
                    "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
                    "text-wrap": [{
                        text: ["wrap", "nowrap", "balance", "pretty"]
                    }],
                    indent: [{
                        indent: G()
                    }],
                    "tab-size": [{
                        tab: [N, D, R]
                    }],
                    "vertical-align": [{
                        align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", D, R]
                    }],
                    whitespace: [{
                        whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"]
                    }],
                    break: [{
                        break: ["normal", "words", "all", "keep"]
                    }],
                    wrap: [{
                        wrap: ["break-word", "anywhere", "normal"]
                    }],
                    hyphens: [{
                        hyphens: ["none", "manual", "auto"]
                    }],
                    content: [{
                        content: ["none", D, R]
                    }],
                    "bg-attachment": [{
                        bg: ["fixed", "local", "scroll"]
                    }],
                    "bg-clip": [{
                        "bg-clip": ["border", "padding", "content", "text"]
                    }],
                    "bg-origin": [{
                        "bg-origin": ["border", "padding", "content"]
                    }],
                    "bg-position": [{
                        bg: ed()
                    }],
                    "bg-repeat": [{
                        bg: ec()
                    }],
                    "bg-size": [{
                        bg: em()
                    }],
                    "bg-image": [{
                        bg: ["none", {
                            linear: [{
                                to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
                            }, N, D, R],
                            radial: ["", D, R],
                            conic: [N, D, R]
                        }, V, X]
                    }],
                    "bg-color": [{
                        bg: ei()
                    }],
                    "gradient-from-pos": [{
                        from: ep()
                    }],
                    "gradient-via-pos": [{
                        via: ep()
                    }],
                    "gradient-to-pos": [{
                        to: ep()
                    }],
                    "gradient-from": [{
                        from: ei()
                    }],
                    "gradient-via": [{
                        via: ei()
                    }],
                    "gradient-to": [{
                        to: ei()
                    }],
                    rounded: [{
                        rounded: eb()
                    }],
                    "rounded-s": [{
                        "rounded-s": eb()
                    }],
                    "rounded-e": [{
                        "rounded-e": eb()
                    }],
                    "rounded-t": [{
                        "rounded-t": eb()
                    }],
                    "rounded-r": [{
                        "rounded-r": eb()
                    }],
                    "rounded-b": [{
                        "rounded-b": eb()
                    }],
                    "rounded-l": [{
                        "rounded-l": eb()
                    }],
                    "rounded-ss": [{
                        "rounded-ss": eb()
                    }],
                    "rounded-se": [{
                        "rounded-se": eb()
                    }],
                    "rounded-ee": [{
                        "rounded-ee": eb()
                    }],
                    "rounded-es": [{
                        "rounded-es": eb()
                    }],
                    "rounded-tl": [{
                        "rounded-tl": eb()
                    }],
                    "rounded-tr": [{
                        "rounded-tr": eb()
                    }],
                    "rounded-br": [{
                        "rounded-br": eb()
                    }],
                    "rounded-bl": [{
                        "rounded-bl": eb()
                    }],
                    "border-w": [{
                        border: eu()
                    }],
                    "border-w-x": [{
                        "border-x": eu()
                    }],
                    "border-w-y": [{
                        "border-y": eu()
                    }],
                    "border-w-s": [{
                        "border-s": eu()
                    }],
                    "border-w-e": [{
                        "border-e": eu()
                    }],
                    "border-w-bs": [{
                        "border-bs": eu()
                    }],
                    "border-w-be": [{
                        "border-be": eu()
                    }],
                    "border-w-t": [{
                        "border-t": eu()
                    }],
                    "border-w-r": [{
                        "border-r": eu()
                    }],
                    "border-w-b": [{
                        "border-b": eu()
                    }],
                    "border-w-l": [{
                        "border-l": eu()
                    }],
                    "divide-x": [{
                        "divide-x": eu()
                    }],
                    "divide-x-reverse": ["divide-x-reverse"],
                    "divide-y": [{
                        "divide-y": eu()
                    }],
                    "divide-y-reverse": ["divide-y-reverse"],
                    "border-style": [{
                        border: [...ef(), "hidden", "none"]
                    }],
                    "divide-style": [{
                        divide: [...ef(), "hidden", "none"]
                    }],
                    "border-color": [{
                        border: ei()
                    }],
                    "border-color-x": [{
                        "border-x": ei()
                    }],
                    "border-color-y": [{
                        "border-y": ei()
                    }],
                    "border-color-s": [{
                        "border-s": ei()
                    }],
                    "border-color-e": [{
                        "border-e": ei()
                    }],
                    "border-color-bs": [{
                        "border-bs": ei()
                    }],
                    "border-color-be": [{
                        "border-be": ei()
                    }],
                    "border-color-t": [{
                        "border-t": ei()
                    }],
                    "border-color-r": [{
                        "border-r": ei()
                    }],
                    "border-color-b": [{
                        "border-b": ei()
                    }],
                    "border-color-l": [{
                        "border-l": ei()
                    }],
                    "divide-color": [{
                        divide: ei()
                    }],
                    "outline-style": [{
                        outline: [...ef(), "none", "hidden"]
                    }],
                    "outline-offset": [{
                        "outline-offset": [C, D, R]
                    }],
                    "outline-w": [{
                        outline: ["", C, F, B]
                    }],
                    "outline-color": [{
                        outline: ei()
                    }],
                    shadow: [{
                        shadow: ["", "none", c, Z, Y]
                    }],
                    "shadow-color": [{
                        shadow: ei()
                    }],
                    "inset-shadow": [{
                        "inset-shadow": ["none", m, Z, Y]
                    }],
                    "inset-shadow-color": [{
                        "inset-shadow": ei()
                    }],
                    "ring-w": [{
                        ring: eu()
                    }],
                    "ring-w-inset": ["ring-inset"],
                    "ring-color": [{
                        ring: ei()
                    }],
                    "ring-offset-w": [{
                        "ring-offset": [C, B]
                    }],
                    "ring-offset-color": [{
                        "ring-offset": ei()
                    }],
                    "inset-ring-w": [{
                        "inset-ring": eu()
                    }],
                    "inset-ring-color": [{
                        "inset-ring": ei()
                    }],
                    "text-shadow": [{
                        "text-shadow": ["none", p, Z, Y]
                    }],
                    "text-shadow-color": [{
                        "text-shadow": ei()
                    }],
                    opacity: [{
                        opacity: [C, D, R]
                    }],
                    "mix-blend": [{
                        "mix-blend": [...eg(), "plus-darker", "plus-lighter"]
                    }],
                    "bg-blend": [{
                        "bg-blend": eg()
                    }],
                    "mask-clip": [{
                        "mask-clip": ["border", "padding", "content", "fill", "stroke", "view"]
                    }, "mask-no-clip"],
                    "mask-composite": [{
                        mask: ["add", "subtract", "intersect", "exclude"]
                    }],
                    "mask-image-linear-pos": [{
                        "mask-linear": [C]
                    }],
                    "mask-image-linear-from-pos": [{
                        "mask-linear-from": eh()
                    }],
                    "mask-image-linear-to-pos": [{
                        "mask-linear-to": eh()
                    }],
                    "mask-image-linear-from-color": [{
                        "mask-linear-from": ei()
                    }],
                    "mask-image-linear-to-color": [{
                        "mask-linear-to": ei()
                    }],
                    "mask-image-t-from-pos": [{
                        "mask-t-from": eh()
                    }],
                    "mask-image-t-to-pos": [{
                        "mask-t-to": eh()
                    }],
                    "mask-image-t-from-color": [{
                        "mask-t-from": ei()
                    }],
                    "mask-image-t-to-color": [{
                        "mask-t-to": ei()
                    }],
                    "mask-image-r-from-pos": [{
                        "mask-r-from": eh()
                    }],
                    "mask-image-r-to-pos": [{
                        "mask-r-to": eh()
                    }],
                    "mask-image-r-from-color": [{
                        "mask-r-from": ei()
                    }],
                    "mask-image-r-to-color": [{
                        "mask-r-to": ei()
                    }],
                    "mask-image-b-from-pos": [{
                        "mask-b-from": eh()
                    }],
                    "mask-image-b-to-pos": [{
                        "mask-b-to": eh()
                    }],
                    "mask-image-b-from-color": [{
                        "mask-b-from": ei()
                    }],
                    "mask-image-b-to-color": [{
                        "mask-b-to": ei()
                    }],
                    "mask-image-l-from-pos": [{
                        "mask-l-from": eh()
                    }],
                    "mask-image-l-to-pos": [{
                        "mask-l-to": eh()
                    }],
                    "mask-image-l-from-color": [{
                        "mask-l-from": ei()
                    }],
                    "mask-image-l-to-color": [{
                        "mask-l-to": ei()
                    }],
                    "mask-image-x-from-pos": [{
                        "mask-x-from": eh()
                    }],
                    "mask-image-x-to-pos": [{
                        "mask-x-to": eh()
                    }],
                    "mask-image-x-from-color": [{
                        "mask-x-from": ei()
                    }],
                    "mask-image-x-to-color": [{
                        "mask-x-to": ei()
                    }],
                    "mask-image-y-from-pos": [{
                        "mask-y-from": eh()
                    }],
                    "mask-image-y-to-pos": [{
                        "mask-y-to": eh()
                    }],
                    "mask-image-y-from-color": [{
                        "mask-y-from": ei()
                    }],
                    "mask-image-y-to-color": [{
                        "mask-y-to": ei()
                    }],
                    "mask-image-radial": [{
                        "mask-radial": [D, R]
                    }],
                    "mask-image-radial-from-pos": [{
                        "mask-radial-from": eh()
                    }],
                    "mask-image-radial-to-pos": [{
                        "mask-radial-to": eh()
                    }],
                    "mask-image-radial-from-color": [{
                        "mask-radial-from": ei()
                    }],
                    "mask-image-radial-to-color": [{
                        "mask-radial-to": ei()
                    }],
                    "mask-image-radial-shape": [{
                        "mask-radial": ["circle", "ellipse"]
                    }],
                    "mask-image-radial-size": [{
                        "mask-radial": [{
                            closest: ["side", "corner"],
                            farthest: ["side", "corner"]
                        }]
                    }],
                    "mask-image-radial-pos": [{
                        "mask-radial-at": v()
                    }],
                    "mask-image-conic-pos": [{
                        "mask-conic": [C]
                    }],
                    "mask-image-conic-from-pos": [{
                        "mask-conic-from": eh()
                    }],
                    "mask-image-conic-to-pos": [{
                        "mask-conic-to": eh()
                    }],
                    "mask-image-conic-from-color": [{
                        "mask-conic-from": ei()
                    }],
                    "mask-image-conic-to-color": [{
                        "mask-conic-to": ei()
                    }],
                    "mask-mode": [{
                        mask: ["alpha", "luminance", "match"]
                    }],
                    "mask-origin": [{
                        "mask-origin": ["border", "padding", "content", "fill", "stroke", "view"]
                    }],
                    "mask-position": [{
                        mask: ed()
                    }],
                    "mask-repeat": [{
                        mask: ec()
                    }],
                    "mask-size": [{
                        mask: em()
                    }],
                    "mask-type": [{
                        "mask-type": ["alpha", "luminance"]
                    }],
                    "mask-image": [{
                        mask: ["none", D, R]
                    }],
                    filter: [{
                        filter: ["", "none", D, R]
                    }],
                    blur: [{
                        blur: ek()
                    }],
                    brightness: [{
                        brightness: [C, D, R]
                    }],
                    contrast: [{
                        contrast: [C, D, R]
                    }],
                    "drop-shadow": [{
                        "drop-shadow": ["", "none", b, Z, Y]
                    }],
                    "drop-shadow-color": [{
                        "drop-shadow": ei()
                    }],
                    grayscale: [{
                        grayscale: ["", C, D, R]
                    }],
                    "hue-rotate": [{
                        "hue-rotate": [C, D, R]
                    }],
                    invert: [{
                        invert: ["", C, D, R]
                    }],
                    saturate: [{
                        saturate: [C, D, R]
                    }],
                    sepia: [{
                        sepia: ["", C, D, R]
                    }],
                    "backdrop-filter": [{
                        "backdrop-filter": ["", "none", D, R]
                    }],
                    "backdrop-blur": [{
                        "backdrop-blur": ek()
                    }],
                    "backdrop-brightness": [{
                        "backdrop-brightness": [C, D, R]
                    }],
                    "backdrop-contrast": [{
                        "backdrop-contrast": [C, D, R]
                    }],
                    "backdrop-grayscale": [{
                        "backdrop-grayscale": ["", C, D, R]
                    }],
                    "backdrop-hue-rotate": [{
                        "backdrop-hue-rotate": [C, D, R]
                    }],
                    "backdrop-invert": [{
                        "backdrop-invert": ["", C, D, R]
                    }],
                    "backdrop-opacity": [{
                        "backdrop-opacity": [C, D, R]
                    }],
                    "backdrop-saturate": [{
                        "backdrop-saturate": [C, D, R]
                    }],
                    "backdrop-sepia": [{
                        "backdrop-sepia": ["", C, D, R]
                    }],
                    "border-collapse": [{
                        border: ["collapse", "separate"]
                    }],
                    "border-spacing": [{
                        "border-spacing": G()
                    }],
                    "border-spacing-x": [{
                        "border-spacing-x": G()
                    }],
                    "border-spacing-y": [{
                        "border-spacing-y": G()
                    }],
                    "table-layout": [{
                        table: ["auto", "fixed"]
                    }],
                    caption: [{
                        caption: ["top", "bottom"]
                    }],
                    transition: [{
                        transition: ["", "all", "colors", "opacity", "shadow", "transform", "none", D, R]
                    }],
                    "transition-behavior": [{
                        transition: ["normal", "discrete"]
                    }],
                    duration: [{
                        duration: [C, "initial", D, R]
                    }],
                    ease: [{
                        ease: ["linear", "initial", k, D, R]
                    }],
                    delay: [{
                        delay: [C, D, R]
                    }],
                    animate: [{
                        animate: ["none", x, D, R]
                    }],
                    backface: [{
                        backface: ["hidden", "visible"]
                    }],
                    perspective: [{
                        perspective: [f, D, R]
                    }],
                    "perspective-origin": [{
                        "perspective-origin": y()
                    }],
                    rotate: [{
                        rotate: ex()
                    }],
                    "rotate-x": [{
                        "rotate-x": ex()
                    }],
                    "rotate-y": [{
                        "rotate-y": ex()
                    }],
                    "rotate-z": [{
                        "rotate-z": ex()
                    }],
                    scale: [{
                        scale: ew()
                    }],
                    "scale-x": [{
                        "scale-x": ew()
                    }],
                    "scale-y": [{
                        "scale-y": ew()
                    }],
                    "scale-z": [{
                        "scale-z": ew()
                    }],
                    "scale-3d": ["scale-3d"],
                    skew: [{
                        skew: ev()
                    }],
                    "skew-x": [{
                        "skew-x": ev()
                    }],
                    "skew-y": [{
                        "skew-y": ev()
                    }],
                    transform: [{
                        transform: [D, R, "", "none", "gpu", "cpu"]
                    }],
                    "transform-origin": [{
                        origin: y()
                    }],
                    "transform-style": [{
                        transform: ["3d", "flat"]
                    }],
                    translate: [{
                        translate: ey()
                    }],
                    "translate-x": [{
                        "translate-x": ey()
                    }],
                    "translate-y": [{
                        "translate-y": ey()
                    }],
                    "translate-z": [{
                        "translate-z": ey()
                    }],
                    "translate-none": ["translate-none"],
                    zoom: [{
                        zoom: [N, D, R]
                    }],
                    accent: [{
                        accent: ei()
                    }],
                    appearance: [{
                        appearance: ["none", "auto"]
                    }],
                    "caret-color": [{
                        caret: ei()
                    }],
                    "color-scheme": [{
                        scheme: ["normal", "dark", "light", "light-dark", "only-dark", "only-light"]
                    }],
                    cursor: [{
                        cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", D, R]
                    }],
                    "field-sizing": [{
                        "field-sizing": ["fixed", "content"]
                    }],
                    "pointer-events": [{
                        "pointer-events": ["auto", "none"]
                    }],
                    resize: [{
                        resize: ["none", "", "y", "x"]
                    }],
                    "scroll-behavior": [{
                        scroll: ["auto", "smooth"]
                    }],
                    "scrollbar-thumb-color": [{
                        "scrollbar-thumb": ei()
                    }],
                    "scrollbar-track-color": [{
                        "scrollbar-track": ei()
                    }],
                    "scrollbar-gutter": [{
                        "scrollbar-gutter": ["auto", "stable", "both"]
                    }],
                    "scrollbar-w": [{
                        scrollbar: ["auto", "thin", "none"]
                    }],
                    "scroll-m": [{
                        "scroll-m": G()
                    }],
                    "scroll-mx": [{
                        "scroll-mx": G()
                    }],
                    "scroll-my": [{
                        "scroll-my": G()
                    }],
                    "scroll-ms": [{
                        "scroll-ms": G()
                    }],
                    "scroll-me": [{
                        "scroll-me": G()
                    }],
                    "scroll-mbs": [{
                        "scroll-mbs": G()
                    }],
                    "scroll-mbe": [{
                        "scroll-mbe": G()
                    }],
                    "scroll-mt": [{
                        "scroll-mt": G()
                    }],
                    "scroll-mr": [{
                        "scroll-mr": G()
                    }],
                    "scroll-mb": [{
                        "scroll-mb": G()
                    }],
                    "scroll-ml": [{
                        "scroll-ml": G()
                    }],
                    "scroll-p": [{
                        "scroll-p": G()
                    }],
                    "scroll-px": [{
                        "scroll-px": G()
                    }],
                    "scroll-py": [{
                        "scroll-py": G()
                    }],
                    "scroll-ps": [{
                        "scroll-ps": G()
                    }],
                    "scroll-pe": [{
                        "scroll-pe": G()
                    }],
                    "scroll-pbs": [{
                        "scroll-pbs": G()
                    }],
                    "scroll-pbe": [{
                        "scroll-pbe": G()
                    }],
                    "scroll-pt": [{
                        "scroll-pt": G()
                    }],
                    "scroll-pr": [{
                        "scroll-pr": G()
                    }],
                    "scroll-pb": [{
                        "scroll-pb": G()
                    }],
                    "scroll-pl": [{
                        "scroll-pl": G()
                    }],
                    "snap-align": [{
                        snap: ["start", "end", "center", "align-none"]
                    }],
                    "snap-stop": [{
                        snap: ["normal", "always"]
                    }],
                    "snap-type": [{
                        snap: ["none", "x", "y", "both"]
                    }],
                    "snap-strictness": [{
                        snap: ["mandatory", "proximity"]
                    }],
                    touch: [{
                        touch: ["auto", "none", "manipulation"]
                    }],
                    "touch-x": [{
                        "touch-pan": ["x", "left", "right"]
                    }],
                    "touch-y": [{
                        "touch-pan": ["y", "up", "down"]
                    }],
                    "touch-pz": ["touch-pinch-zoom"],
                    select: [{
                        select: ["none", "text", "all", "auto"]
                    }],
                    "will-change": [{
                        "will-change": ["auto", "scroll", "contents", "transform", D, R]
                    }],
                    fill: [{
                        fill: ["none", ...ei()]
                    }],
                    "stroke-w": [{
                        stroke: [C, F, B, q]
                    }],
                    stroke: [{
                        stroke: ["none", ...ei()]
                    }],
                    "forced-color-adjust": [{
                        "forced-color-adjust": ["auto", "none"]
                    }]
                },
                conflictingClassGroups: {
                    "container-named": ["container-type"],
                    overflow: ["overflow-x", "overflow-y"],
                    overscroll: ["overscroll-x", "overscroll-y"],
                    inset: ["inset-x", "inset-y", "inset-bs", "inset-be", "start", "end", "top", "right", "bottom", "left"],
                    "inset-x": ["right", "left"],
                    "inset-y": ["top", "bottom"],
                    flex: ["basis", "grow", "shrink"],
                    gap: ["gap-x", "gap-y"],
                    p: ["px", "py", "ps", "pe", "pbs", "pbe", "pt", "pr", "pb", "pl"],
                    px: ["pr", "pl"],
                    py: ["pt", "pb"],
                    m: ["mx", "my", "ms", "me", "mbs", "mbe", "mt", "mr", "mb", "ml"],
                    mx: ["mr", "ml"],
                    my: ["mt", "mb"],
                    size: ["w", "h"],
                    "font-size": ["leading"],
                    "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"],
                    "fvn-ordinal": ["fvn-normal"],
                    "fvn-slashed-zero": ["fvn-normal"],
                    "fvn-figure": ["fvn-normal"],
                    "fvn-spacing": ["fvn-normal"],
                    "fvn-fraction": ["fvn-normal"],
                    "line-clamp": ["display", "overflow"],
                    rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"],
                    "rounded-s": ["rounded-ss", "rounded-es"],
                    "rounded-e": ["rounded-se", "rounded-ee"],
                    "rounded-t": ["rounded-tl", "rounded-tr"],
                    "rounded-r": ["rounded-tr", "rounded-br"],
                    "rounded-b": ["rounded-br", "rounded-bl"],
                    "rounded-l": ["rounded-tl", "rounded-bl"],
                    "border-spacing": ["border-spacing-x", "border-spacing-y"],
                    "border-w": ["border-w-x", "border-w-y", "border-w-s", "border-w-e", "border-w-bs", "border-w-be", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
                    "border-w-x": ["border-w-r", "border-w-l"],
                    "border-w-y": ["border-w-t", "border-w-b"],
                    "border-color": ["border-color-x", "border-color-y", "border-color-s", "border-color-e", "border-color-bs", "border-color-be", "border-color-t", "border-color-r", "border-color-b", "border-color-l"],
                    "border-color-x": ["border-color-r", "border-color-l"],
                    "border-color-y": ["border-color-t", "border-color-b"],
                    translate: ["translate-x", "translate-y", "translate-none"],
                    "translate-none": ["translate", "translate-x", "translate-y", "translate-z"],
                    "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mbs", "scroll-mbe", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"],
                    "scroll-mx": ["scroll-mr", "scroll-ml"],
                    "scroll-my": ["scroll-mt", "scroll-mb"],
                    "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pbs", "scroll-pbe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"],
                    "scroll-px": ["scroll-pr", "scroll-pl"],
                    "scroll-py": ["scroll-pt", "scroll-pb"],
                    touch: ["touch-x", "touch-y", "touch-pz"],
                    "touch-x": ["touch"],
                    "touch-y": ["touch"],
                    "touch-pz": ["touch"]
                },
                conflictingClassGroupModifiers: {
                    "font-size": ["leading"]
                },
                postfixLookupClassGroups: ["container-type"],
                orderSensitiveModifiers: ["*", "**", "after", "backdrop", "before", "details-content", "file", "first-letter", "first-line", "marker", "placeholder", "selection"]
            }
        });
    e.s(["cn", 0, (...e) => em(function() {
        for (var e, r, o = 0, t = "", l = arguments.length; o < l; o++)(e = arguments[o]) && (r = function e(r) {
            var o, t, l = "";
            if ("string" == typeof r || "number" == typeof r) l += r;
            else if ("object" == typeof r)
                if (Array.isArray(r)) {
                    var a = r.length;
                    for (o = 0; o < a; o++) r[o] && (t = e(r[o])) && (l && (l += " "), l += t)
                } else
                    for (t in r) r[t] && (l && (l += " "), l += t);
            return l
        }(e)) && (t && (t += " "), t += r);
        return t
    }(e))], 45060)
}, 3203, e => {
    "use strict";
    var r = e.i(43476),
        o = e.i(71645);
    let t = Math.round(3);
    e.s(["default", 0, () => {
        let e = (0, o.useRef)(null),
            [l, a] = (0, o.useState)([]);
        return (0, o.useEffect)(() => {
            let r = e.current,
                o = r?.parentElement;
            if (!o) return;
            let l = -1 / 0,
                n = -1 / 0,
                s = 0,
                i = new Set,
                d = new Set,
                c = (e, r) => {
                    let o = `${e}:${r}`;
                    if (d.has(o)) return;
                    d.add(o);
                    let l = s++,
                        n = {
                            id: l,
                            x: e + t,
                            y: r + t
                        };
                    a(e => {
                        let r = [...e, n];
                        return r.length > 70 ? r.slice(-70) : r
                    });
                    let c = setTimeout(() => {
                        i.delete(c), d.delete(o), a(e => e.filter(e => e.id !== l))
                    }, 240 + 420 * Math.random());
                    i.add(c)
                },
                m = e => {
                    let r = o.getBoundingClientRect(),
                        t = e.clientX - r.left,
                        a = e.clientY - r.top;
                    if (13 > Math.hypot(t - l, a - n)) return;
                    l = t, n = a;
                    let s = Array.from(o.querySelectorAll('a, button, input, select, textarea, label, summary, [role="button"], [role="link"], [tabindex]:not([tabindex="-1"]), [data-no-trail]')).map(e => e.getBoundingClientRect()),
                        i = (e, o) => {
                            let t = r.left + e + 13,
                                l = r.top + o + 13;
                            return !s.some(e => t >= e.left - 28 && t <= e.right + 28 && l >= e.top - 28 && l <= e.bottom + 28)
                        },
                        d = 26 * Math.floor(t / 26),
                        m = 26 * Math.floor(a / 26);
                    if (i(d, m) && c(d, m), .6 > Math.random()) {
                        let e, r = (e = [-26, 26])[Math.floor(Math.random() * e.length)],
                            [o, t] = .5 > Math.random() ? [d + r, m] : [d, m + r];
                        i(o, t) && c(o, t)
                    }
                },
                p = () => {
                    l = -1 / 0, n = -1 / 0
                };
            return o.addEventListener("mousemove", m), o.addEventListener("mouseleave", p), () => {
                o.removeEventListener("mousemove", m), o.removeEventListener("mouseleave", p), i.forEach(clearTimeout)
            }
        }, []), (0, r.jsx)("div", {
            ref: e,
            "aria-hidden": !0,
            className: "pointer-events-none absolute inset-0 z-20 overflow-hidden",
            children: l.map(e => (0, r.jsx)("span", {
                className: "hover-trail-box absolute bg-[#221fc3]",
                style: {
                    left: e.x,
                    top: e.y,
                    width: 20,
                    height: 20
                }
            }, e.id))
        })
    }])
}]);