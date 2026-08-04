(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 46932, 71164, 38544, 49652, 70014, t => {
    "use strict";
    let e, i, n, r = ["transformPerspective", "x", "y", "z", "translateX", "translateY", "translateZ", "scale", "scaleX", "scaleY", "rotate", "rotateX", "rotateY", "rotateZ", "skew", "skewX", "skewY"],
        s = new Set([...r, "pathRotation"]),
        o = (t, e, i) => i > e ? e : i < t ? t : i,
        a = {
            test: t => "number" == typeof t,
            parse: parseFloat,
            transform: t => t
        },
        l = {
            ...a,
            transform: t => o(0, 1, t)
        },
        u = {
            ...a,
            default: 1
        },
        h = t => Math.round(1e5 * t) / 1e5,
        c = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu,
        d = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,
        p = (t, e) => i => !!("string" == typeof i && d.test(i) && i.startsWith(t) || e && null != i && Object.prototype.hasOwnProperty.call(i, e)),
        f = (t, e, i) => n => {
            if ("string" != typeof n) return n;
            let [r, s, o, a] = n.match(c);
            return {
                [t]: parseFloat(r),
                [e]: parseFloat(s),
                [i]: parseFloat(o),
                alpha: void 0 !== a ? parseFloat(a) : 1
            }
        },
        m = {
            ...a,
            transform: t => Math.round(o(0, 255, t))
        },
        v = {
            test: p("rgb", "red"),
            parse: f("red", "green", "blue"),
            transform: ({
                red: t,
                green: e,
                blue: i,
                alpha: n = 1
            }) => "rgba(" + m.transform(t) + ", " + m.transform(e) + ", " + m.transform(i) + ", " + h(l.transform(n)) + ")"
        },
        y = {
            test: p("#"),
            parse: function(t) {
                let e = "",
                    i = "",
                    n = "",
                    r = "";
                return t.length > 5 ? (e = t.substring(1, 3), i = t.substring(3, 5), n = t.substring(5, 7), r = t.substring(7, 9)) : (e = t.substring(1, 2), i = t.substring(2, 3), n = t.substring(3, 4), r = t.substring(4, 5), e += e, i += i, n += n, r += r), {
                    red: parseInt(e, 16),
                    green: parseInt(i, 16),
                    blue: parseInt(n, 16),
                    alpha: r ? parseInt(r, 16) / 255 : 1
                }
            },
            transform: v.transform
        },
        g = t => ({
            test: e => "string" == typeof e && e.endsWith(t) && 1 === e.split(" ").length,
            parse: parseFloat,
            transform: e => `${e}${t}`
        }),
        x = g("deg"),
        b = g("%"),
        w = g("px"),
        T = g("vh"),
        S = g("vw"),
        P = {
            ...b,
            parse: t => b.parse(t) / 100,
            transform: t => b.transform(100 * t)
        },
        j = {
            test: p("hsl", "hue"),
            parse: f("hue", "saturation", "lightness"),
            transform: ({
                hue: t,
                saturation: e,
                lightness: i,
                alpha: n = 1
            }) => "hsla(" + Math.round(t) + ", " + b.transform(h(e)) + ", " + b.transform(h(i)) + ", " + h(l.transform(n)) + ")"
        },
        E = {
            test: t => v.test(t) || y.test(t) || j.test(t),
            parse: t => v.test(t) ? v.parse(t) : j.test(t) ? j.parse(t) : y.parse(t),
            transform: t => "string" == typeof t ? t : t.hasOwnProperty("red") ? v.transform(t) : j.transform(t),
            getAnimatableNone: t => {
                let e = E.parse(t);
                return e.alpha = 0, E.transform(e)
            }
        },
        A = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu,
        k = "number",
        M = "color",
        C = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;

    function V(t) {
        let e = t.toString(),
            i = [],
            n = {
                color: [],
                number: [],
                var: []
            },
            r = [],
            s = 0,
            o = e.replace(C, t => (E.test(t) ? (n.color.push(s), r.push(M), i.push(E.parse(t))) : t.startsWith("var(") ? (n.var.push(s), r.push("var"), i.push(t)) : (n.number.push(s), r.push(k), i.push(parseFloat(t))), ++s, "${}")).split("${}");
        return {
            values: i,
            split: o,
            indexes: n,
            types: r
        }
    }

    function D({
        split: t,
        types: e
    }) {
        let i = t.length;
        return n => {
            let r = "";
            for (let s = 0; s < i; s++)
                if (r += t[s], void 0 !== n[s]) {
                    let t = e[s];
                    t === k ? r += h(n[s]) : t === M ? r += E.transform(n[s]) : r += n[s]
                } return r
        }
    }
    let _ = {
            test: function(t) {
                return isNaN(t) && "string" == typeof t && (t.match(c)?.length || 0) + (t.match(A)?.length || 0) > 0
            },
            parse: function(t) {
                return V(t).values
            },
            createTransformer: function(t) {
                return D(V(t))
            },
            getAnimatableNone: function(t) {
                let e = V(t);
                return D(e)(e.values.map((t, i) => ((t, e) => "number" == typeof t ? e?.trim().endsWith("/") ? t : 0 : "number" == typeof t ? 0 : E.test(t) ? E.getAnimatableNone(t) : t)(t, e.split[i])))
            }
        },
        R = new Set(["brightness", "contrast", "saturate", "opacity"]);

    function O(t) {
        let [e, i] = t.slice(0, -1).split("(");
        if ("drop-shadow" === e) return t;
        let [n] = i.match(c) || [];
        if (!n) return t;
        let r = i.replace(n, ""),
            s = +!!R.has(e);
        return n !== i && (s *= 100), e + "(" + s + r + ")"
    }
    let L = /\b([a-z-]*)\(.*?\)/gu,
        N = {
            ..._,
            getAnimatableNone: t => {
                let e = t.match(L);
                return e ? e.map(O).join(" ") : t
            }
        },
        F = {
            ..._,
            getAnimatableNone: t => {
                let e = _.parse(t);
                return _.createTransformer(t)(e.map(t => "number" == typeof t ? 0 : "object" == typeof t ? {
                    ...t,
                    alpha: 1
                } : t))
            }
        },
        B = {
            ...a,
            transform: Math.round
        },
        I = {
            borderWidth: w,
            borderTopWidth: w,
            borderRightWidth: w,
            borderBottomWidth: w,
            borderLeftWidth: w,
            borderRadius: w,
            borderTopLeftRadius: w,
            borderTopRightRadius: w,
            borderBottomRightRadius: w,
            borderBottomLeftRadius: w,
            width: w,
            maxWidth: w,
            height: w,
            maxHeight: w,
            top: w,
            right: w,
            bottom: w,
            left: w,
            inset: w,
            insetBlock: w,
            insetBlockStart: w,
            insetBlockEnd: w,
            insetInline: w,
            insetInlineStart: w,
            insetInlineEnd: w,
            padding: w,
            paddingTop: w,
            paddingRight: w,
            paddingBottom: w,
            paddingLeft: w,
            paddingBlock: w,
            paddingBlockStart: w,
            paddingBlockEnd: w,
            paddingInline: w,
            paddingInlineStart: w,
            paddingInlineEnd: w,
            margin: w,
            marginTop: w,
            marginRight: w,
            marginBottom: w,
            marginLeft: w,
            marginBlock: w,
            marginBlockStart: w,
            marginBlockEnd: w,
            marginInline: w,
            marginInlineStart: w,
            marginInlineEnd: w,
            fontSize: w,
            backgroundPositionX: w,
            backgroundPositionY: w,
            rotate: x,
            pathRotation: x,
            rotateX: x,
            rotateY: x,
            rotateZ: x,
            scale: u,
            scaleX: u,
            scaleY: u,
            scaleZ: u,
            skew: x,
            skewX: x,
            skewY: x,
            distance: w,
            translateX: w,
            translateY: w,
            translateZ: w,
            x: w,
            y: w,
            z: w,
            perspective: w,
            transformPerspective: w,
            opacity: l,
            originX: P,
            originY: P,
            originZ: w,
            zIndex: B,
            fillOpacity: l,
            strokeOpacity: l,
            numOctaves: B
        },
        U = {
            ...I,
            color: E,
            backgroundColor: E,
            outlineColor: E,
            fill: E,
            stroke: E,
            borderColor: E,
            borderTopColor: E,
            borderRightColor: E,
            borderBottomColor: E,
            borderLeftColor: E,
            filter: N,
            WebkitFilter: N,
            mask: F,
            WebkitMask: F
        },
        W = t => U[t],
        z = () => ({
            translate: 0,
            scale: 1,
            origin: 0,
            originPoint: 0
        }),
        $ = () => ({
            x: z(),
            y: z()
        }),
        H = () => ({
            min: 0,
            max: 0
        }),
        Y = () => ({
            x: H(),
            y: H()
        }),
        X = t => !!(t && t.getVelocity),
        G = new Set(["width", "height", "top", "left", "right", "bottom", ...r]),
        q = t => e => e.test(t),
        K = [a, w, b, x, S, T, {
            test: t => "auto" === t,
            parse: t => t
        }],
        Z = t => K.find(q(t));
    var Q, J = t.i(47167);
    let tt = () => {},
        te = () => {};
    J.default;
    let ti = t => e => "string" == typeof e && e.startsWith(t),
        tn = ti("--"),
        tr = ti("var(--"),
        ts = t => !!tr(t) && to.test(t.split("/*")[0].trim()),
        to = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;

    function ta(t) {
        return "string" == typeof t && t.split("/*")[0].includes("var(--")
    }
    let tl = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u,
        tu = t => 180 * t / Math.PI,
        th = t => td(tu(Math.atan2(t[1], t[0]))),
        tc = {
            x: 4,
            y: 5,
            translateX: 4,
            translateY: 5,
            scaleX: 0,
            scaleY: 3,
            scale: t => (Math.abs(t[0]) + Math.abs(t[3])) / 2,
            rotate: th,
            rotateZ: th,
            skewX: t => tu(Math.atan(t[1])),
            skewY: t => tu(Math.atan(t[2])),
            skew: t => (Math.abs(t[1]) + Math.abs(t[2])) / 2
        },
        td = t => ((t %= 360) < 0 && (t += 360), t),
        tp = t => Math.sqrt(t[0] * t[0] + t[1] * t[1]),
        tf = t => Math.sqrt(t[4] * t[4] + t[5] * t[5]),
        tm = {
            x: 12,
            y: 13,
            z: 14,
            translateX: 12,
            translateY: 13,
            translateZ: 14,
            scaleX: tp,
            scaleY: tf,
            scale: t => (tp(t) + tf(t)) / 2,
            rotateX: t => td(tu(Math.atan2(t[6], t[5]))),
            rotateY: t => td(tu(Math.atan2(-t[2], t[0]))),
            rotateZ: th,
            rotate: th,
            skewX: t => tu(Math.atan(t[4])),
            skewY: t => tu(Math.atan(t[1])),
            skew: t => (Math.abs(t[1]) + Math.abs(t[4])) / 2
        };

    function tv(t) {
        return +!!t.includes("scale")
    }

    function ty(t, e) {
        let i, n;
        if (!t || "none" === t) return tv(e);
        let r = t.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
        if (r) i = tm, n = r;
        else {
            let e = t.match(/^matrix\(([-\d.e\s,]+)\)$/u);
            i = tc, n = e
        }
        if (!n) return tv(e);
        let s = i[e],
            o = n[1].split(",").map(tg);
        return "function" == typeof s ? s(o) : o[s]
    }

    function tg(t) {
        return parseFloat(t.trim())
    }
    let tx = t => t === a || t === w,
        tb = new Set(["x", "y", "z"]),
        tw = r.filter(t => !tb.has(t)),
        tT = {
            width: ({
                x: t
            }, {
                paddingLeft: e = "0",
                paddingRight: i = "0",
                boxSizing: n
            }) => {
                let r = t.max - t.min;
                return "border-box" === n ? r : r - parseFloat(e) - parseFloat(i)
            },
            height: ({
                y: t
            }, {
                paddingTop: e = "0",
                paddingBottom: i = "0",
                boxSizing: n
            }) => {
                let r = t.max - t.min;
                return "border-box" === n ? r : r - parseFloat(e) - parseFloat(i)
            },
            top: (t, {
                top: e
            }) => parseFloat(e),
            left: (t, {
                left: e
            }) => parseFloat(e),
            bottom: ({
                y: t
            }, {
                top: e
            }) => parseFloat(e) + (t.max - t.min),
            right: ({
                x: t
            }, {
                left: e
            }) => parseFloat(e) + (t.max - t.min),
            x: (t, {
                transform: e
            }) => ty(e, "x"),
            y: (t, {
                transform: e
            }) => ty(e, "y")
        };
    tT.translateX = tT.x, tT.translateY = tT.y;
    let tS = t => t,
        tP = {},
        tj = ["setup", "read", "resolveKeyframes", "preUpdate", "update", "preRender", "render", "postRender"];

    function tE(t, e) {
        let i = !1,
            n = !0,
            r = {
                delta: 0,
                timestamp: 0,
                isProcessing: !1
            },
            s = () => i = !0,
            o = tj.reduce((t, i) => (t[i] = function(t, e) {
                let i = new Set,
                    n = new Set,
                    r = !1,
                    s = !1,
                    o = new WeakSet,
                    a = {
                        delta: 0,
                        timestamp: 0,
                        isProcessing: !1
                    },
                    l = 0;

                function u(e) {
                    o.has(e) && (h.schedule(e), t()), l++, e(a)
                }
                let h = {
                    schedule: (t, e = !1, s = !1) => {
                        let a = s && r ? i : n;
                        return e && o.add(t), a.add(t), t
                    },
                    cancel: t => {
                        n.delete(t), o.delete(t)
                    },
                    process: t => {
                        if (a = t, r) {
                            s = !0;
                            return
                        }
                        r = !0;
                        let o = i;
                        i = n, n = o, i.forEach(u), e, l = 0, i.clear(), r = !1, s && (s = !1, h.process(t))
                    }
                };
                return h
            }(s, e ? i : void 0), t), {}),
            {
                setup: a,
                read: l,
                resolveKeyframes: u,
                preUpdate: h,
                update: c,
                preRender: d,
                render: p,
                postRender: f
            } = o,
            m = () => {
                let s = tP.useManualTiming,
                    o = s ? r.timestamp : performance.now();
                i = !1, s || (r.delta = n ? 1e3 / 60 : Math.max(Math.min(o - r.timestamp, 40), 1)), r.timestamp = o, r.isProcessing = !0, a.process(r), l.process(r), u.process(r), h.process(r), c.process(r), d.process(r), p.process(r), f.process(r), r.isProcessing = !1, i && e && (n = !1, t(m))
            };
        return {
            schedule: tj.reduce((e, s) => {
                let a = o[s];
                return e[s] = (e, s = !1, o = !1) => (!i && (i = !0, n = !0, r.isProcessing || t(m)), a.schedule(e, s, o)), e
            }, {}),
            cancel: t => {
                for (let e = 0; e < tj.length; e++) o[tj[e]].cancel(t)
            },
            state: r,
            steps: o
        }
    }
    let {
        schedule: tA,
        cancel: tk,
        state: tM,
        steps: tC
    } = tE("u" > typeof requestAnimationFrame ? requestAnimationFrame : tS, !0), tV = new Set, tD = !1, t_ = !1, tR = !1;

    function tO() {
        if (t_) {
            let t = Array.from(tV).filter(t => t.needsMeasurement),
                e = new Set(t.map(t => t.element)),
                i = new Map;
            e.forEach(t => {
                let e, n = (e = [], tw.forEach(i => {
                    let n = t.getValue(i);
                    void 0 !== n && (e.push([i, n.get()]), n.set(+!!i.startsWith("scale")))
                }), e);
                n.length && (i.set(t, n), t.render())
            }), t.forEach(t => t.measureInitialState()), e.forEach(t => {
                t.render();
                let e = i.get(t);
                e && e.forEach(([e, i]) => {
                    t.getValue(e)?.set(i)
                })
            }), t.forEach(t => t.measureEndState()), t.forEach(t => {
                void 0 !== t.suspendedScrollY && window.scrollTo(0, t.suspendedScrollY)
            })
        }
        t_ = !1, tD = !1, tV.forEach(t => t.complete(tR)), tV.clear()
    }

    function tL() {
        tV.forEach(t => {
            t.readKeyframes(), t.needsMeasurement && (t_ = !0)
        })
    }
    class tN {
        constructor(t, e, i, n, r, s = !1) {
            this.state = "pending", this.isAsync = !1, this.needsMeasurement = !1, this.unresolvedKeyframes = [...t], this.onComplete = e, this.name = i, this.motionValue = n, this.element = r, this.isAsync = s
        }
        scheduleResolve() {
            this.state = "scheduled", this.isAsync ? (tV.add(this), tD || (tD = !0, tA.read(tL), tA.resolveKeyframes(tO))) : (this.readKeyframes(), this.complete())
        }
        readKeyframes() {
            let {
                unresolvedKeyframes: t,
                name: e,
                element: i,
                motionValue: n
            } = this;
            if (null === t[0]) {
                let r = n?.get(),
                    s = t[t.length - 1];
                if (void 0 !== r) t[0] = r;
                else if (i && e) {
                    let n = i.readValue(e, s);
                    null != n && (t[0] = n)
                }
                void 0 === t[0] && (t[0] = s), n && void 0 === r && n.set(t[0])
            }
            for (let e = 1; e < t.length; e++) t[e] ?? (t[e] = t[e - 1])
        }
        setFinalKeyframe() {}
        measureInitialState() {}
        renderEndStyles() {}
        measureEndState() {}
        complete(t = !1) {
            this.state = "complete", this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, t), tV.delete(this)
        }
        cancel() {
            "scheduled" === this.state && (tV.delete(this), this.state = "pending")
        }
        resume() {
            "pending" === this.state && this.scheduleResolve()
        }
    }
    let tF = new Set([N, F]);

    function tB(t, e) {
        let i = W(t);
        return tF.has(i) || (i = _), i.getAnimatableNone ? i.getAnimatableNone(e) : void 0
    }
    let tI = new Set(["auto", "none", "0"]);
    class tU extends tN {
        constructor(t, e, i, n, r) {
            super(t, e, i, n, r, !0)
        }
        readKeyframes() {
            let {
                unresolvedKeyframes: t,
                element: e,
                name: i
            } = this;
            if (!e || !e.current) return;
            super.readKeyframes();
            for (let i = 0; i < t.length; i++) {
                let n = t[i];
                if ("string" == typeof n && ts(n = n.trim())) {
                    let r = function t(e, i, n = 1) {
                        te(n <= 4, `Max CSS variable fallback depth detected in property "${e}". This may indicate a circular fallback dependency.`, "max-css-var-depth");
                        let [r, s] = function(t) {
                            let e = tl.exec(t);
                            if (!e) return [, ];
                            let [, i, n, r] = e;
                            return [`--${i??n}`, r]
                        }(e);
                        if (!r) return;
                        let o = window.getComputedStyle(i).getPropertyValue(r);
                        if (o) {
                            let t = o.trim();
                            return /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(t) ? parseFloat(t) : t
                        }
                        return ts(s) ? t(s, i, n + 1) : s
                    }(n, e.current);
                    void 0 !== r && (t[i] = r), i === t.length - 1 && (this.finalKeyframe = n)
                }
            }
            if (this.resolveNoneKeyframes(), !G.has(i) || 2 !== t.length) return;
            let [n, r] = t, s = Z(n), o = Z(r);
            if (ta(n) !== ta(r) && tT[i]) {
                this.needsMeasurement = !0;
                return
            }
            if (s !== o)
                if (tx(s) && tx(o))
                    for (let e = 0; e < t.length; e++) {
                        let i = t[e];
                        "string" == typeof i && (t[e] = parseFloat(i))
                    } else tT[i] && (this.needsMeasurement = !0)
        }
        resolveNoneKeyframes() {
            let {
                unresolvedKeyframes: t,
                name: e
            } = this, i = [];
            for (let e = 0; e < t.length; e++)(null === t[e] || function(t) {
                if ("number" == typeof t) return 0 === t;
                if (null === t) return !0;
                return "none" === t || "0" === t || /^0[^.\s]+$/u.test(t)
            }(t[e])) && i.push(e);
            i.length && function(t, e, i) {
                let n, r = 0;
                for (; r < t.length && !n;) {
                    let e = t[r];
                    "string" == typeof e && !tI.has(e) && V(e).values.length && (n = t[r]), r++
                }
                if (n && i)
                    for (let r of e) t[r] = tB(i, n)
            }(t, i, e)
        }
        measureInitialState() {
            let {
                element: t,
                unresolvedKeyframes: e,
                name: i
            } = this;
            if (!t || !t.current) return;
            "height" === i && (this.suspendedScrollY = window.pageYOffset), this.measuredOrigin = tT[i](t.measureViewportBox(), window.getComputedStyle(t.current)), e[0] = this.measuredOrigin;
            let n = e[e.length - 1];
            void 0 !== n && t.getValue(i, n).jump(n, !1)
        }
        measureEndState() {
            let {
                element: t,
                name: e,
                unresolvedKeyframes: i
            } = this;
            if (!t || !t.current) return;
            let n = t.getValue(e);
            n && n.jump(this.measuredOrigin, !1);
            let r = i.length - 1,
                s = i[r];
            i[r] = tT[e](t.measureViewportBox(), window.getComputedStyle(t.current)), null !== s && void 0 === this.finalKeyframe && (this.finalKeyframe = s), this.removedTransforms?.length && this.removedTransforms.forEach(([e, i]) => {
                t.getValue(e).set(i)
            }), this.resolveNoneKeyframes()
        }
    }
    let tW = t => 1e3 * t;

    function tz(t, e) {
        -1 === t.indexOf(e) && t.push(e)
    }

    function t$(t, e) {
        let i = t.indexOf(e);
        i > -1 && t.splice(i, 1)
    }
    class tH {
        constructor() {
            this.subscriptions = []
        }
        add(t) {
            return tz(this.subscriptions, t), () => t$(this.subscriptions, t)
        }
        notify(t, e, i) {
            let n = this.subscriptions.length;
            if (n)
                if (1 === n) this.subscriptions[0](t, e, i);
                else
                    for (let r = 0; r < n; r++) {
                        let n = this.subscriptions[r];
                        n && n(t, e, i)
                    }
        }
        getSize() {
            return this.subscriptions.length
        }
        clear() {
            this.subscriptions.length = 0
        }
    }

    function tY(t, e, i) {
        e.startsWith("--") ? t.style.setProperty(e, i) : t.style[e] = i
    }

    function tX(t) {
        let e;
        return () => (void 0 === e && (e = t()), e)
    }
    let tG = {};

    function tq(t, e) {
        let i = tX(t);
        return () => tG[e] ?? i()
    }
    let tK = tq(() => void 0 !== window.ScrollTimeline, "scrollTimeline"),
        tZ = t => null !== t;

    function tQ(t, {
        repeat: e,
        repeatType: i = "loop"
    }, n, r = 1) {
        let s = t.filter(tZ),
            o = r < 0 || e && "loop" !== i && e % 2 == 1 ? 0 : s.length - 1;
        return o && void 0 !== n ? n : s[o]
    }
    class tJ {
        constructor() {
            this.updateFinished()
        }
        get finished() {
            return this._finished
        }
        updateFinished() {
            this._finished = new Promise(t => {
                this.resolve = t
            })
        }
        notifyFinished() {
            this.resolve()
        }
        then(t, e) {
            return this.finished.then(t, e)
        }
    }
    let t0 = {
            layout: 0,
            mainThread: 0,
            waapi: 0
        },
        t1 = t => Array.isArray(t) && "number" == typeof t[0],
        t5 = tq(() => {
            try {
                document.createElement("div").animate({
                    opacity: 0
                }, {
                    easing: "linear(0, 1)"
                })
            } catch (t) {
                return !1
            }
            return !0
        }, "linearEasing"),
        t2 = (t, e, i = 10) => {
            let n = "",
                r = Math.max(Math.round(e / i), 2);
            for (let e = 0; e < r; e++) n += Math.round(1e4 * t(e / (r - 1))) / 1e4 + ", ";
            return `linear(${n.substring(0,n.length-2)})`
        },
        t3 = ([t, e, i, n]) => `cubic-bezier(${t}, ${e}, ${i}, ${n})`,
        t4 = {
            linear: "linear",
            ease: "ease",
            easeIn: "ease-in",
            easeOut: "ease-out",
            easeInOut: "ease-in-out",
            circIn: t3([0, .65, .55, 1]),
            circOut: t3([.55, 0, 1, .45]),
            backIn: t3([.31, .01, .66, -.59]),
            backOut: t3([.33, 1.53, .69, .99])
        };

    function t6(t) {
        return "function" == typeof t && "applyToOptions" in t
    }
    class t9 extends tJ {
        constructor(t) {
            if (super(), this.finishedTime = null, this.isStopped = !1, this.manualStartTime = null, !t) return;
            const {
                element: e,
                name: i,
                keyframes: n,
                pseudoElement: r,
                allowFlatten: s = !1,
                finalKeyframe: o,
                onComplete: a
            } = t;
            this.isPseudoElement = !!r, this.allowFlatten = s, this.options = t, te("string" != typeof t.type, 'Mini animate() doesn\'t support "type" as a string.', "mini-spring");
            const l = function({
                type: t,
                ...e
            }) {
                return t6(t) && t5() ? t.applyToOptions(e) : (e.duration ?? (e.duration = 300), e.ease ?? (e.ease = "easeOut"), e)
            }(t);
            this.animation = function(t, e, i, {
                delay: n = 0,
                duration: r = 300,
                repeat: s = 0,
                repeatType: o = "loop",
                ease: a = "easeOut",
                times: l
            } = {}, u) {
                let h = {
                    [e]: i
                };
                l && (h.offset = l);
                let c = function t(e, i) {
                    if (e) return "function" == typeof e ? t5() ? t2(e, i) : "ease-out" : t1(e) ? t3(e) : Array.isArray(e) ? e.map(e => t(e, i) || t4.easeOut) : t4[e]
                }(a, r);
                Array.isArray(c) && (h.easing = c);
                let d = {
                    delay: n,
                    duration: r,
                    easing: Array.isArray(c) ? "linear" : c,
                    fill: "both",
                    iterations: s + 1,
                    direction: "reverse" === o ? "alternate" : "normal"
                };
                u && (d.pseudoElement = u);
                let p = t.animate(h, d);
                return p
            }(e, i, n, l, r), !1 === l.autoplay && this.animation.pause(), this.animation.onfinish = () => {
                if (this.finishedTime = this.time, !r) {
                    let t = tQ(n, this.options, o, this.speed);
                    this.updateMotionValue && this.updateMotionValue(t), tY(e, i, t), this.animation.cancel()
                }
                a?.(), this.notifyFinished()
            }
        }
        play() {
            this.isStopped || (this.manualStartTime = null, this.animation.play(), "finished" === this.state && this.updateFinished())
        }
        pause() {
            this.animation.pause()
        }
        complete() {
            this.animation.finish?.()
        }
        cancel() {
            try {
                this.animation.cancel()
            } catch (t) {}
        }
        stop() {
            if (this.isStopped) return;
            this.isStopped = !0;
            let {
                state: t
            } = this;
            "idle" !== t && "finished" !== t && (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(), this.isPseudoElement || this.cancel())
        }
        commitStyles() {
            let t = this.options?.element;
            !this.isPseudoElement && t?.isConnected && this.animation.commitStyles?.()
        }
        get duration() {
            return Number(this.animation.effect?.getComputedTiming?.().duration || 0) / 1e3
        }
        get iterationDuration() {
            let {
                delay: t = 0
            } = this.options || {};
            return this.duration + t / 1e3
        }
        get time() {
            return (Number(this.animation.currentTime) || 0) / 1e3
        }
        set time(t) {
            let e = null !== this.finishedTime;
            this.manualStartTime = null, this.finishedTime = null, this.animation.currentTime = tW(t), e && this.animation.pause()
        }
        get speed() {
            return this.animation.playbackRate
        }
        set speed(t) {
            t < 0 && (this.finishedTime = null), this.animation.playbackRate = t
        }
        get state() {
            return null !== this.finishedTime ? "finished" : this.animation.playState
        }
        get startTime() {
            return this.manualStartTime ?? Number(this.animation.startTime)
        }
        set startTime(t) {
            this.manualStartTime = this.animation.startTime = t
        }
        attachTimeline({
            timeline: t,
            rangeStart: e,
            rangeEnd: i,
            observe: n
        }) {
            return (this.allowFlatten && this.animation.effect?.updateTiming({
                easing: "linear"
            }), this.animation.onfinish = null, t && tK()) ? (this.animation.timeline = t, e && (this.animation.rangeStart = e), i && (this.animation.rangeEnd = i), tS) : n(this)
        }
    }
    let t8 = new Set(["opacity", "clipPath", "filter", "transform"]),
        {
            schedule: t7
        } = tE(queueMicrotask, !1);

    function et() {
        e = void 0
    }
    let ee = {
            now: () => (void 0 === e && ee.set(tM.isProcessing || tP.useManualTiming ? tM.timestamp : performance.now()), e),
            set: t => {
                e = t, queueMicrotask(et)
            }
        },
        ei = (t, e) => e ? 1e3 / e * t : 0,
        en;
    class er {
        constructor(t, e = {}) {
            this.canTrackVelocity = null, this.events = {}, this.updateAndNotify = t => {
                let e = ee.now();
                if (this.updatedAt !== e && this.setPrevFrameValue(), this.prev = this.current, this.setCurrent(t), this.current !== this.prev && (this.events.change?.notify(this.current), this.dependents))
                    for (let t of this.dependents) t.dirty()
            }, this.hasAnimated = !1, this.setCurrent(t), this.owner = e.owner
        }
        setCurrent(t) {
            this.current = t, this.updatedAt = ee.now(), null === this.canTrackVelocity && void 0 !== t && (this.canTrackVelocity = !isNaN(parseFloat(this.current)))
        }
        setPrevFrameValue(t = this.current) {
            this.prevFrameValue = t, this.prevUpdatedAt = this.updatedAt
        }
        onChange(t) {
            return this.on("change", t)
        }
        on(t, e) {
            this.events[t] || (this.events[t] = new tH);
            let i = this.events[t].add(e);
            return "change" === t ? () => {
                i(), tA.read(() => {
                    this.events.change.getSize() || this.stop()
                })
            } : i
        }
        clearListeners() {
            for (let t in this.events) this.events[t].clear()
        }
        attach(t, e) {
            this.passiveEffect = t, this.stopPassiveEffect = e
        }
        set(t) {
            this.passiveEffect ? this.passiveEffect(t, this.updateAndNotify) : this.updateAndNotify(t)
        }
        setWithVelocity(t, e, i) {
            this.set(e), this.prev = void 0, this.prevFrameValue = t, this.prevUpdatedAt = this.updatedAt - i
        }
        jump(t, e = !0) {
            this.updateAndNotify(t), this.prev = t, this.prevUpdatedAt = this.prevFrameValue = void 0, e && this.stop(), this.stopPassiveEffect && this.stopPassiveEffect()
        }
        dirty() {
            this.events.change?.notify(this.current)
        }
        addDependent(t) {
            this.dependents || (this.dependents = new Set), this.dependents.add(t)
        }
        removeDependent(t) {
            this.dependents && this.dependents.delete(t)
        }
        get() {
            return en && en.push(this), this.current
        }
        getPrevious() {
            return this.prev
        }
        getVelocity() {
            let t = ee.now();
            if (!this.canTrackVelocity || void 0 === this.prevFrameValue || t - this.updatedAt > 30) return 0;
            let e = Math.min(this.updatedAt - this.prevUpdatedAt, 30);
            return ei(parseFloat(this.current) - parseFloat(this.prevFrameValue), e)
        }
        start(t) {
            return this.stop(), new Promise(e => {
                this.hasAnimated = !0, this.animation = t(e), this.events.animationStart && this.events.animationStart.notify()
            }).then(() => {
                this.events.animationComplete && this.events.animationComplete.notify(), this.clearAnimation()
            })
        }
        stop() {
            this.animation && (this.animation.stop(), this.events.animationCancel && this.events.animationCancel.notify()), this.clearAnimation()
        }
        isAnimating() {
            return !!this.animation
        }
        clearAnimation() {
            delete this.animation
        }
        destroy() {
            this.dependents?.clear(), this.events.destroy?.notify(), this.clearListeners(), this.stop(), this.stopPassiveEffect && this.stopPassiveEffect()
        }
    }

    function es(t, e) {
        return new er(t, e)
    }
    let eo = [...K, E, _],
        ea = new WeakMap;

    function el(t) {
        return null !== t && "object" == typeof t && "function" == typeof t.start
    }

    function eu(t) {
        return "string" == typeof t || Array.isArray(t)
    }
    let eh = ["animate", "whileInView", "whileFocus", "whileHover", "whileTap", "whileDrag", "exit"],
        ec = ["initial", ...eh];

    function ed(t) {
        return el(t.animate) || ec.some(e => eu(t[e]))
    }

    function ep(t) {
        return !!(ed(t) || t.variants)
    }
    let ef = {
            current: null
        },
        em = {
            current: !1
        };
    t.s(["hasReducedMotionListener", 0, em, "prefersReducedMotion", 0, ef], 71164);
    let ev = "u" > typeof window;

    function ey() {
        if (em.current = !0, ev)
            if (window.matchMedia) {
                let t = window.matchMedia("(prefers-reduced-motion)"),
                    e = () => ef.current = t.matches;
                t.addEventListener("change", e), e()
            } else ef.current = !1
    }

    function eg(t) {
        let e = [{}, {}];
        return t?.values.forEach((t, i) => {
            e[0][i] = t.get(), e[1][i] = t.getVelocity()
        }), e
    }

    function ex(t, e, i, n) {
        if ("function" == typeof e) {
            let [r, s] = eg(n);
            e = e(void 0 !== i ? i : t.custom, r, s)
        }
        if ("string" == typeof e && (e = t.variants && t.variants[e]), "function" == typeof e) {
            let [r, s] = eg(n);
            e = e(void 0 !== i ? i : t.custom, r, s)
        }
        return e
    }
    t.s(["initPrefersReducedMotion", 0, ey], 38544);
    let eb = ["AnimationStart", "AnimationComplete", "Update", "BeforeLayoutMeasure", "LayoutMeasure", "LayoutAnimationStart", "LayoutAnimationComplete"],
        ew = {};
    class eT {
        scrapeMotionValuesFromProps(t, e, i) {
            return {}
        }
        constructor({
            parent: t,
            props: e,
            presenceContext: i,
            reducedMotionConfig: n,
            skipAnimations: r,
            blockInitialAnimation: s,
            visualState: o
        }, a = {}) {
            this.current = null, this.children = new Set, this.isVariantNode = !1, this.isControllingVariants = !1, this.shouldReduceMotion = null, this.shouldSkipAnimations = !1, this.values = new Map, this.KeyframeResolver = tN, this.features = {}, this.valueSubscriptions = new Map, this.prevMotionValues = {}, this.hasBeenMounted = !1, this.events = {}, this.propEventSubscriptions = {}, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.render = () => {
                this.current && (this.triggerBuild(), this.renderInstance(this.current, this.renderState, this.props.style, this.projection))
            }, this.renderScheduledAt = 0, this.scheduleRender = () => {
                let t = ee.now();
                this.renderScheduledAt < t && (this.renderScheduledAt = t, tA.render(this.render, !1, !0))
            };
            const {
                latestValues: l,
                renderState: u
            } = o;
            this.latestValues = l, this.baseTarget = {
                ...l
            }, this.initialValues = e.initial ? {
                ...l
            } : {}, this.renderState = u, this.parent = t, this.props = e, this.presenceContext = i, this.depth = t ? t.depth + 1 : 0, this.reducedMotionConfig = n, this.skipAnimationsConfig = r, this.options = a, this.blockInitialAnimation = !!s, this.isControllingVariants = ed(e), this.isVariantNode = ep(e), this.isVariantNode && (this.variantChildren = new Set), this.manuallyAnimateOnMount = !!(t && t.current);
            const {
                willChange: h,
                ...c
            } = this.scrapeMotionValuesFromProps(e, {}, this);
            for (const t in c) {
                const e = c[t];
                void 0 !== l[t] && X(e) && e.set(l[t])
            }
        }
        mount(t) {
            if (this.hasBeenMounted)
                for (let t in this.initialValues) this.values.get(t)?.jump(this.initialValues[t]), this.latestValues[t] = this.initialValues[t];
            this.current = t, ea.set(t, this), this.projection && !this.projection.instance && this.projection.mount(t), this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)), this.values.forEach((t, e) => this.bindToMotionValue(e, t)), "never" === this.reducedMotionConfig ? this.shouldReduceMotion = !1 : "always" === this.reducedMotionConfig ? this.shouldReduceMotion = !0 : (em.current || ey(), this.shouldReduceMotion = ef.current), this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1, this.parent?.addChild(this), this.update(this.props, this.presenceContext), this.hasBeenMounted = !0
        }
        unmount() {
            for (let t in this.projection && this.projection.unmount(), tk(this.notifyUpdate), tk(this.render), this.valueSubscriptions.forEach(t => t()), this.valueSubscriptions.clear(), this.removeFromVariantTree && this.removeFromVariantTree(), this.parent?.removeChild(this), this.events) this.events[t].clear();
            for (let t in this.features) {
                let e = this.features[t];
                e && (e.unmount(), e.isMounted = !1)
            }
            this.current = null
        }
        addChild(t) {
            this.children.add(t), this.enteringChildren ?? (this.enteringChildren = new Set), this.enteringChildren.add(t)
        }
        removeChild(t) {
            this.children.delete(t), this.enteringChildren && this.enteringChildren.delete(t)
        }
        bindToMotionValue(t, e) {
            let i;
            if (this.valueSubscriptions.has(t) && this.valueSubscriptions.get(t)(), e.accelerate && t8.has(t) && this.current instanceof HTMLElement) {
                let {
                    factory: i,
                    keyframes: n,
                    times: r,
                    ease: s,
                    duration: o
                } = e.accelerate, a = new t9({
                    element: this.current,
                    name: t,
                    keyframes: n,
                    times: r,
                    ease: s,
                    duration: tW(o)
                }), l = i(a);
                this.valueSubscriptions.set(t, () => {
                    l(), a.cancel()
                });
                return
            }
            let n = s.has(t);
            n && this.onBindTransform && this.onBindTransform();
            let r = e.on("change", e => {
                this.latestValues[t] = e, this.props.onUpdate && tA.preRender(this.notifyUpdate), n && this.projection && (this.projection.isTransformDirty = !0), this.scheduleRender()
            });
            "u" > typeof window && window.MotionCheckAppearSync && (i = window.MotionCheckAppearSync(this, t, e)), this.valueSubscriptions.set(t, () => {
                r(), i && i()
            })
        }
        sortNodePosition(t) {
            return this.current && this.sortInstanceNodePosition && this.type === t.type ? this.sortInstanceNodePosition(this.current, t.current) : 0
        }
        updateFeatures() {
            let t = "animation";
            for (t in ew) {
                let e = ew[t];
                if (!e) continue;
                let {
                    isEnabled: i,
                    Feature: n
                } = e;
                if (!this.features[t] && n && i(this.props) && (this.features[t] = new n(this)), this.features[t]) {
                    let e = this.features[t];
                    e.isMounted ? e.update() : (e.mount(), e.isMounted = !0)
                }
            }
        }
        triggerBuild() {
            this.build(this.renderState, this.latestValues, this.props)
        }
        measureViewportBox() {
            return this.current ? this.measureInstanceViewportBox(this.current, this.props) : Y()
        }
        getStaticValue(t) {
            return this.latestValues[t]
        }
        setStaticValue(t, e) {
            this.latestValues[t] = e
        }
        update(t, e) {
            (t.transformTemplate || this.props.transformTemplate) && this.scheduleRender(), this.prevProps = this.props, this.props = t, this.prevPresenceContext = this.presenceContext, this.presenceContext = e;
            for (let e = 0; e < eb.length; e++) {
                let i = eb[e];
                this.propEventSubscriptions[i] && (this.propEventSubscriptions[i](), delete this.propEventSubscriptions[i]);
                let n = t["on" + i];
                n && (this.propEventSubscriptions[i] = this.on(i, n))
            }
            this.prevMotionValues = function(t, e, i) {
                for (let n in e) {
                    let r = e[n],
                        s = i[n];
                    if (X(r)) t.addValue(n, r);
                    else if (X(s)) t.addValue(n, es(r, {
                        owner: t
                    }));
                    else if (s !== r)
                        if (t.hasValue(n)) {
                            let e = t.getValue(n);
                            !0 === e.liveStyle ? e.jump(r) : e.hasAnimated || e.set(r)
                        } else {
                            let e = t.getStaticValue(n);
                            t.addValue(n, es(void 0 !== e ? e : r, {
                                owner: t
                            }))
                        }
                }
                for (let n in i) void 0 === e[n] && t.removeValue(n);
                return e
            }(this, this.scrapeMotionValuesFromProps(t, this.prevProps || {}, this), this.prevMotionValues), this.handleChildMotionValue && this.handleChildMotionValue()
        }
        getProps() {
            return this.props
        }
        getVariant(t) {
            return this.props.variants ? this.props.variants[t] : void 0
        }
        getDefaultTransition() {
            return this.props.transition
        }
        getTransformPagePoint() {
            return this.props.transformPagePoint
        }
        getClosestVariantNode() {
            return this.isVariantNode ? this : this.parent ? this.parent.getClosestVariantNode() : void 0
        }
        addVariantChild(t) {
            let e = this.getClosestVariantNode();
            if (e) return e.variantChildren && e.variantChildren.add(t), () => e.variantChildren.delete(t)
        }
        addValue(t, e) {
            let i = this.values.get(t);
            e !== i && (i && this.removeValue(t), this.bindToMotionValue(t, e), this.values.set(t, e), this.latestValues[t] = e.get())
        }
        removeValue(t) {
            this.values.delete(t);
            let e = this.valueSubscriptions.get(t);
            e && (e(), this.valueSubscriptions.delete(t)), delete this.latestValues[t], this.removeValueFromRenderState(t, this.renderState)
        }
        hasValue(t) {
            return this.values.has(t)
        }
        getValue(t, e) {
            if (this.props.values && this.props.values[t]) return this.props.values[t];
            let i = this.values.get(t);
            return void 0 === i && void 0 !== e && (i = es(null === e ? void 0 : e, {
                owner: this
            }), this.addValue(t, i)), i
        }
        readValue(t, e) {
            let i = void 0 === this.latestValues[t] && this.current ? this.getBaseTargetFromProps(this.props, t) ?? this.readValueFromInstance(this.current, t, this.options) : this.latestValues[t];
            if (null != i) {
                let n, r;
                if ("string" == typeof i && (n = i, /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(n) || (r = i, /^0[^.\s]+$/u.test(r)))) i = parseFloat(i);
                else {
                    let n;
                    n = i, !eo.find(q(n)) && _.test(e) && (i = tB(t, e))
                }
                this.setBaseTarget(t, X(i) ? i.get() : i)
            }
            return X(i) ? i.get() : i
        }
        setBaseTarget(t, e) {
            this.baseTarget[t] = e
        }
        getBaseTarget(t) {
            let e, {
                initial: i
            } = this.props;
            if ("string" == typeof i || "object" == typeof i) {
                let n = ex(this.props, i, this.presenceContext?.custom);
                n && (e = n[t])
            }
            if (i && void 0 !== e) return e;
            let n = this.getBaseTargetFromProps(this.props, t);
            return void 0 === n || X(n) ? void 0 !== this.initialValues[t] && void 0 === e ? void 0 : this.baseTarget[t] : n
        }
        on(t, e) {
            return this.events[t] || (this.events[t] = new tH), this.events[t].add(e)
        }
        notify(t, ...e) {
            this.events[t] && this.events[t].notify(...e)
        }
        scheduleRenderMicrotask() {
            t7.render(this.render)
        }
    }
    class eS extends eT {
        constructor() {
            super(...arguments), this.KeyframeResolver = tU
        }
        sortInstanceNodePosition(t, e) {
            return 2 & t.compareDocumentPosition(e) ? 1 : -1
        }
        getBaseTargetFromProps(t, e) {
            let i = t.style;
            return i ? i[e] : void 0
        }
        removeValueFromRenderState(t, {
            vars: e,
            style: i
        }) {
            delete e[t], delete i[t]
        }
        handleChildMotionValue() {
            this.childSubscription && (this.childSubscription(), delete this.childSubscription);
            let {
                children: t
            } = this.props;
            X(t) && (this.childSubscription = t.on("change", t => {
                this.current && (this.current.textContent = `${t}`)
            }))
        }
    }

    function eP(t) {
        return t.replace(/([A-Z])/g, t => `-${t.toLowerCase()}`)
    }
    let ej = (t, e) => e && "number" == typeof t ? e.transform(t) : t,
        eE = {
            x: "translateX",
            y: "translateY",
            z: "translateZ",
            transformPerspective: "perspective"
        },
        eA = r.length;

    function ek(t, e, i) {
        let {
            style: n,
            vars: o,
            transformOrigin: a
        } = t, l = !1, u = !1;
        for (let t in e) {
            let i = e[t];
            if (s.has(t)) {
                l = !0;
                continue
            }
            if (tn(t)) {
                o[t] = i;
                continue
            } {
                let e = ej(i, I[t]);
                t.startsWith("origin") ? (u = !0, a[t] = e) : n[t] = e
            }
        }
        if (!e.transform && (l || i ? n.transform = function(t, e, i) {
                let n = "",
                    s = !0;
                for (let o = 0; o < eA; o++) {
                    let a = r[o],
                        l = t[a];
                    if (void 0 === l) continue;
                    let u = !0;
                    if ("number" == typeof l) u = l === +!!a.startsWith("scale");
                    else {
                        let t = parseFloat(l);
                        u = a.startsWith("scale") ? 1 === t : 0 === t
                    }
                    if (!u || i) {
                        let t = ej(l, I[a]);
                        if (!u) {
                            s = !1;
                            let e = eE[a] || a;
                            n += `${e}(${t}) `
                        }
                        i && (e[a] = t)
                    }
                }
                let o = t.pathRotation;
                return o && (s = !1, n += `rotate(${ej(o,I.pathRotation)}) `), n = n.trim(), i ? n = i(e, s ? "" : n) : s && (n = "none"), n
            }(e, t.transform, i) : n.transform && (n.transform = "none")), u) {
            let {
                originX: t = "50%",
                originY: e = "50%",
                originZ: i = 0
            } = a;
            n.transformOrigin = `${t} ${e} ${i}`
        }
    }
    let eM = {
            offset: "stroke-dashoffset",
            array: "stroke-dasharray"
        },
        eC = {
            offset: "strokeDashoffset",
            array: "strokeDasharray"
        },
        eV = ["offsetDistance", "offsetPath", "offsetRotate", "offsetAnchor"];

    function eD(t, {
        attrX: e,
        attrY: i,
        attrScale: n,
        pathLength: r,
        pathSpacing: s = 1,
        pathOffset: o = 0,
        ...a
    }, l, u, h) {
        if (ek(t, a, u), l) {
            t.style.viewBox && (t.attrs.viewBox = t.style.viewBox);
            return
        }
        t.attrs = t.style, t.style = {};
        let {
            attrs: c,
            style: d
        } = t;
        for (let t of (c.transform && (d.transform = c.transform, delete c.transform), (d.transform || c.transformOrigin) && (d.transformOrigin = c.transformOrigin ?? "50% 50%", delete c.transformOrigin), d.transform && (d.transformBox = h?.transformBox ?? "fill-box", delete c.transformBox), eV)) void 0 !== c[t] && (d[t] = c[t], delete c[t]);
        void 0 !== e && (c.x = e), void 0 !== i && (c.y = i), void 0 !== n && (c.scale = n), void 0 !== r && function(t, e, i = 1, n = 0, r = !0) {
            t.pathLength = 1;
            let s = r ? eM : eC;
            t[s.offset] = `${-n}`, t[s.array] = `${e} ${i}`
        }(c, r, s, o, !1)
    }
    let e_ = new Set(["baseFrequency", "diffuseConstant", "kernelMatrix", "kernelUnitLength", "keySplines", "keyTimes", "limitingConeAngle", "markerHeight", "markerWidth", "numOctaves", "targetX", "targetY", "surfaceScale", "specularConstant", "specularExponent", "stdDeviation", "tableValues", "viewBox", "gradientTransform", "pathLength", "startOffset", "textLength", "lengthAdjust"]),
        eR = t => "string" == typeof t && "svg" === t.toLowerCase();

    function eO(t, {
        style: e,
        vars: i
    }, n, r) {
        let s, o = t.style;
        for (s in e) o[s] = e[s];
        for (s in r?.applyProjectionStyles(o, n), i) o.setProperty(s, i[s])
    }

    function eL(t, e) {
        return e.max === e.min ? 0 : t / (e.max - e.min) * 100
    }
    let eN = {
            correct: (t, e) => {
                if (!e.target) return t;
                if ("string" == typeof t)
                    if (!w.test(t)) return t;
                    else t = parseFloat(t);
                let i = eL(t, e.target.x),
                    n = eL(t, e.target.y);
                return `${i}% ${n}%`
            }
        },
        eF = (t, e, i) => t + (e - t) * i,
        eB = {
            borderRadius: {
                ...eN,
                applyTo: ["borderTopLeftRadius", "borderTopRightRadius", "borderBottomLeftRadius", "borderBottomRightRadius"]
            },
            borderTopLeftRadius: eN,
            borderTopRightRadius: eN,
            borderBottomLeftRadius: eN,
            borderBottomRightRadius: eN,
            boxShadow: {
                correct: (t, {
                    treeScale: e,
                    projectionDelta: i
                }) => {
                    let n = _.parse(t);
                    if (n.length > 5) return t;
                    let r = _.createTransformer(t),
                        s = +("number" != typeof n[0]),
                        o = i.x.scale * e.x,
                        a = i.y.scale * e.y;
                    n[0 + s] /= o, n[1 + s] /= a;
                    let l = eF(o, a, .5);
                    return "number" == typeof n[2 + s] && (n[2 + s] /= l), "number" == typeof n[3 + s] && (n[3 + s] /= l), r(n)
                }
            }
        };

    function eI(t, {
        layout: e,
        layoutId: i
    }) {
        return s.has(t) || t.startsWith("origin") || (e || void 0 !== i) && (!!eB[t] || "opacity" === t)
    }

    function eU(t, e, i) {
        let n = t.style,
            r = e?.style,
            s = {};
        if (!n) return s;
        for (let e in n)(X(n[e]) || r && X(r[e]) || eI(e, t) || i?.getValue(e)?.liveStyle !== void 0) && (s[e] = n[e]);
        return s
    }

    function eW(t, e, i) {
        let n = eU(t, e, i);
        for (let i in t)(X(t[i]) || X(e[i])) && (n[-1 !== r.indexOf(i) ? "attr" + i.charAt(0).toUpperCase() + i.substring(1) : i] = t[i]);
        return n
    }
    class ez extends eS {
        constructor() {
            super(...arguments), this.type = "svg", this.isSVGTag = !1, this.measureInstanceViewportBox = Y
        }
        getBaseTargetFromProps(t, e) {
            return t[e]
        }
        readValueFromInstance(t, e) {
            if (s.has(e)) {
                let t = W(e);
                return t && t.default || 0
            }
            return e = e_.has(e) ? e : eP(e), t.getAttribute(e)
        }
        scrapeMotionValuesFromProps(t, e, i) {
            return eW(t, e, i)
        }
        build(t, e, i) {
            eD(t, e, this.isSVGTag, i.transformTemplate, i.style)
        }
        renderInstance(t, e, i, n) {
            for (let i in eO(t, e, void 0, n), e.attrs) t.setAttribute(e_.has(i) ? i : eP(i), e.attrs[i])
        }
        mount(t) {
            this.isSVGTag = eR(t.tagName), super.mount(t)
        }
    }

    function e$({
        top: t,
        left: e,
        right: i,
        bottom: n
    }) {
        return {
            x: {
                min: e,
                max: i
            },
            y: {
                min: t,
                max: n
            }
        }
    }

    function eH(t) {
        return void 0 === t || 1 === t
    }

    function eY({
        scale: t,
        scaleX: e,
        scaleY: i
    }) {
        return !eH(t) || !eH(e) || !eH(i)
    }

    function eX(t) {
        return eY(t) || eG(t) || t.z || t.rotate || t.rotateX || t.rotateY || t.skewX || t.skewY
    }

    function eG(t) {
        var e, i;
        return (e = t.x) && "0%" !== e || (i = t.y) && "0%" !== i
    }

    function eq(t, e, i, n, r) {
        return void 0 !== r && (t = n + r * (t - n)), n + i * (t - n) + e
    }

    function eK(t, e = 0, i = 1, n, r) {
        t.min = eq(t.min, e, i, n, r), t.max = eq(t.max, e, i, n, r)
    }

    function eZ(t, {
        x: e,
        y: i
    }) {
        eK(t.x, e.translate, e.scale, e.originPoint), eK(t.y, i.translate, i.scale, i.originPoint)
    }

    function eQ(t, e) {
        t.min += e, t.max += e
    }

    function eJ(t, e, i, n, r = .5) {
        let s = eF(t.min, t.max, r);
        eK(t, e, i, s, n)
    }

    function e0(t, e) {
        return "string" == typeof t ? parseFloat(t) / 100 * (e.max - e.min) : t
    }

    function e1(t, e, i) {
        let n = i ?? t;
        eJ(t.x, e0(e.x, n.x), e.scaleX, e.scale, e.originX), eJ(t.y, e0(e.y, n.y), e.scaleY, e.scale, e.originY)
    }

    function e5(t, e) {
        return e$(function(t, e) {
            if (!e) return t;
            let i = e({
                    x: t.left,
                    y: t.top
                }),
                n = e({
                    x: t.right,
                    y: t.bottom
                });
            return {
                top: i.y,
                left: i.x,
                bottom: n.y,
                right: n.x
            }
        }(t.getBoundingClientRect(), e))
    }
    class e2 extends eS {
        constructor() {
            super(...arguments), this.type = "html", this.renderInstance = eO
        }
        readValueFromInstance(t, e) {
            if (s.has(e)) return this.projection?.isProjecting ? tv(e) : ((t, e) => {
                let {
                    transform: i = "none"
                } = getComputedStyle(t);
                return ty(i, e)
            })(t, e);
            {
                let i = window.getComputedStyle(t),
                    n = (tn(e) ? i.getPropertyValue(e) : i[e]) || 0;
                return "string" == typeof n ? n.trim() : n
            }
        }
        measureInstanceViewportBox(t, {
            transformPagePoint: e
        }) {
            return e5(t, e)
        }
        build(t, e, i) {
            ek(t, e, i.transformTemplate)
        }
        scrapeMotionValuesFromProps(t, e, i) {
            return eU(t, e, i)
        }
    }
    var e3 = t.i(71645);
    let e4 = ["animate", "circle", "defs", "desc", "ellipse", "g", "image", "line", "filter", "marker", "mask", "metadata", "path", "pattern", "polygon", "polyline", "rect", "stop", "switch", "symbol", "svg", "text", "tspan", "use", "view"];

    function e6(t) {
        if ("string" != typeof t || t.includes("-"));
        else if (e4.indexOf(t) > -1 || /[A-Z]/u.test(t)) return !0;
        return !1
    }
    var e9 = t.i(43476);
    let e8 = (0, e3.createContext)({}),
        e7 = (0, e3.createContext)({
            strict: !1
        }),
        it = (0, e3.createContext)({
            transformPagePoint: t => t,
            isStatic: !1,
            reducedMotion: "never"
        }),
        ie = (0, e3.createContext)({});

    function ii(t) {
        return Array.isArray(t) ? t.join(" ") : t
    }
    let ir = () => ({
        style: {},
        transform: {},
        transformOrigin: {},
        vars: {}
    });

    function is(t, e, i) {
        for (let n in e) X(e[n]) || eI(n, i) || (t[n] = e[n])
    }
    let io = () => ({
            ...ir(),
            attrs: {}
        }),
        ia = new Set(["animate", "exit", "variants", "initial", "style", "values", "variants", "transition", "transformTemplate", "custom", "inherit", "onBeforeLayoutMeasure", "onAnimationStart", "onAnimationComplete", "onUpdate", "onDragStart", "onDrag", "onDragEnd", "onMeasureDragConstraints", "onDirectionLock", "onDragTransitionEnd", "_dragX", "_dragY", "onHoverStart", "onHoverEnd", "onViewportEnter", "onViewportLeave", "globalTapTarget", "propagate", "ignoreStrict", "viewport"]);

    function il(t) {
        return t.startsWith("while") || t.startsWith("drag") && "draggable" !== t || t.startsWith("layout") || t.startsWith("onTap") || t.startsWith("onPan") || t.startsWith("onLayout") || ia.has(t)
    }
    let iu = t => !il(t);
    try {
        Q = (() => {
            let t = Error("Cannot find module '@emotion/is-prop-valid'");
            throw t.code = "MODULE_NOT_FOUND", t
        })().default, "function" == typeof Q && (iu = t => t.startsWith("on") ? !il(t) : Q(t))
    } catch {}

    function ih(t) {
        return X(t) ? t.get() : t
    }
    let ic = (0, e3.createContext)(null);

    function id(t) {
        let e = (0, e3.useRef)(null);
        return null === e.current && (e.current = t()), e.current
    }
    let ip = t => (e, i) => {
            let n = (0, e3.useContext)(ie),
                r = (0, e3.useContext)(ic),
                s = () => (function({
                    scrapeMotionValuesFromProps: t,
                    createRenderState: e
                }, i, n, r) {
                    return {
                        latestValues: function(t, e, i, n) {
                            let r = {},
                                s = n(t, {});
                            for (let t in s) r[t] = ih(s[t]);
                            let {
                                initial: o,
                                animate: a
                            } = t, l = ed(t), u = ep(t);
                            e && u && !l && !1 !== t.inherit && (void 0 === o && (o = e.initial), void 0 === a && (a = e.animate));
                            let h = !!i && !1 === i.initial,
                                c = (h = h || !1 === o) ? a : o;
                            if (c && "boolean" != typeof c && !el(c)) {
                                let e = Array.isArray(c) ? c : [c];
                                for (let i = 0; i < e.length; i++) {
                                    let n = ex(t, e[i]);
                                    if (n) {
                                        let {
                                            transitionEnd: t,
                                            transition: e,
                                            ...i
                                        } = n;
                                        for (let t in i) {
                                            let e = i[t];
                                            if (Array.isArray(e)) {
                                                let t = h ? e.length - 1 : 0;
                                                e = e[t]
                                            }
                                            null !== e && (r[t] = e)
                                        }
                                        for (let e in t) r[e] = t[e]
                                    }
                                }
                            }
                            return r
                        }(i, n, r, t),
                        renderState: e()
                    }
                })(t, e, n, r);
            return i ? s() : id(s)
        },
        im = ip({
            scrapeMotionValuesFromProps: eU,
            createRenderState: ir
        }),
        iv = ip({
            scrapeMotionValuesFromProps: eW,
            createRenderState: io
        }),
        iy = {
            animation: ["animate", "variants", "whileHover", "whileTap", "exit", "whileInView", "whileFocus", "whileDrag"],
            exit: ["exit"],
            drag: ["drag", "dragControls"],
            focus: ["whileFocus"],
            hover: ["whileHover", "onHoverStart", "onHoverEnd"],
            tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
            pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
            inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
            layout: ["layout", "layoutId"]
        },
        ig = !1;

    function ix() {
        return ! function() {
            if (ig) return;
            let t = {};
            for (let e in iy) t[e] = {
                isEnabled: t => iy[e].some(e => !!t[e])
            };
            ew = t, ig = !0
        }(), ew
    }
    let ib = Symbol.for("motionComponentSymbol"),
        iw = "data-" + eP("framerAppearId"),
        iT = (0, e3.createContext)({});

    function iS(t) {
        return t && "object" == typeof t && Object.prototype.hasOwnProperty.call(t, "current")
    }
    let iP = "u" > typeof window ? e3.useLayoutEffect : e3.useEffect;

    function ij(t, {
        forwardMotionProps: e = !1,
        type: i
    } = {}, n, r) {
        n && function(t) {
            let e = ix();
            for (let i in t) e[i] = {
                ...e[i],
                ...t[i]
            };
            ew = e
        }(n);
        let s = i ? "svg" === i : e6(t),
            o = s ? iv : im;

        function a(i, n) {
            var a;
            let l, u, h, c = {
                    ...(0, e3.useContext)(it),
                    ...i,
                    layoutId: function({
                        layoutId: t
                    }) {
                        let e = (0, e3.useContext)(e8).id;
                        return e && void 0 !== t ? e + "-" + t : t
                    }(i)
                },
                {
                    isStatic: d
                } = c,
                p = function(t) {
                    let {
                        initial: e,
                        animate: i
                    } = function(t, e) {
                        if (ed(t)) {
                            let {
                                initial: e,
                                animate: i
                            } = t;
                            return {
                                initial: !1 === e || eu(e) ? e : void 0,
                                animate: eu(i) ? i : void 0
                            }
                        }
                        return !1 !== t.inherit ? e : {}
                    }(t, (0, e3.useContext)(ie));
                    return (0, e3.useMemo)(() => ({
                        initial: e,
                        animate: i
                    }), [ii(e), ii(i)])
                }(i),
                f = o(i, d);
            if (!d && "u" > typeof window) {
                (0, e3.useContext)(e7).strict;
                let e = function(t) {
                    let {
                        drag: e,
                        layout: i
                    } = ix();
                    if (!e && !i) return {};
                    let n = {
                        ...e,
                        ...i
                    };
                    return {
                        MeasureLayout: e?.isEnabled(t) || i?.isEnabled(t) ? n.MeasureLayout : void 0,
                        ProjectionNode: n.ProjectionNode
                    }
                }(c);
                l = e.MeasureLayout, p.visualElement = function(t, e, i, n, r, s) {
                    let {
                        visualElement: o
                    } = (0, e3.useContext)(ie), a = (0, e3.useContext)(e7), l = (0, e3.useContext)(ic), u = (0, e3.useContext)(it), h = u.reducedMotion, c = u.skipAnimations, d = (0, e3.useRef)(null), p = (0, e3.useRef)(!1);
                    n = n || a.renderer, !d.current && n && (d.current = n(t, {
                        visualState: e,
                        parent: o,
                        props: i,
                        presenceContext: l,
                        blockInitialAnimation: !!l && !1 === l.initial,
                        reducedMotionConfig: h,
                        skipAnimations: c,
                        isSVG: s
                    }), p.current && d.current && (d.current.manuallyAnimateOnMount = !0));
                    let f = d.current,
                        m = (0, e3.useContext)(iT);
                    f && !f.projection && r && ("html" === f.type || "svg" === f.type) && function(t, e, i, n) {
                        let {
                            layoutId: r,
                            layout: s,
                            drag: o,
                            dragConstraints: a,
                            layoutScroll: l,
                            layoutRoot: u,
                            layoutAnchor: h,
                            layoutCrossfade: c
                        } = e;
                        t.projection = new i(t.latestValues, e["data-framer-portal-id"] ? void 0 : function t(e) {
                            if (e) return !1 !== e.options.allowProjection ? e.projection : t(e.parent)
                        }(t.parent)), t.projection.setOptions({
                            layoutId: r,
                            layout: s,
                            alwaysMeasureLayout: !!o || a && iS(a),
                            visualElement: t,
                            animationType: "string" == typeof s ? s : "both",
                            initialPromotionConfig: n,
                            crossfade: c,
                            layoutScroll: l,
                            layoutRoot: u,
                            layoutAnchor: h
                        })
                    }(d.current, i, r, m);
                    let v = (0, e3.useRef)(!1);
                    (0, e3.useInsertionEffect)(() => {
                        f && v.current && f.update(i, l)
                    });
                    let y = i[iw],
                        g = (0, e3.useRef)(!!y && "u" > typeof window && !window.MotionHandoffIsComplete?.(y) && window.MotionHasOptimisedAnimation?.(y));
                    return iP(() => {
                        p.current = !0, f && (v.current = !0, window.MotionIsMounted = !0, f.updateFeatures(), f.scheduleRenderMicrotask(), g.current && f.animationState && f.animationState.animateChanges())
                    }), (0, e3.useEffect)(() => {
                        f && (!g.current && f.animationState && f.animationState.animateChanges(), g.current && (queueMicrotask(() => {
                            window.MotionHandoffMarkAsComplete?.(y)
                        }), g.current = !1), f.enteringChildren = void 0)
                    }), f
                }(t, f, c, r, e.ProjectionNode, s)
            }
            return (0, e9.jsxs)(ie.Provider, {
                value: p,
                children: [l && p.visualElement ? (0, e9.jsx)(l, {
                    visualElement: p.visualElement,
                    ...c
                }) : null, function(t, e, i, {
                    latestValues: n
                }, r, s = !1, o) {
                    let a = (o ?? e6(t) ? function(t, e, i, n) {
                            let r = (0, e3.useMemo)(() => {
                                let i = io();
                                return eD(i, e, eR(n), t.transformTemplate, t.style), {
                                    ...i.attrs,
                                    style: {
                                        ...i.style
                                    }
                                }
                            }, [e]);
                            if (t.style) {
                                let e = {};
                                is(e, t.style, t), r.style = {
                                    ...e,
                                    ...r.style
                                }
                            }
                            return r
                        } : function(t, e) {
                            let i, n, r = {},
                                s = (i = t.style || {}, is(n = {}, i, t), Object.assign(n, function({
                                    transformTemplate: t
                                }, e) {
                                    return (0, e3.useMemo)(() => {
                                        let i = ir();
                                        return ek(i, e, t), Object.assign({}, i.vars, i.style)
                                    }, [e])
                                }(t, e)), n);
                            return t.drag && !1 !== t.dragListener && (r.draggable = !1, s.userSelect = s.WebkitUserSelect = s.WebkitTouchCallout = "none", s.touchAction = !0 === t.drag ? "none" : `pan-${"x"===t.drag?"y":"x"}`), void 0 === t.tabIndex && (t.onTap || t.onTapStart || t.whileTap) && (r.tabIndex = 0), r.style = s, r
                        })(e, n, r, t),
                        l = function(t, e, i) {
                            let n = {};
                            for (let r in t)("values" !== r || "object" != typeof t.values) && !X(t[r]) && (iu(r) || !0 === i && il(r) || !e && !il(r) || t.draggable && r.startsWith("onDrag")) && (n[r] = t[r]);
                            return n
                        }(e, "string" == typeof t, s),
                        u = t !== e3.Fragment ? {
                            ...l,
                            ...a,
                            ref: i
                        } : {},
                        {
                            children: h
                        } = e,
                        c = (0, e3.useMemo)(() => X(h) ? h.get() : h, [h]);
                    return (0, e3.createElement)(t, {
                        ...u,
                        children: c
                    })
                }(t, i, (a = p.visualElement, u = (0, e3.useRef)(n), (0, e3.useInsertionEffect)(() => {
                    u.current = n
                }), h = (0, e3.useRef)(null), (0, e3.useCallback)(t => {
                    t && f.onMount?.(t), a && (t ? a.mount(t) : a.unmount());
                    let e = u.current;
                    if ("function" == typeof e)
                        if (t) {
                            let i = e(t);
                            "function" == typeof i && (h.current = i)
                        } else h.current ? (h.current(), h.current = null) : e(t);
                    else e && (e.current = t)
                }, [a])), f, d, e, s)]
            })
        }
        a.displayName = `motion.${"string"==typeof t?t:`create(${t.displayName??t.name??""})`}`;
        let l = (0, e3.forwardRef)(a);
        return l[ib] = t, l
    }
    class iE {
        constructor(t) {
            this.isMounted = !1, this.node = t
        }
        update() {}
    }

    function iA(t, e, i) {
        let n = t.getProps();
        return ex(n, e, void 0 !== i ? i : n.custom, t)
    }

    function ik(t, e) {
        if (t?.inherit && e) {
            let {
                inherit: i,
                ...n
            } = t;
            return {
                ...e,
                ...n
            }
        }
        return t
    }

    function iM(t, e) {
        let i = t?.[e] ?? t?.default ?? t;
        return i !== t ? ik(i, t) : i
    }
    let iC = t => Array.isArray(t);

    function iV(t, e) {
        let {
            transitionEnd: i = {},
            transition: n = {},
            ...r
        } = iA(t, e) || {};
        for (let e in r = {
                ...r,
                ...i
            }) {
            var s;
            let i = iC(s = r[e]) ? s[s.length - 1] || 0 : s;
            t.hasValue(e) ? t.getValue(e).set(i) : t.addValue(e, es(i))
        }
    }

    function iD(t, e) {
        let i = t.getValue("willChange");
        if (X(i) && i.add) return i.add(e);
        if (!i && tP.WillChange) {
            let i = new tP.WillChange("auto");
            t.addValue("willChange", i), i.add(e)
        }
    }
    let i_ = (...t) => t.reduce((t, e) => i => e(t(i)));

    function iR(t, e, i) {
        return (i < 0 && (i += 1), i > 1 && (i -= 1), i < 1 / 6) ? t + (e - t) * 6 * i : i < .5 ? e : i < 2 / 3 ? t + (e - t) * (2 / 3 - i) * 6 : t
    }

    function iO(t, e) {
        return i => i > 0 ? e : t
    }
    let iL = (t, e, i) => {
            let n = t * t,
                r = i * (e * e - n) + n;
            return r < 0 ? 0 : Math.sqrt(r)
        },
        iN = [y, v, j];

    function iF(t) {
        let e = iN.find(e => e.test(t));
        if (tt(!!e, `'${t}' is not an animatable color. Use the equivalent color code instead.`, "color-not-animatable"), !e) return !1;
        let i = e.parse(t);
        return e === j && (i = function({
            hue: t,
            saturation: e,
            lightness: i,
            alpha: n
        }) {
            t /= 360, i /= 100;
            let r = 0,
                s = 0,
                o = 0;
            if (e /= 100) {
                let n = i < .5 ? i * (1 + e) : i + e - i * e,
                    a = 2 * i - n;
                r = iR(a, n, t + 1 / 3), s = iR(a, n, t), o = iR(a, n, t - 1 / 3)
            } else r = s = o = i;
            return {
                red: Math.round(255 * r),
                green: Math.round(255 * s),
                blue: Math.round(255 * o),
                alpha: n
            }
        }(i)), i
    }
    let iB = (t, e) => {
            let i = iF(t),
                n = iF(e);
            if (!i || !n) return iO(t, e);
            let r = {
                ...i
            };
            return t => (r.red = iL(i.red, n.red, t), r.green = iL(i.green, n.green, t), r.blue = iL(i.blue, n.blue, t), r.alpha = eF(i.alpha, n.alpha, t), v.transform(r))
        },
        iI = new Set(["none", "hidden"]);

    function iU(t, e) {
        return i => eF(t, e, i)
    }

    function iW(t) {
        return "number" == typeof t ? iU : "string" == typeof t ? ts(t) ? iO : E.test(t) ? iB : iH : Array.isArray(t) ? iz : "object" == typeof t ? E.test(t) ? iB : i$ : iO
    }

    function iz(t, e) {
        let i = [...t],
            n = i.length,
            r = t.map((t, i) => iW(t)(t, e[i]));
        return t => {
            for (let e = 0; e < n; e++) i[e] = r[e](t);
            return i
        }
    }

    function i$(t, e) {
        let i = {
                ...t,
                ...e
            },
            n = {};
        for (let r in i) void 0 !== t[r] && void 0 !== e[r] && (n[r] = iW(t[r])(t[r], e[r]));
        return t => {
            for (let e in n) i[e] = n[e](t);
            return i
        }
    }
    let iH = (t, e) => {
        let i = _.createTransformer(e),
            n = V(t),
            r = V(e);
        if (!(n.indexes.var.length === r.indexes.var.length && n.indexes.color.length === r.indexes.color.length && n.indexes.number.length >= r.indexes.number.length)) return tt(!0, `Complex values '${t}' and '${e}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`, "complex-values-different"), iO(t, e);
        if (iI.has(t) && !r.values.length || iI.has(e) && !n.values.length) return iI.has(t) ? i => i <= 0 ? t : e : i => i >= 1 ? e : t;
        return i_(iz(function(t, e) {
            let i = [],
                n = {
                    color: 0,
                    var: 0,
                    number: 0
                };
            for (let r = 0; r < e.values.length; r++) {
                let s = e.types[r],
                    o = t.indexes[s][n[s]],
                    a = t.values[o] ?? 0;
                i[r] = a, n[s]++
            }
            return i
        }(n, r), r.values), i)
    };

    function iY(t, e, i) {
        return "number" == typeof t && "number" == typeof e && "number" == typeof i ? eF(t, e, i) : iW(t)(t, e)
    }
    let iX = t => {
        let e = ({
            timestamp: e
        }) => t(e);
        return {
            start: (t = !0) => tA.update(e, t),
            stop: () => tk(e),
            now: () => tM.isProcessing ? tM.timestamp : ee.now()
        }
    };

    function iG(t) {
        let e = 0,
            i = t.next(e);
        for (; !i.done && e < 2e4;) e += 50, i = t.next(e);
        return e >= 2e4 ? 1 / 0 : e
    }
    let iq = .01,
        iK = 2,
        iZ = .005,
        iQ = .5;

    function iJ(t, e) {
        return t * Math.sqrt(1 - e * e)
    }
    let i0 = ["duration", "bounce"],
        i1 = ["stiffness", "damping", "mass"];

    function i5(t, e) {
        return e.some(e => void 0 !== t[e])
    }

    function i2(t = .3, e = .3) {
        let i, n, r, s, a, l, u = "object" != typeof t ? {
                visualDuration: t,
                keyframes: [0, 1],
                bounce: e
            } : t,
            {
                restSpeed: h,
                restDelta: c
            } = u,
            d = u.keyframes[0],
            p = u.keyframes[u.keyframes.length - 1],
            f = {
                done: !1,
                value: d
            },
            {
                stiffness: m,
                damping: v,
                mass: y,
                duration: g,
                velocity: x,
                isResolvedFromDuration: b
            } = function(t) {
                let e = {
                    velocity: 0,
                    stiffness: 100,
                    damping: 10,
                    mass: 1,
                    isResolvedFromDuration: !1,
                    ...t
                };
                if (!i5(t, i1) && i5(t, i0))
                    if (e.velocity = 0, t.visualDuration) {
                        let i = 2 * Math.PI / (1.2 * t.visualDuration),
                            n = i * i,
                            r = 2 * o(.05, 1, 1 - (t.bounce || 0)) * Math.sqrt(n);
                        e = {
                            ...e,
                            mass: 1,
                            stiffness: n,
                            damping: r
                        }
                    } else {
                        let i = function({
                            duration: t = 800,
                            bounce: e = .3,
                            velocity: i = 0,
                            mass: n = 1
                        }) {
                            let r, s;
                            tt(t <= tW(10), "Spring duration must be 10 seconds or less", "spring-duration-limit");
                            let a = 1 - e;
                            a = o(.05, 1, a), t = o(.01, 10, t / 1e3), a < 1 ? (r = e => {
                                let n = e * a,
                                    r = n * t;
                                return .001 - (n - i) / iJ(e, a) * Math.exp(-r)
                            }, s = e => {
                                let n = e * a * t,
                                    s = Math.pow(a, 2) * Math.pow(e, 2) * t,
                                    o = Math.exp(-n),
                                    l = iJ(Math.pow(e, 2), a);
                                return (n * i + i - s) * o * (-r(e) + .001 > 0 ? -1 : 1) / l
                            }) : (r = e => -.001 + Math.exp(-e * t) * ((e - i) * t + 1), s = e => t * t * (i - e) * Math.exp(-e * t));
                            let l = function(t, e, i) {
                                let n = i;
                                for (let i = 1; i < 12; i++) n -= t(n) / e(n);
                                return n
                            }(r, s, 5 / t);
                            if (t = tW(t), isNaN(l)) return {
                                stiffness: 100,
                                damping: 10,
                                duration: t
                            };
                            {
                                let e = Math.pow(l, 2) * n;
                                return {
                                    stiffness: e,
                                    damping: 2 * a * Math.sqrt(n * e),
                                    duration: t
                                }
                            }
                        }({
                            ...t,
                            velocity: 0
                        });
                        (e = {
                            ...e,
                            ...i,
                            mass: 1
                        }).isResolvedFromDuration = !0
                    } return e
            }({
                ...u,
                velocity: -((u.velocity || 0) / 1e3)
            }),
            w = x || 0,
            T = v / (2 * Math.sqrt(m * y)),
            S = p - d,
            P = Math.sqrt(m / y) / 1e3,
            j = 5 > Math.abs(S);
        if (h || (h = j ? iq : iK), c || (c = j ? iZ : iQ), T < 1) r = iJ(P, T), s = (w + T * P * S) / r, i = t => p - Math.exp(-T * P * t) * (s * Math.sin(r * t) + S * Math.cos(r * t)), a = T * P * s + S * r, l = T * P * S - s * r, n = t => Math.exp(-T * P * t) * (a * Math.sin(r * t) + l * Math.cos(r * t));
        else if (1 === T) {
            i = t => p - Math.exp(-P * t) * (S + (w + P * S) * t);
            let t = w + P * S;
            n = e => Math.exp(-P * e) * (P * t * e - w)
        } else {
            let t = P * Math.sqrt(T * T - 1);
            i = e => {
                let i = Math.exp(-T * P * e),
                    n = Math.min(t * e, 300);
                return p - i * ((w + T * P * S) * Math.sinh(n) + t * S * Math.cosh(n)) / t
            };
            let e = (w + T * P * S) / t,
                r = T * P * e - S * t,
                s = T * P * S - e * t;
            n = e => {
                let i = Math.exp(-T * P * e),
                    n = Math.min(t * e, 300);
                return i * (r * Math.sinh(n) + s * Math.cosh(n))
            }
        }
        let E = {
            calculatedDuration: b && g || null,
            velocity: t => tW(n(t)),
            next: t => {
                if (!b && T < 1) {
                    let e = Math.exp(-T * P * t),
                        i = Math.sin(r * t),
                        n = Math.cos(r * t),
                        o = p - e * (s * i + S * n);
                    return f.done = Math.abs(tW(e * (a * i + l * n))) <= h && Math.abs(p - o) <= c, f.value = f.done ? p : o, f
                }
                let e = i(t);
                return b ? f.done = t >= g : f.done = Math.abs(tW(n(t))) <= h && Math.abs(p - e) <= c, f.value = f.done ? p : e, f
            },
            toString: () => {
                let t = Math.min(iG(E), 2e4),
                    e = t2(e => E.next(t * e).value, t, 30);
                return t + "ms " + e
            },
            toTransition: () => {}
        };
        return E
    }

    function i3(t, e, i) {
        let n = Math.max(e - 5, 0);
        return ei(i - t(n), e - n)
    }

    function i4({
        keyframes: t,
        velocity: e = 0,
        power: i = .8,
        timeConstant: n = 325,
        bounceDamping: r = 10,
        bounceStiffness: s = 500,
        modifyTarget: o,
        min: a,
        max: l,
        restDelta: u = .5,
        restSpeed: h
    }) {
        let c, d, p = t[0],
            f = {
                done: !1,
                value: p
            },
            m = i * e,
            v = p + m,
            y = void 0 === o ? v : o(v);
        y !== v && (m = y - p);
        let g = t => -m * Math.exp(-t / n),
            x = t => y + g(t),
            b = t => {
                let e = g(t),
                    i = x(t);
                f.done = Math.abs(e) <= u, f.value = f.done ? y : i
            },
            w = t => {
                let e;
                if (e = f.value, void 0 !== a && e < a || void 0 !== l && e > l) {
                    var i;
                    c = t, d = i2({
                        keyframes: [f.value, (i = f.value, void 0 === a ? l : void 0 === l || Math.abs(a - i) < Math.abs(l - i) ? a : l)],
                        velocity: i3(x, t, f.value),
                        damping: r,
                        stiffness: s,
                        restDelta: u,
                        restSpeed: h
                    })
                }
            };
        return w(0), {
            calculatedDuration: null,
            next: t => {
                let e = !1;
                return (d || void 0 !== c || (e = !0, b(t), w(t)), void 0 !== c && t >= c) ? d.next(t - c) : (e || b(t), f)
            }
        }
    }
    i2.applyToOptions = t => {
        let e = function(t, e = 100, i) {
            let n = i({
                    ...t,
                    keyframes: [0, e]
                }),
                r = Math.min(iG(n), 2e4);
            return {
                type: "keyframes",
                ease: t => n.next(r * t).value / e,
                duration: r / 1e3
            }
        }(t, 100, i2);
        return t.ease = e.ease, t.duration = tW(e.duration), t.type = "keyframes", t
    };
    let i6 = (t, e, i) => (((1 - 3 * i + 3 * e) * t + (3 * i - 6 * e)) * t + 3 * e) * t;

    function i9(t, e, i, n) {
        return t === e && i === n ? tS : r => 0 === r || 1 === r ? r : i6(function(t, e, i, n, r) {
            let s, o, a = 0;
            do(s = i6(o = e + (i - e) / 2, n, r) - t) > 0 ? i = o : e = o; while (Math.abs(s) > 1e-7 && ++a < 12) return o
        }(r, 0, 1, t, i), e, n)
    }
    let i8 = i9(.42, 0, 1, 1),
        i7 = i9(0, 0, .58, 1),
        nt = i9(.42, 0, .58, 1),
        ne = t => e => e <= .5 ? t(2 * e) / 2 : (2 - t(2 * (1 - e))) / 2,
        ni = t => e => 1 - t(1 - e),
        nn = i9(.33, 1.53, .69, .99),
        nr = ni(nn),
        ns = ne(nr),
        no = t => t >= 1 ? 1 : (t *= 2) < 1 ? .5 * nr(t) : .5 * (2 - Math.pow(2, -10 * (t - 1))),
        na = t => 1 - Math.sin(Math.acos(t)),
        nl = ni(na),
        nu = ne(na),
        nh = {
            linear: tS,
            easeIn: i8,
            easeInOut: nt,
            easeOut: i7,
            circIn: na,
            circInOut: nu,
            circOut: nl,
            backIn: nr,
            backInOut: ns,
            backOut: nn,
            anticipate: no
        },
        nc = t => {
            if (t1(t)) {
                te(4 === t.length, "Cubic bezier arrays must contain four numerical values.", "cubic-bezier-length");
                let [e, i, n, r] = t;
                return i9(e, i, n, r)
            }
            return "string" == typeof t ? (te(void 0 !== nh[t], `Invalid easing type '${t}'`, "invalid-easing-type"), nh[t]) : t
        },
        nd = (t, e, i) => {
            let n = e - t;
            return n ? (i - t) / n : 1
        };

    function np({
        duration: t = 300,
        keyframes: e,
        times: i,
        ease: n = "easeInOut"
    }) {
        var r;
        let s, a = Array.isArray(n) && "number" != typeof n[0] ? n.map(nc) : nc(n),
            l = {
                done: !1,
                value: e[0]
            },
            u = function(t, e, {
                clamp: i = !0,
                ease: n,
                mixer: r
            } = {}) {
                let s = t.length;
                if (te(s === e.length, "Both input and output ranges must be the same length", "range-length"), 1 === s) return () => e[0];
                if (2 === s && e[0] === e[1]) return () => e[1];
                let a = t[0] === t[1];
                t[0] > t[s - 1] && (t = [...t].reverse(), e = [...e].reverse());
                let l = function(t, e, i) {
                        let n = [],
                            r = i || tP.mix || iY,
                            s = t.length - 1;
                        for (let i = 0; i < s; i++) {
                            let s = r(t[i], t[i + 1]);
                            e && (s = i_(Array.isArray(e) ? e[i] || tS : e, s)), n.push(s)
                        }
                        return n
                    }(e, n, r),
                    u = l.length,
                    h = i => {
                        if (a && i < t[0]) return e[0];
                        let n = 0;
                        if (u > 1)
                            for (; n < t.length - 2 && !(i < t[n + 1]); n++);
                        let r = nd(t[n], t[n + 1], i);
                        return l[n](r)
                    };
                return i ? e => h(o(t[0], t[s - 1], e)) : h
            }((r = i && i.length === e.length ? i : (! function(t, e) {
                let i = t[t.length - 1];
                for (let n = 1; n <= e; n++) {
                    let r = nd(0, e, n);
                    t.push(eF(i, 1, r))
                }
            }(s = [0], e.length - 1), s), r.map(e => e * t)), e, {
                ease: Array.isArray(a) ? a : e.map(() => a || nt).splice(0, e.length - 1)
            });
        return {
            calculatedDuration: t,
            next: e => (l.value = u(e), l.done = e >= t, l)
        }
    }
    let nf = {
        decay: i4,
        inertia: i4,
        tween: np,
        keyframes: np,
        spring: i2
    };

    function nm(t) {
        "string" == typeof t.type && (t.type = nf[t.type])
    }
    let nv = t => t / 100;
    class ny extends tJ {
        constructor(t) {
            super(), this.state = "idle", this.startTime = null, this.isStopped = !1, this.currentTime = 0, this.holdTime = null, this.playbackSpeed = 1, this.delayState = {
                done: !1,
                value: void 0
            }, this.stop = () => {
                let {
                    motionValue: t
                } = this.options;
                t && t.updatedAt !== ee.now() && this.tick(ee.now()), this.isStopped = !0, "idle" !== this.state && (this.teardown(), this.options.onStop?.())
            }, t0.mainThread++, this.options = t, this.initAnimation(), this.play(), !1 === t.autoplay && this.pause()
        }
        initAnimation() {
            let {
                options: t
            } = this;
            nm(t);
            let {
                type: e = np,
                repeat: i = 0,
                repeatDelay: n = 0,
                repeatType: r,
                velocity: s = 0
            } = t, {
                keyframes: o
            } = t, a = e || np;
            a !== np && "number" != typeof o[0] && (this.mixKeyframes = i_(nv, iY(o[0], o[1])), o = [0, 100]);
            let l = a({
                ...t,
                keyframes: o
            });
            "mirror" === r && (this.mirroredGenerator = a({
                ...t,
                keyframes: [...o].reverse(),
                velocity: -s
            })), null === l.calculatedDuration && (l.calculatedDuration = iG(l));
            let {
                calculatedDuration: u
            } = l;
            this.calculatedDuration = u, this.resolvedDuration = u + n, this.totalDuration = this.resolvedDuration * (i + 1) - n, this.generator = l
        }
        updateTime(t) {
            let e = Math.round(t - this.startTime) * this.playbackSpeed;
            null !== this.holdTime ? this.currentTime = this.holdTime : this.currentTime = e
        }
        tick(t, e = !1) {
            let i, {
                generator: n,
                totalDuration: r,
                mixKeyframes: s,
                mirroredGenerator: a,
                resolvedDuration: l,
                calculatedDuration: u
            } = this;
            if (null === this.startTime) return n.next(0);
            let {
                delay: h = 0,
                keyframes: c,
                repeat: d,
                repeatType: p,
                repeatDelay: f,
                type: m,
                onUpdate: v,
                finalKeyframe: y
            } = this.options;
            this.speed > 0 ? this.startTime = Math.min(this.startTime, t) : this.speed < 0 && (this.startTime = Math.min(t - r / this.speed, this.startTime)), e ? this.currentTime = t : this.updateTime(t);
            let g = this.currentTime - h * (this.playbackSpeed >= 0 ? 1 : -1),
                x = this.playbackSpeed >= 0 ? g < 0 : g > r;
            this.currentTime = Math.max(g, 0), "finished" === this.state && null === this.holdTime && (this.currentTime = r);
            let b = this.currentTime,
                w = n;
            if (d) {
                let t = Math.min(this.currentTime, r) / l,
                    e = Math.floor(t),
                    i = t % 1;
                !i && t >= 1 && (i = 1), 1 === i && e--, (e = Math.min(e, d + 1)) % 2 && ("reverse" === p ? (i = 1 - i, f && (i -= f / l)) : "mirror" === p && (w = a)), b = o(0, 1, i) * l
            }
            x ? (this.delayState.value = c[0], i = this.delayState) : i = w.next(b), s && !x && (i.value = s(i.value));
            let {
                done: T
            } = i;
            x || null === u || (T = this.playbackSpeed >= 0 ? this.currentTime >= r : this.currentTime <= 0);
            let S = null === this.holdTime && ("finished" === this.state || "running" === this.state && T);
            return S && m !== i4 && (i.value = tQ(c, this.options, y, this.speed)), v && v(i.value), S && this.finish(), i
        }
        then(t, e) {
            return this.finished.then(t, e)
        }
        get duration() {
            return this.calculatedDuration / 1e3
        }
        get iterationDuration() {
            let {
                delay: t = 0
            } = this.options || {};
            return this.duration + t / 1e3
        }
        get time() {
            return this.currentTime / 1e3
        }
        set time(t) {
            t = tW(t), this.currentTime = t, null === this.startTime || null !== this.holdTime || 0 === this.playbackSpeed ? this.holdTime = t : this.driver && (this.startTime = this.driver.now() - t / this.playbackSpeed), this.driver ? this.driver.start(!1) : (this.startTime = 0, this.state = "paused", this.holdTime = t, this.tick(t))
        }
        getGeneratorVelocity() {
            let t = this.currentTime;
            if (t <= 0) return this.options.velocity || 0;
            if (this.generator.velocity) return this.generator.velocity(t);
            let e = this.generator.next(t).value;
            return i3(t => this.generator.next(t).value, t, e)
        }
        get speed() {
            return this.playbackSpeed
        }
        set speed(t) {
            let e = this.playbackSpeed !== t;
            e && this.driver && this.updateTime(ee.now()), this.playbackSpeed = t, e && this.driver && (this.time = this.currentTime / 1e3)
        }
        play() {
            if (this.isStopped) return;
            let {
                driver: t = iX,
                startTime: e
            } = this.options;
            this.driver || (this.driver = t(t => this.tick(t))), this.options.onPlay?.();
            let i = this.driver.now();
            "finished" === this.state ? (this.updateFinished(), this.startTime = i) : null !== this.holdTime ? this.startTime = i - this.holdTime : this.startTime || (this.startTime = e ?? i), "finished" === this.state && this.speed < 0 && (this.startTime += this.calculatedDuration), this.holdTime = null, this.state = "running", this.driver.start()
        }
        pause() {
            this.state = "paused", this.updateTime(ee.now()), this.holdTime = this.currentTime
        }
        complete() {
            "running" !== this.state && this.play(), this.state = "finished", this.holdTime = null
        }
        finish() {
            this.notifyFinished(), this.teardown(), this.state = "finished", this.options.onComplete?.()
        }
        cancel() {
            this.holdTime = null, this.startTime = 0, this.tick(0), this.teardown(), this.options.onCancel?.()
        }
        teardown() {
            this.state = "idle", this.stopDriver(), this.startTime = this.holdTime = null, t0.mainThread--
        }
        stopDriver() {
            this.driver && (this.driver.stop(), this.driver = void 0)
        }
        sample(t) {
            return this.startTime = 0, this.tick(t, !0)
        }
        attachTimeline(t) {
            return this.options.allowFlatten && (this.options.type = "keyframes", this.options.ease = "linear", this.initAnimation()), this.driver?.stop(), t.observe(this)
        }
    }
    let ng = {
        anticipate: no,
        backInOut: ns,
        circInOut: nu
    };
    class nx extends t9 {
        constructor(t) {
            ! function(t) {
                "string" == typeof t.ease && t.ease in ng && (t.ease = ng[t.ease])
            }(t), nm(t), super(t), void 0 !== t.startTime && !1 !== t.autoplay && (this.startTime = t.startTime), this.options = t
        }
        updateMotionValue(t) {
            let {
                motionValue: e,
                onUpdate: i,
                onComplete: n,
                element: r,
                ...s
            } = this.options;
            if (!e) return;
            if (void 0 !== t) return void e.set(t);
            let a = new ny({
                    ...s,
                    autoplay: !1
                }),
                l = Math.max(10, ee.now() - this.startTime),
                u = o(0, 10, l - 10),
                h = a.sample(l).value,
                {
                    name: c
                } = this.options;
            r && c && tY(r, c, h), e.setWithVelocity(a.sample(Math.max(0, l - u)).value, h, u), a.stop()
        }
    }
    let nb = (t, e) => "zIndex" !== e && !!("number" == typeof t || Array.isArray(t) || "string" == typeof t && (_.test(t) || "0" === t) && !t.startsWith("url("));

    function nw(t) {
        t.duration = 0, t.type = "keyframes"
    }
    let nT = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/,
        nS = new Set(["color", "backgroundColor", "outlineColor", "fill", "stroke", "borderColor", "borderTopColor", "borderRightColor", "borderBottomColor", "borderLeftColor"]),
        nP = tX(() => Object.hasOwnProperty.call(Element.prototype, "animate"));
    class nj extends tJ {
        constructor({
            autoplay: t = !0,
            delay: e = 0,
            type: i = "keyframes",
            repeat: n = 0,
            repeatDelay: r = 0,
            repeatType: s = "loop",
            keyframes: o,
            name: a,
            motionValue: l,
            element: u,
            ...h
        }) {
            super(), this.stop = () => {
                this._animation && (this._animation.stop(), this.stopTimeline?.()), this.keyframeResolver?.cancel()
            }, this.createdAt = ee.now();
            const c = {
                    autoplay: t,
                    delay: e,
                    type: i,
                    repeat: n,
                    repeatDelay: r,
                    repeatType: s,
                    name: a,
                    motionValue: l,
                    element: u,
                    ...h
                },
                d = u?.KeyframeResolver || tN;
            this.keyframeResolver = new d(o, (t, e, i) => this.onKeyframesResolved(t, e, c, !i), a, l, u), this.keyframeResolver?.scheduleResolve()
        }
        onKeyframesResolved(t, e, i, n) {
            let r;
            this.keyframeResolver = void 0;
            let {
                name: s,
                type: o,
                velocity: a,
                delay: l,
                isHandoff: u,
                onUpdate: h
            } = i;
            this.resolvedAt = ee.now();
            let c = !0;
            ! function(t, e, i, n) {
                let r = t[0];
                if (null === r) return !1;
                if ("display" === e || "visibility" === e) return !0;
                let s = t[t.length - 1],
                    o = nb(r, e),
                    a = nb(s, e);
                return tt(o === a, `You are trying to animate ${e} from "${r}" to "${s}". "${o?s:r}" is not an animatable value.`, "value-not-animatable"), !!o && !!a && (function(t) {
                    let e = t[0];
                    if (1 === t.length) return !0;
                    for (let i = 0; i < t.length; i++)
                        if (t[i] !== e) return !0
                }(t) || ("spring" === i || t6(i)) && n)
            }(t, s, o, a) && (c = !1, (tP.instantAnimations || !l) && h?.(tQ(t, i, e)), t[0] = t[t.length - 1], nw(i), i.repeat = 0);
            let d = {
                    startTime: n ? this.resolvedAt && this.resolvedAt - this.createdAt > 40 ? this.resolvedAt : this.createdAt : void 0,
                    finalKeyframe: e,
                    ...i,
                    keyframes: t
                },
                p = c && !u && function(t) {
                    let {
                        motionValue: e,
                        name: i,
                        repeatDelay: n,
                        repeatType: r,
                        damping: s,
                        type: o,
                        keyframes: a
                    } = t;
                    if (!(e?.owner?.current instanceof HTMLElement)) return !1;
                    let {
                        onUpdate: l,
                        transformTemplate: u
                    } = e.owner.getProps();
                    return nP() && i && (t8.has(i) || nS.has(i) && function(t) {
                        for (let e = 0; e < t.length; e++)
                            if ("string" == typeof t[e] && nT.test(t[e])) return !0;
                        return !1
                    }(a)) && ("transform" !== i || !u) && !l && !n && "mirror" !== r && 0 !== s && "inertia" !== o
                }(d),
                f = d.motionValue?.owner?.current;
            if (p) try {
                r = new nx({
                    ...d,
                    element: f
                })
            } catch {
                r = new ny(d)
            } else r = new ny(d);
            r.finished.then(() => {
                this.notifyFinished()
            }).catch(tS), this.pendingTimeline && (this.stopTimeline = r.attachTimeline(this.pendingTimeline), this.pendingTimeline = void 0), this._animation = r
        }
        get finished() {
            return this._animation ? this.animation.finished : this._finished
        }
        then(t, e) {
            return this.finished.finally(t).then(() => {})
        }
        get animation() {
            return this._animation || (this.keyframeResolver?.resume(), tR = !0, tL(), tO(), tR = !1), this._animation
        }
        get duration() {
            return this.animation.duration
        }
        get iterationDuration() {
            return this.animation.iterationDuration
        }
        get time() {
            return this.animation.time
        }
        set time(t) {
            this.animation.time = t
        }
        get speed() {
            return this.animation.speed
        }
        get state() {
            return this.animation.state
        }
        set speed(t) {
            this.animation.speed = t
        }
        get startTime() {
            return this.animation.startTime
        }
        attachTimeline(t) {
            return this._animation ? this.stopTimeline = this.animation.attachTimeline(t) : this.pendingTimeline = t, () => this.stop()
        }
        play() {
            this.animation.play()
        }
        pause() {
            this.animation.pause()
        }
        complete() {
            this.animation.complete()
        }
        cancel() {
            this._animation && this.animation.cancel(), this.keyframeResolver?.cancel()
        }
    }
    let nE = {
            type: "spring",
            stiffness: 500,
            damping: 25,
            restSpeed: 10
        },
        nA = {
            type: "keyframes",
            duration: .8
        },
        nk = {
            type: "keyframes",
            ease: [.25, .1, .35, 1],
            duration: .3
        },
        nM = new Set(["when", "delay", "delayChildren", "staggerChildren", "staggerDirection", "repeat", "repeatType", "repeatDelay", "from", "elapsed"]),
        nC = (t, e, i, n = {}, r, o) => a => {
            let l = iM(n, t) || {},
                u = l.delay || n.delay || 0,
                {
                    elapsed: h = 0
                } = n;
            h -= tW(u);
            let c = {
                keyframes: Array.isArray(i) ? i : [null, i],
                ease: "easeOut",
                velocity: e.getVelocity(),
                ...l,
                delay: -h,
                onUpdate: t => {
                    e.set(t), l.onUpdate && l.onUpdate(t)
                },
                onComplete: () => {
                    a(), l.onComplete && l.onComplete()
                },
                name: t,
                motionValue: e,
                element: o ? void 0 : r
            };
            ! function(t) {
                for (let e in t)
                    if (!nM.has(e)) return !0;
                return !1
            }(l) && Object.assign(c, ((t, {
                keyframes: e
            }) => e.length > 2 ? nA : s.has(t) ? t.startsWith("scale") ? {
                type: "spring",
                stiffness: 550,
                damping: 0 === e[1] ? 2 * Math.sqrt(550) : 30,
                restSpeed: 10
            } : nE : nk)(t, c)), c.duration && (c.duration = tW(c.duration)), c.repeatDelay && (c.repeatDelay = tW(c.repeatDelay)), void 0 !== c.from && (c.keyframes[0] = c.from);
            let d = !1;
            if (!1 !== c.type && (0 !== c.duration || c.repeatDelay) || (nw(c), 0 === c.delay && (d = !0)), (tP.instantAnimations || tP.skipAnimations || r?.shouldSkipAnimations || l.skipAnimations) && (d = !0, nw(c), c.delay = 0), c.allowFlatten = !l.type && !l.ease, d && !o && void 0 !== e.get()) {
                let t = tQ(c.keyframes, l);
                if (void 0 !== t) return void tA.update(() => {
                    c.onUpdate(t), c.onComplete()
                })
            }
            return l.isSync ? new ny(c) : new nj(c)
        };

    function nV(t, e, {
        delay: i = 0,
        transitionOverride: n,
        type: r
    } = {}) {
        let {
            transition: s,
            transitionEnd: o,
            ...a
        } = e, l = t.getDefaultTransition();
        s = s ? ik(s, l) : l;
        let u = s?.reduceMotion,
            h = s?.skipAnimations;
        n && (s = n);
        let c = [],
            d = r && t.animationState && t.animationState.getState()[r],
            p = s?.path;
        for (let e in p && p.animateVisualElement(t, a, s, i, c), a) {
            let n = t.getValue(e, t.latestValues[e] ?? null),
                r = a[e];
            if (void 0 === r || d && function({
                    protectedKeys: t,
                    needsAnimating: e
                }, i) {
                    let n = t.hasOwnProperty(i) && !0 !== e[i];
                    return e[i] = !1, n
                }(d, e)) continue;
            let o = {
                delay: i,
                ...iM(s || {}, e)
            };
            h && (o.skipAnimations = !0);
            let l = n.get();
            if (void 0 !== l && !n.isAnimating() && !Array.isArray(r) && r === l && !o.velocity) {
                tA.update(() => n.set(r));
                continue
            }
            let p = !1;
            if (window.MotionHandoffAnimation) {
                let i = t.props[iw];
                if (i) {
                    let t = window.MotionHandoffAnimation(i, e, tA);
                    null !== t && (o.startTime = t, p = !0)
                }
            }
            iD(t, e);
            let f = u ?? t.shouldReduceMotion;
            n.start(nC(e, n, r, f && G.has(e) ? {
                type: !1
            } : o, t, p));
            let m = n.animation;
            m && c.push(m)
        }
        if (o) {
            let e = () => tA.update(() => {
                o && iV(t, o)
            });
            c.length ? Promise.all(c).then(e) : e()
        }
        return c
    }

    function nD(t, e, i, n = 0, r = 1) {
        let s = Array.from(t).sort((t, e) => t.sortNodePosition(e)).indexOf(e),
            o = t.size,
            a = (o - 1) * n;
        return "function" == typeof i ? i(s, o) : 1 === r ? s * n : a - s * n
    }

    function n_(t, e, i = {}) {
        let n = iA(t, e, "exit" === i.type ? t.presenceContext?.custom : void 0),
            {
                transition: r = t.getDefaultTransition() || {}
            } = n || {};
        i.transitionOverride && (r = i.transitionOverride);
        let s = n ? () => Promise.all(nV(t, n, i)) : () => Promise.resolve(),
            o = t.variantChildren && t.variantChildren.size ? (n = 0) => {
                let {
                    delayChildren: s = 0,
                    staggerChildren: o,
                    staggerDirection: a
                } = r;
                return function(t, e, i = 0, n = 0, r = 0, s = 1, o) {
                    let a = [];
                    for (let l of t.variantChildren) l.notify("AnimationStart", e), a.push(n_(l, e, {
                        ...o,
                        delay: i + ("function" == typeof n ? 0 : n) + nD(t.variantChildren, l, n, r, s)
                    }).then(() => l.notify("AnimationComplete", e)));
                    return Promise.all(a)
                }(t, e, n, s, o, a, i)
            } : () => Promise.resolve(),
            {
                when: a
            } = r;
        if (!a) return Promise.all([s(), o(i.delay)]);
        {
            let [t, e] = "beforeChildren" === a ? [s, o] : [o, s];
            return t().then(() => e())
        }
    }

    function nR(t, e, i = {}) {
        let n;
        if (t.notify("AnimationStart", e), Array.isArray(e)) n = Promise.all(e.map(e => n_(t, e, i)));
        else if ("string" == typeof e) n = n_(t, e, i);
        else {
            let r = "function" == typeof e ? iA(t, e, i.custom) : e;
            n = Promise.all(nV(t, r, i))
        }
        return n.then(() => {
            t.notify("AnimationComplete", e)
        })
    }
    let nO = ec.length;

    function nL(t, e) {
        if (!Array.isArray(e)) return !1;
        let i = e.length;
        if (i !== t.length) return !1;
        for (let n = 0; n < i; n++)
            if (e[n] !== t[n]) return !1;
        return !0
    }
    let nN = [...eh].reverse(),
        nF = eh.length;

    function nB(t = !1) {
        return {
            isActive: t,
            protectedKeys: {},
            needsAnimating: {},
            prevResolvedValues: {}
        }
    }

    function nI() {
        return {
            animate: nB(!0),
            whileInView: nB(),
            whileHover: nB(),
            whileTap: nB(),
            whileDrag: nB(),
            whileFocus: nB(),
            exit: nB()
        }
    }
    let nU = 0;

    function nW(t) {
        return [t("x"), t("y")]
    }

    function nz(t, e, i, n = {
        passive: !0
    }) {
        return t.addEventListener(e, i, n), () => t.removeEventListener(e, i)
    }
    let n$ = {
        x: !1,
        y: !1
    };

    function nH(t) {
        return t.max - t.min
    }

    function nY(t, e, i, n = .5) {
        t.origin = n, t.originPoint = eF(e.min, e.max, t.origin), t.scale = nH(i) / nH(e), t.translate = eF(i.min, i.max, t.origin) - t.originPoint, (t.scale >= .9999 && t.scale <= 1.0001 || isNaN(t.scale)) && (t.scale = 1), (t.translate >= -.01 && t.translate <= .01 || isNaN(t.translate)) && (t.translate = 0)
    }

    function nX(t, e, i, n) {
        nY(t.x, e.x, i.x, n ? n.originX : void 0), nY(t.y, e.y, i.y, n ? n.originY : void 0)
    }

    function nG(t, e, i, n = 0) {
        t.min = (n ? eF(i.min, i.max, n) : i.min) + e.min, t.max = t.min + nH(e)
    }

    function nq(t, e, i, n = 0) {
        let r = n ? eF(i.min, i.max, n) : i.min;
        t.min = e.min - r, t.max = t.min + nH(e)
    }

    function nK(t, e, i, n) {
        nq(t.x, e.x, i.x, n?.x), nq(t.y, e.y, i.y, n?.y)
    }
    let nZ = t => "object" == typeof t && null !== t;

    function nQ(t) {
        return nZ(t) && "ownerSVGElement" in t
    }

    function nJ(t, e, i) {
        if (null == t) return [];
        if (t instanceof EventTarget) return [t];
        if ("string" == typeof t) {
            let n = document;
            e && (n = e.current);
            let r = i?.[t] ?? n.querySelectorAll(t);
            return r ? Array.from(r) : []
        }
        return Array.from(t).filter(t => null != t)
    }
    t.s(["resolveElements", 0, nJ], 49652);
    let n0 = new WeakMap,
        n1 = (t, e, i) => (n, r) => r && r[0] ? r[0][t + "Size"] : nQ(n) && "getBBox" in n ? n.getBBox()[e] : n[i],
        n5 = n1("inline", "width", "offsetWidth"),
        n2 = n1("block", "height", "offsetHeight");

    function n3({
        target: t,
        borderBoxSize: e
    }) {
        n0.get(t)?.forEach(i => {
            i(t, {
                get width() {
                    return n5(t, e)
                },
                get height() {
                    return n2(t, e)
                }
            })
        })
    }

    function n4(t) {
        t.forEach(n3)
    }
    let n6 = new Set;

    function n9(t, e) {
        let r;
        return "function" == typeof t ? (n6.add(t), n || (n = () => {
            let t = {
                get width() {
                    return window.innerWidth
                },
                get height() {
                    return window.innerHeight
                }
            };
            n6.forEach(e => e(t))
        }, window.addEventListener("resize", n)), () => {
            n6.delete(t), n6.size || "function" != typeof n || (window.removeEventListener("resize", n), n = void 0)
        }) : (!i && "u" > typeof ResizeObserver && (i = new ResizeObserver(n4)), (r = nJ(t)).forEach(t => {
            let n = n0.get(t);
            n || (n = new Set, n0.set(t, n)), n.add(e), i?.observe(t)
        }), () => {
            r.forEach(t => {
                let n = n0.get(t);
                n?.delete(e), n?.size || i?.unobserve(t)
            })
        })
    }
    let n8 = new Set(["BUTTON", "INPUT", "SELECT", "TEXTAREA", "A"]),
        n7 = new Set(["INPUT", "SELECT", "TEXTAREA"]),
        rt = t => "mouse" === t.pointerType ? "number" != typeof t.button || t.button <= 0 : !1 !== t.isPrimary;

    function re(t) {
        return {
            point: {
                x: t.pageX,
                y: t.pageY
            }
        }
    }

    function ri(t, e, i, n) {
        return nz(t, e, t => rt(t) && i(t, re(t)), n)
    }
    let rn = ({
            current: t
        }) => t ? t.ownerDocument.defaultView : null,
        rr = (t, e) => Math.abs(t - e),
        rs = new Set(["auto", "scroll"]);
    class ro {
        constructor(t, e, {
            transformPagePoint: i,
            contextWindow: n = window,
            dragSnapToOrigin: r = !1,
            distanceThreshold: s = 3,
            element: o
        } = {}) {
            if (this.startEvent = null, this.lastMoveEvent = null, this.lastMoveEventInfo = null, this.lastRawMoveEventInfo = null, this.handlers = {}, this.contextWindow = window, this.scrollPositions = new Map, this.removeScrollListeners = null, this.onElementScroll = t => {
                    this.handleScroll(t.target)
                }, this.onWindowScroll = () => {
                    this.handleScroll(window)
                }, this.updatePoint = () => {
                    var t, e;
                    if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
                    this.lastRawMoveEventInfo && (this.lastMoveEventInfo = ra(this.lastRawMoveEventInfo, this.transformPagePoint));
                    let i = ru(this.lastMoveEventInfo, this.history),
                        n = null !== this.startEvent,
                        r = (t = i.offset, e = {
                            x: 0,
                            y: 0
                        }, Math.sqrt(rr(t.x, e.x) ** 2 + rr(t.y, e.y) ** 2) >= this.distanceThreshold);
                    if (!n && !r) return;
                    let {
                        point: s
                    } = i, {
                        timestamp: o
                    } = tM;
                    this.history.push({
                        ...s,
                        timestamp: o
                    });
                    let {
                        onStart: a,
                        onMove: l
                    } = this.handlers;
                    n || (a && a(this.lastMoveEvent, i), this.startEvent = this.lastMoveEvent), l && l(this.lastMoveEvent, i)
                }, this.handlePointerMove = (t, e) => {
                    this.lastMoveEvent = t, this.lastRawMoveEventInfo = e, this.lastMoveEventInfo = ra(e, this.transformPagePoint), tA.update(this.updatePoint, !0)
                }, this.handlePointerUp = (t, e) => {
                    this.end();
                    let {
                        onEnd: i,
                        onSessionEnd: n,
                        resumeAnimation: r
                    } = this.handlers;
                    if ((this.dragSnapToOrigin || !this.startEvent) && r && r(), !(this.lastMoveEvent && this.lastMoveEventInfo)) return;
                    let s = ru("pointercancel" === t.type ? this.lastMoveEventInfo : ra(e, this.transformPagePoint), this.history);
                    this.startEvent && i && i(t, s), n && n(t, s)
                }, !rt(t)) return;
            this.dragSnapToOrigin = r, this.handlers = e, this.transformPagePoint = i, this.distanceThreshold = s, this.contextWindow = n || window;
            const a = ra(re(t), this.transformPagePoint),
                {
                    point: l
                } = a,
                {
                    timestamp: u
                } = tM;
            this.history = [{
                ...l,
                timestamp: u
            }];
            const {
                onSessionStart: h
            } = e;
            h && h(t, ru(a, this.history)), this.removeListeners = i_(ri(this.contextWindow, "pointermove", this.handlePointerMove), ri(this.contextWindow, "pointerup", this.handlePointerUp), ri(this.contextWindow, "pointercancel", this.handlePointerUp)), o && this.startScrollTracking(o)
        }
        startScrollTracking(t) {
            let e = t.parentElement;
            for (; e;) {
                let t = getComputedStyle(e);
                (rs.has(t.overflowX) || rs.has(t.overflowY)) && this.scrollPositions.set(e, {
                    x: e.scrollLeft,
                    y: e.scrollTop
                }), e = e.parentElement
            }
            this.scrollPositions.set(window, {
                x: window.scrollX,
                y: window.scrollY
            }), window.addEventListener("scroll", this.onElementScroll, {
                capture: !0
            }), window.addEventListener("scroll", this.onWindowScroll), this.removeScrollListeners = () => {
                window.removeEventListener("scroll", this.onElementScroll, {
                    capture: !0
                }), window.removeEventListener("scroll", this.onWindowScroll)
            }
        }
        handleScroll(t) {
            let e = this.scrollPositions.get(t);
            if (!e) return;
            let i = t === window,
                n = i ? {
                    x: window.scrollX,
                    y: window.scrollY
                } : {
                    x: t.scrollLeft,
                    y: t.scrollTop
                },
                r = {
                    x: n.x - e.x,
                    y: n.y - e.y
                };
            (0 !== r.x || 0 !== r.y) && (i ? this.lastMoveEventInfo && (this.lastMoveEventInfo.point.x += r.x, this.lastMoveEventInfo.point.y += r.y) : this.history.length > 0 && (this.history[0].x -= r.x, this.history[0].y -= r.y), this.scrollPositions.set(t, n), tA.update(this.updatePoint, !0))
        }
        updateHandlers(t) {
            this.handlers = t
        }
        end() {
            this.removeListeners && this.removeListeners(), this.removeScrollListeners && this.removeScrollListeners(), this.scrollPositions.clear(), tk(this.updatePoint)
        }
    }

    function ra(t, e) {
        return e ? {
            point: e(t.point)
        } : t
    }

    function rl(t, e) {
        return {
            x: t.x - e.x,
            y: t.y - e.y
        }
    }

    function ru({
        point: t
    }, e) {
        return {
            point: t,
            delta: rl(t, rh(e)),
            offset: rl(t, e[0]),
            velocity: function(t) {
                if (t.length < 2) return {
                    x: 0,
                    y: 0
                };
                let e = t.length - 1,
                    i = null,
                    n = rh(t);
                for (; e >= 0 && (i = t[e], !(n.timestamp - i.timestamp > tW(.1)));) e--;
                if (!i) return {
                    x: 0,
                    y: 0
                };
                i === t[0] && t.length > 2 && n.timestamp - i.timestamp > 2 * tW(.1) && (i = t[1]);
                let r = (n.timestamp - i.timestamp) / 1e3;
                if (0 === r) return {
                    x: 0,
                    y: 0
                };
                let s = {
                    x: (n.x - i.x) / r,
                    y: (n.y - i.y) / r
                };
                return s.x === 1 / 0 && (s.x = 0), s.y === 1 / 0 && (s.y = 0), s
            }(e)
        }
    }

    function rh(t) {
        return t[t.length - 1]
    }

    function rc(t, e, i) {
        return {
            min: void 0 !== e ? t.min + e : void 0,
            max: void 0 !== i ? t.max + i - (t.max - t.min) : void 0
        }
    }

    function rd(t, e) {
        let i = e.min - t.min,
            n = e.max - t.max;
        return e.max - e.min < t.max - t.min && ([i, n] = [n, i]), {
            min: i,
            max: n
        }
    }

    function rp(t, e, i) {
        return {
            min: rf(t, e),
            max: rf(t, i)
        }
    }

    function rf(t, e) {
        return "number" == typeof t ? t : t[e] || 0
    }
    let rm = new WeakMap;
    class rv {
        constructor(t) {
            this.openDragLock = null, this.isDragging = !1, this.currentDirection = null, this.originPoint = {
                x: 0,
                y: 0
            }, this.constraints = !1, this.hasMutatedConstraints = !1, this.elastic = Y(), this.latestPointerEvent = null, this.latestPanInfo = null, this.visualElement = t
        }
        start(t, {
            snapToCursor: e = !1,
            distanceThreshold: i
        } = {}) {
            let {
                presenceContext: n
            } = this.visualElement;
            if (n && !1 === n.isPresent) return;
            let r = t => {
                    e && this.snapToCursor(re(t).point), this.stopAnimation()
                },
                s = (t, e) => {
                    let {
                        drag: i,
                        dragPropagation: n,
                        onDragStart: r
                    } = this.getProps();
                    if (i && !n && (this.openDragLock && this.openDragLock(), this.openDragLock = function(t) {
                            if ("x" === t || "y" === t)
                                if (n$[t]) return null;
                                else return n$[t] = !0, () => {
                                    n$[t] = !1
                                };
                            return n$.x || n$.y ? null : (n$.x = n$.y = !0, () => {
                                n$.x = n$.y = !1
                            })
                        }(i), !this.openDragLock)) return;
                    this.latestPointerEvent = t, this.latestPanInfo = e, this.isDragging = !0, this.currentDirection = null, this.resolveConstraints(), this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = !0, this.visualElement.projection.target = void 0), nW(t => {
                        let e = this.getAxisMotionValue(t).get() || 0;
                        if (b.test(e)) {
                            let {
                                projection: i
                            } = this.visualElement;
                            if (i && i.layout) {
                                let n = i.layout.layoutBox[t];
                                n && (e = nH(n) * (parseFloat(e) / 100))
                            }
                        }
                        this.originPoint[t] = e
                    }), r && tA.update(() => r(t, e), !1, !0), iD(this.visualElement, "transform");
                    let {
                        animationState: s
                    } = this.visualElement;
                    s && s.setActive("whileDrag", !0)
                },
                o = (t, e) => {
                    this.latestPointerEvent = t, this.latestPanInfo = e;
                    let {
                        dragPropagation: i,
                        dragDirectionLock: n,
                        onDirectionLock: r,
                        onDrag: s
                    } = this.getProps();
                    if (!i && !this.openDragLock) return;
                    let {
                        offset: o
                    } = e;
                    if (n && null === this.currentDirection) {
                        this.currentDirection = function(t, e = 10) {
                            let i = null;
                            return Math.abs(t.y) > e ? i = "y" : Math.abs(t.x) > e && (i = "x"), i
                        }(o), null !== this.currentDirection && r && r(this.currentDirection);
                        return
                    }
                    this.updateAxis("x", e.point, o), this.updateAxis("y", e.point, o), this.visualElement.render(), s && tA.update(() => s(t, e), !1, !0)
                },
                a = (t, e) => {
                    this.latestPointerEvent = t, this.latestPanInfo = e, this.stop(t, e), this.latestPointerEvent = null, this.latestPanInfo = null
                },
                l = () => {
                    let {
                        dragSnapToOrigin: t
                    } = this.getProps();
                    (t || this.constraints) && this.startAnimation({
                        x: 0,
                        y: 0
                    })
                },
                {
                    dragSnapToOrigin: u
                } = this.getProps();
            this.panSession = new ro(t, {
                onSessionStart: r,
                onStart: s,
                onMove: o,
                onSessionEnd: a,
                resumeAnimation: l
            }, {
                transformPagePoint: this.visualElement.getTransformPagePoint(),
                dragSnapToOrigin: u,
                distanceThreshold: i,
                contextWindow: rn(this.visualElement),
                element: this.visualElement.current
            })
        }
        stop(t, e) {
            let i = t || this.latestPointerEvent,
                n = e || this.latestPanInfo,
                r = this.isDragging;
            if (this.cancel(), !r || !n || !i) return;
            let {
                velocity: s
            } = n;
            this.startAnimation(s);
            let {
                onDragEnd: o
            } = this.getProps();
            o && tA.postRender(() => o(i, n))
        }
        cancel() {
            this.isDragging = !1;
            let {
                projection: t,
                animationState: e
            } = this.visualElement;
            t && (t.isAnimationBlocked = !1), this.endPanSession();
            let {
                dragPropagation: i
            } = this.getProps();
            !i && this.openDragLock && (this.openDragLock(), this.openDragLock = null), e && e.setActive("whileDrag", !1)
        }
        endPanSession() {
            this.panSession && this.panSession.end(), this.panSession = void 0
        }
        updateAxis(t, e, i) {
            let {
                drag: n
            } = this.getProps();
            if (!i || !rg(t, n, this.currentDirection)) return;
            let r = this.getAxisMotionValue(t),
                s = this.originPoint[t] + i[t];
            this.constraints && this.constraints[t] && (s = function(t, {
                min: e,
                max: i
            }, n) {
                return void 0 !== e && t < e ? t = n ? eF(e, t, n.min) : Math.max(t, e) : void 0 !== i && t > i && (t = n ? eF(i, t, n.max) : Math.min(t, i)), t
            }(s, this.constraints[t], this.elastic[t])), r.set(s)
        }
        resolveConstraints() {
            let {
                dragConstraints: t,
                dragElastic: e
            } = this.getProps(), i = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(!1) : this.visualElement.projection?.layout, n = this.constraints;
            t && iS(t) ? this.constraints || (this.constraints = this.resolveRefConstraints()) : t && i ? this.constraints = function(t, {
                top: e,
                left: i,
                bottom: n,
                right: r
            }) {
                return {
                    x: rc(t.x, i, r),
                    y: rc(t.y, e, n)
                }
            }(i.layoutBox, t) : this.constraints = !1, this.elastic = function(t = .35) {
                return !1 === t ? t = 0 : !0 === t && (t = .35), {
                    x: rp(t, "left", "right"),
                    y: rp(t, "top", "bottom")
                }
            }(e), n !== this.constraints && !iS(t) && i && this.constraints && !this.hasMutatedConstraints && nW(t => {
                var e, n;
                let r;
                !1 !== this.constraints && this.getAxisMotionValue(t) && (this.constraints[t] = (e = i.layoutBox[t], n = this.constraints[t], r = {}, void 0 !== n.min && (r.min = n.min - e.min), void 0 !== n.max && (r.max = n.max - e.min), r))
            })
        }
        resolveRefConstraints() {
            var t;
            let {
                dragConstraints: e,
                onMeasureDragConstraints: i
            } = this.getProps();
            if (!e || !iS(e)) return !1;
            let n = e.current;
            te(null !== n, "If `dragConstraints` is set as a React ref, that ref must be passed to another component's `ref` prop.", "drag-constraints-ref");
            let {
                projection: r
            } = this.visualElement;
            if (!r || !r.layout) return !1;
            r.root && (r.root.scroll = void 0, r.root.updateScroll());
            let s = function(t, e, i) {
                    let n = e5(t, i),
                        {
                            scroll: r
                        } = e;
                    return r && (eQ(n.x, r.offset.x), eQ(n.y, r.offset.y)), n
                }(n, r.root, this.visualElement.getTransformPagePoint()),
                o = (t = r.layout.layoutBox, {
                    x: rd(t.x, s.x),
                    y: rd(t.y, s.y)
                });
            if (i) {
                let t = i(function({
                    x: t,
                    y: e
                }) {
                    return {
                        top: e.min,
                        right: t.max,
                        bottom: e.max,
                        left: t.min
                    }
                }(o));
                this.hasMutatedConstraints = !!t, t && (o = e$(t))
            }
            return o
        }
        startAnimation(t) {
            let {
                drag: e,
                dragMomentum: i,
                dragElastic: n,
                dragTransition: r,
                dragSnapToOrigin: s,
                onDragTransitionEnd: o
            } = this.getProps(), a = this.constraints || {};
            return Promise.all(nW(o => {
                if (!rg(o, e, this.currentDirection)) return;
                let l = a && a[o] || {};
                (!0 === s || s === o) && (l = {
                    min: 0,
                    max: 0
                });
                let u = {
                    type: "inertia",
                    velocity: i ? t[o] : 0,
                    bounceStiffness: n ? 200 : 1e6,
                    bounceDamping: n ? 40 : 1e7,
                    timeConstant: 750,
                    restDelta: 1,
                    restSpeed: 10,
                    ...r,
                    ...l
                };
                return this.startAxisValueAnimation(o, u)
            })).then(o)
        }
        startAxisValueAnimation(t, e) {
            let i = this.getAxisMotionValue(t);
            return iD(this.visualElement, t), i.start(nC(t, i, 0, e, this.visualElement, !1))
        }
        stopAnimation() {
            nW(t => this.getAxisMotionValue(t).stop())
        }
        getAxisMotionValue(t) {
            let e = `_drag${t.toUpperCase()}`;
            return this.visualElement.getProps()[e] || this.visualElement.getValue(t, this.visualElement.latestValues[t] ?? 0)
        }
        snapToCursor(t) {
            nW(e => {
                let {
                    drag: i
                } = this.getProps();
                if (!rg(e, i, this.currentDirection)) return;
                let {
                    projection: n
                } = this.visualElement, r = this.getAxisMotionValue(e);
                if (n && n.layout) {
                    let {
                        min: i,
                        max: s
                    } = n.layout.layoutBox[e], o = r.get() || 0;
                    r.set(t[e] - eF(i, s, .5) + o)
                }
            })
        }
        scalePositionWithinConstraints() {
            if (!this.visualElement.current) return;
            let {
                drag: t,
                dragConstraints: e
            } = this.getProps(), {
                projection: i
            } = this.visualElement;
            if (!iS(e) || !i || !this.constraints) return;
            this.stopAnimation();
            let n = {
                x: 0,
                y: 0
            };
            nW(t => {
                let e = this.getAxisMotionValue(t);
                if (e && !1 !== this.constraints) {
                    var i, r;
                    let s, a, l, u = e.get();
                    n[t] = (i = {
                        min: u,
                        max: u
                    }, r = this.constraints[t], s = .5, a = nH(i), (l = nH(r)) > a ? s = nd(r.min, r.max - a, i.min) : a > l && (s = nd(i.min, i.max - l, r.min)), o(0, 1, s))
                }
            });
            let {
                transformTemplate: r
            } = this.visualElement.getProps();
            this.visualElement.current.style.transform = r ? r({}, "") : "none", i.root && i.root.updateScroll(), i.updateLayout(), this.constraints = !1, this.resolveConstraints(), nW(e => {
                if (!rg(e, t, null)) return;
                let i = this.getAxisMotionValue(e),
                    {
                        min: r,
                        max: s
                    } = this.constraints[e];
                i.set(eF(r, s, n[e]))
            }), this.visualElement.render()
        }
        addListeners() {
            let t;
            if (!this.visualElement.current) return;
            rm.set(this.visualElement, this);
            let e = this.visualElement.current,
                i = ri(e, "pointerdown", t => {
                    let {
                        drag: i,
                        dragListener: n = !0
                    } = this.getProps(), r = t.target, s = r !== e && (n7.has(r.tagName) || !0 === r.isContentEditable);
                    i && n && !s && this.start(t)
                }),
                n = () => {
                    var i, n, r;
                    let s, o, {
                        dragConstraints: a
                    } = this.getProps();
                    iS(a) && a.current && (this.constraints = this.resolveRefConstraints(), t || (i = e, n = a.current, s = n9(i, ry(r = () => this.scalePositionWithinConstraints())), o = n9(n, ry(r)), t = () => {
                        s(), o()
                    }))
                },
                {
                    projection: r
                } = this.visualElement,
                s = r.addEventListener("measure", n);
            r && !r.layout && (r.root && r.root.updateScroll(), r.updateLayout()), tA.read(n);
            let o = nz(window, "resize", () => this.scalePositionWithinConstraints()),
                a = r.addEventListener("didUpdate", ({
                    delta: t,
                    hasLayoutChanged: e
                }) => {
                    this.isDragging && e && (nW(e => {
                        let i = this.getAxisMotionValue(e);
                        i && (this.originPoint[e] += t[e].translate, i.set(i.get() + t[e].translate))
                    }), this.visualElement.render())
                });
            return () => {
                o(), i(), s(), a && a(), t && t()
            }
        }
        getProps() {
            let t = this.visualElement.getProps(),
                {
                    drag: e = !1,
                    dragDirectionLock: i = !1,
                    dragPropagation: n = !1,
                    dragConstraints: r = !1,
                    dragElastic: s = .35,
                    dragMomentum: o = !0
                } = t;
            return {
                ...t,
                drag: e,
                dragDirectionLock: i,
                dragPropagation: n,
                dragConstraints: r,
                dragElastic: s,
                dragMomentum: o
            }
        }
    }

    function ry(t) {
        let e = !0;
        return () => {
            if (e) {
                e = !1;
                return
            }
            t()
        }
    }

    function rg(t, e, i) {
        return (!0 === e || e === t) && (null === i || i === t)
    }
    let rx = t => (e, i) => {
            t && tA.update(() => t(e, i), !1, !0)
        },
        rb = {
            hasAnimatedSinceResize: !0,
            hasEverUpdated: !1
        };
    var rw = e3;
    let rT = !1;
    class rS extends rw.Component {
        componentDidMount() {
            let {
                visualElement: t,
                layoutGroup: e,
                switchLayoutGroup: i,
                layoutId: n
            } = this.props, {
                projection: r
            } = t;
            r && (e.group && e.group.add(r), i && i.register && n && i.register(r), rT && r.root.didUpdate(), r.addEventListener("animationComplete", () => {
                this.safeToRemove()
            }), r.setOptions({
                ...r.options,
                layoutDependency: this.props.layoutDependency,
                onExitComplete: () => this.safeToRemove()
            })), rb.hasEverUpdated = !0
        }
        getSnapshotBeforeUpdate(t) {
            let {
                layoutDependency: e,
                visualElement: i,
                drag: n,
                isPresent: r
            } = this.props, {
                projection: s
            } = i;
            return s && (s.isPresent = r, t.layoutDependency !== e && s.setOptions({
                ...s.options,
                layoutDependency: e
            }), rT = !0, n || t.layoutDependency !== e || void 0 === e || t.isPresent !== r ? s.willUpdate() : this.safeToRemove(), t.isPresent !== r && (r ? s.promote() : s.relegate() || tA.postRender(() => {
                let t = s.getStack();
                t && t.members.length || this.safeToRemove()
            }))), null
        }
        componentDidUpdate() {
            let {
                visualElement: t,
                layoutAnchor: e
            } = this.props, {
                projection: i
            } = t;
            i && (i.options.layoutAnchor = e, i.root.didUpdate(), t7.postRender(() => {
                !i.currentAnimation && i.isLead() && this.safeToRemove()
            }))
        }
        componentWillUnmount() {
            let {
                visualElement: t,
                layoutGroup: e,
                switchLayoutGroup: i
            } = this.props, {
                projection: n
            } = t;
            rT = !0, n && (n.scheduleCheckAfterUnmount(), e && e.group && e.group.remove(n), i && i.deregister && i.deregister(n))
        }
        safeToRemove() {
            let {
                safeToRemove: t
            } = this.props;
            t && t()
        }
        render() {
            return null
        }
    }

    function rP(t) {
        let [e, i] = function(t = !0) {
            let e = (0, e3.useContext)(ic);
            if (null === e) return [!0, null];
            let {
                isPresent: i,
                onExitComplete: n,
                register: r
            } = e, s = (0, e3.useId)();
            (0, e3.useEffect)(() => {
                if (t) return r(s)
            }, [t]);
            let o = (0, e3.useCallback)(() => t && n && n(s), [s, n, t]);
            return !i && n ? [!1, o] : [!0]
        }(), n = (0, rw.useContext)(e8);
        return (0, e9.jsx)(rS, {
            ...t,
            layoutGroup: n,
            switchLayoutGroup: (0, rw.useContext)(iT),
            isPresent: e,
            safeToRemove: i
        })
    }
    let rj = ["borderTopLeftRadius", "borderTopRightRadius", "borderBottomLeftRadius", "borderBottomRightRadius"],
        rE = rj.length,
        rA = t => "string" == typeof t ? parseFloat(t) : t,
        rk = t => "number" == typeof t || w.test(t);

    function rM(t, e) {
        return void 0 !== t[e] ? t[e] : t.borderRadius
    }
    let rC = rD(0, .5, nl),
        rV = rD(.5, .95, tS);

    function rD(t, e, i) {
        return n => n < t ? 0 : n > e ? 1 : i(nd(t, e, n))
    }

    function r_(t, e) {
        t.min = e.min, t.max = e.max
    }

    function rR(t, e) {
        r_(t.x, e.x), r_(t.y, e.y)
    }

    function rO(t, e) {
        t.translate = e.translate, t.scale = e.scale, t.originPoint = e.originPoint, t.origin = e.origin
    }

    function rL(t, e, i, n, r) {
        return t -= e, t = n + 1 / i * (t - n), void 0 !== r && (t = n + 1 / r * (t - n)), t
    }

    function rN(t, e, [i, n, r], s, o) {
        ! function(t, e = 0, i = 1, n = .5, r, s = t, o = t) {
            if (b.test(e) && (e = parseFloat(e), e = eF(o.min, o.max, e / 100) - o.min), "number" != typeof e) return;
            let a = eF(s.min, s.max, n);
            t === s && (a -= e), t.min = rL(t.min, e, i, a, r), t.max = rL(t.max, e, i, a, r)
        }(t, e[i], e[n], e[r], e.scale, s, o)
    }
    let rF = ["x", "scaleX", "originX"],
        rB = ["y", "scaleY", "originY"];

    function rI(t, e, i, n) {
        rN(t.x, e, rF, i ? i.x : void 0, n ? n.x : void 0), rN(t.y, e, rB, i ? i.y : void 0, n ? n.y : void 0)
    }

    function rU(t) {
        return 0 === t.translate && 1 === t.scale
    }

    function rW(t) {
        return rU(t.x) && rU(t.y)
    }

    function rz(t, e) {
        return t.min === e.min && t.max === e.max
    }

    function r$(t, e) {
        return Math.round(t.min) === Math.round(e.min) && Math.round(t.max) === Math.round(e.max)
    }

    function rH(t, e) {
        return r$(t.x, e.x) && r$(t.y, e.y)
    }

    function rY(t) {
        return nH(t.x) / nH(t.y)
    }

    function rX(t, e) {
        return t.translate === e.translate && t.scale === e.scale && t.originPoint === e.originPoint
    }
    class rG {
        constructor() {
            this.members = []
        }
        add(t) {
            tz(this.members, t);
            for (let e = this.members.length - 1; e >= 0; e--) {
                let i = this.members[e];
                if (i === t || i === this.lead || i === this.prevLead) continue;
                let n = i.instance;
                n && !1 !== n.isConnected || i.snapshot || (t$(this.members, i), i.unmount())
            }
            t.scheduleRender()
        }
        remove(t) {
            if (t$(this.members, t), t === this.prevLead && (this.prevLead = void 0), t === this.lead) {
                let t = this.members[this.members.length - 1];
                t && this.promote(t)
            }
        }
        relegate(t) {
            for (let e = this.members.indexOf(t) - 1; e >= 0; e--) {
                let t = this.members[e];
                if (!1 !== t.isPresent && t.instance?.isConnected !== !1) return this.promote(t), !0
            }
            return !1
        }
        promote(t, e) {
            let i = this.lead;
            if (t !== i && (this.prevLead = i, this.lead = t, t.show(), i)) {
                i.updateSnapshot(), t.scheduleRender();
                let {
                    layoutDependency: n
                } = i.options, {
                    layoutDependency: r
                } = t.options;
                (void 0 === n || n !== r) && (t.resumeFrom = i, e && (i.preserveOpacity = !0), i.snapshot && (t.snapshot = i.snapshot, t.snapshot.latestValues = i.animationValues || i.latestValues), t.root?.isUpdating && (t.isLayoutDirty = !0)), !1 === t.options.crossfade && i.hide()
            }
        }
        exitAnimationComplete() {
            this.members.forEach(t => {
                t.options.onExitComplete?.(), t.resumingFrom?.options.onExitComplete?.()
            })
        }
        scheduleRender() {
            this.members.forEach(t => t.instance && t.scheduleRender(!1))
        }
        removeLeadSnapshot() {
            this.lead?.snapshot && (this.lead.snapshot = void 0)
        }
    }
    let rq = (t, e) => t.depth - e.depth;
    class rK {
        constructor() {
            this.children = [], this.isDirty = !1
        }
        add(t) {
            tz(this.children, t), this.isDirty = !0
        }
        remove(t) {
            t$(this.children, t), this.isDirty = !0
        }
        forEach(t) {
            this.isDirty && this.children.sort(rq), this.isDirty = !1, this.children.forEach(t)
        }
    }
    let rZ = ["", "X", "Y", "Z"],
        rQ = 0;

    function rJ(t, e, i, n) {
        let {
            latestValues: r
        } = e;
        r[t] && (i[t] = r[t], e.setStaticValue(t, 0), n && (n[t] = 0))
    }

    function r0({
        attachResizeListener: t,
        defaultParent: e,
        measureScroll: i,
        checkIsScrollRoot: n,
        resetTransform: r
    }) {
        return class {
            constructor(t = {}, i = e?.()) {
                this.id = rQ++, this.animationId = 0, this.animationCommitId = 0, this.children = new Set, this.options = {}, this.isTreeAnimating = !1, this.isAnimationBlocked = !1, this.isLayoutDirty = !1, this.isProjectionDirty = !1, this.isSharedProjectionDirty = !1, this.isTransformDirty = !1, this.updateManuallyBlocked = !1, this.updateBlockedByResize = !1, this.isUpdating = !1, this.isSVG = !1, this.needsReset = !1, this.shouldResetTransform = !1, this.hasCheckedOptimisedAppear = !1, this.treeScale = {
                    x: 1,
                    y: 1
                }, this.eventHandlers = new Map, this.hasTreeAnimated = !1, this.layoutVersion = 0, this.updateScheduled = !1, this.scheduleUpdate = () => this.update(), this.projectionUpdateScheduled = !1, this.checkUpdateFailed = () => {
                    this.isUpdating && (this.isUpdating = !1, this.clearAllSnapshots())
                }, this.updateProjection = () => {
                    this.projectionUpdateScheduled = !1, this.nodes.forEach(r2), this.nodes.forEach(si), this.nodes.forEach(sn), this.nodes.forEach(r3)
                }, this.resolvedRelativeTargetAt = 0, this.linkedParentVersion = 0, this.hasProjected = !1, this.isVisible = !0, this.animationProgress = 0, this.sharedNodes = new Map, this.latestValues = t, this.root = i ? i.root || i : this, this.path = i ? [...i.path, i] : [], this.parent = i, this.depth = i ? i.depth + 1 : 0;
                for (let t = 0; t < this.path.length; t++) this.path[t].shouldResetTransform = !0;
                this.root === this && (this.nodes = new rK)
            }
            addEventListener(t, e) {
                return this.eventHandlers.has(t) || this.eventHandlers.set(t, new tH), this.eventHandlers.get(t).add(e)
            }
            notifyListeners(t, ...e) {
                let i = this.eventHandlers.get(t);
                i && i.notify(...e)
            }
            hasListeners(t) {
                return this.eventHandlers.has(t)
            }
            mount(e) {
                if (this.instance) return;
                this.isSVG = nQ(e) && !(nQ(e) && "svg" === e.tagName), this.instance = e;
                let {
                    layoutId: i,
                    layout: n,
                    visualElement: r
                } = this.options;
                if (r && !r.current && r.mount(e), this.root.nodes.add(this), this.parent && this.parent.children.add(this), this.root.hasTreeAnimated && (n || i) && (this.isLayoutDirty = !0), t) {
                    let i, n = 0,
                        r = () => this.root.updateBlockedByResize = !1;
                    tA.read(() => {
                        n = window.innerWidth
                    }), t(e, () => {
                        let t = window.innerWidth;
                        if (t !== n) {
                            let e, s;
                            n = t, this.root.updateBlockedByResize = !0, i && i(), e = ee.now(), s = ({
                                timestamp: t
                            }) => {
                                let i = t - e;
                                i >= 250 && (tk(s), r(i - 250))
                            }, tA.setup(s, !0), i = () => tk(s), rb.hasAnimatedSinceResize && (rb.hasAnimatedSinceResize = !1, this.nodes.forEach(se))
                        }
                    })
                }
                i && this.root.registerSharedNode(i, this), !1 !== this.options.animate && r && (i || n) && this.addEventListener("didUpdate", ({
                    delta: t,
                    hasLayoutChanged: e,
                    hasRelativeLayoutChanged: i,
                    layout: n
                }) => {
                    if (this.isTreeAnimationBlocked()) {
                        this.target = void 0, this.relativeTarget = void 0;
                        return
                    }
                    let s = this.options.transition || r.getDefaultTransition() || su,
                        {
                            onLayoutAnimationStart: o,
                            onLayoutAnimationComplete: a
                        } = r.getProps(),
                        l = !this.targetLayout || !rH(this.targetLayout, n),
                        u = !e && i;
                    if (this.options.layoutRoot || this.resumeFrom || u || e && (l || !this.currentAnimation)) {
                        this.resumeFrom && (this.resumingFrom = this.resumeFrom, this.resumingFrom.resumingFrom = void 0);
                        let e = {
                            ...iM(s, "layout"),
                            onPlay: o,
                            onComplete: a
                        };
                        (r.shouldReduceMotion || this.options.layoutRoot) && (e.delay = 0, e.type = !1), this.startAnimation(e), this.setAnimationOrigin(t, u, e.path)
                    } else e || se(this), this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
                    this.targetLayout = n
                })
            }
            unmount() {
                this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this);
                let t = this.getStack();
                t && t.remove(this), this.parent && this.parent.children.delete(this), this.instance = void 0, this.eventHandlers.clear(), tk(this.updateProjection)
            }
            blockUpdate() {
                this.updateManuallyBlocked = !0
            }
            unblockUpdate() {
                this.updateManuallyBlocked = !1
            }
            isUpdateBlocked() {
                return this.updateManuallyBlocked || this.updateBlockedByResize
            }
            isTreeAnimationBlocked() {
                return this.isAnimationBlocked || this.parent && this.parent.isTreeAnimationBlocked() || !1
            }
            startUpdate() {
                !this.isUpdateBlocked() && (this.isUpdating = !0, this.nodes && this.nodes.forEach(sr), this.animationId++)
            }
            getTransformTemplate() {
                let {
                    visualElement: t
                } = this.options;
                return t && t.getProps().transformTemplate
            }
            willUpdate(t = !0) {
                if (this.root.hasTreeAnimated = !0, this.root.isUpdateBlocked()) {
                    this.options.onExitComplete && this.options.onExitComplete();
                    return
                }
                if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && function t(e) {
                        if (e.hasCheckedOptimisedAppear = !0, e.root === e) return;
                        let {
                            visualElement: i
                        } = e.options;
                        if (!i) return;
                        let n = i.props[iw];
                        if (window.MotionHasOptimisedAnimation(n, "transform")) {
                            let {
                                layout: t,
                                layoutId: i
                            } = e.options;
                            window.MotionCancelOptimisedAnimation(n, "transform", tA, !(t || i))
                        }
                        let {
                            parent: r
                        } = e;
                        r && !r.hasCheckedOptimisedAppear && t(r)
                    }(this), this.root.isUpdating || this.root.startUpdate(), this.isLayoutDirty) return;
                this.isLayoutDirty = !0;
                for (let t = 0; t < this.path.length; t++) {
                    let e = this.path[t];
                    e.shouldResetTransform = !0, ("string" == typeof e.latestValues.x || "string" == typeof e.latestValues.y) && (e.isLayoutDirty = !0), e.updateScroll("snapshot"), e.options.layoutRoot && e.willUpdate(!1)
                }
                let {
                    layoutId: e,
                    layout: i
                } = this.options;
                if (void 0 === e && !i) return;
                let n = this.getTransformTemplate();
                this.prevTransformTemplateValue = n ? n(this.latestValues, "") : void 0, this.updateSnapshot(), t && this.notifyListeners("willUpdate")
            }
            update() {
                if (this.updateScheduled = !1, this.isUpdateBlocked()) {
                    let t = this.updateBlockedByResize;
                    this.unblockUpdate(), this.updateBlockedByResize = !1, this.clearAllSnapshots(), t && this.nodes.forEach(r9), this.nodes.forEach(r6);
                    return
                }
                if (this.animationId <= this.animationCommitId) return void this.nodes.forEach(r8);
                this.animationCommitId = this.animationId, this.isUpdating ? (this.isUpdating = !1, this.nodes.forEach(r7), this.nodes.forEach(st), this.nodes.forEach(r1), this.nodes.forEach(r5)) : this.nodes.forEach(r8), this.clearAllSnapshots();
                let t = ee.now();
                tM.delta = o(0, 1e3 / 60, t - tM.timestamp), tM.timestamp = t, tM.isProcessing = !0, tC.update.process(tM), tC.preRender.process(tM), tC.render.process(tM), tM.isProcessing = !1
            }
            didUpdate() {
                this.updateScheduled || (this.updateScheduled = !0, t7.read(this.scheduleUpdate))
            }
            clearAllSnapshots() {
                this.nodes.forEach(r4), this.sharedNodes.forEach(ss)
            }
            scheduleUpdateProjection() {
                this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0, tA.preRender(this.updateProjection, !1, !0))
            }
            scheduleCheckAfterUnmount() {
                tA.postRender(() => {
                    this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed()
                })
            }
            updateSnapshot() {
                !this.snapshot && this.instance && (this.snapshot = this.measure(), !this.snapshot || nH(this.snapshot.measuredBox.x) || nH(this.snapshot.measuredBox.y) || (this.snapshot = void 0))
            }
            updateLayout() {
                if (!this.instance || (this.updateScroll(), !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty)) return;
                if (this.resumeFrom && !this.resumeFrom.instance)
                    for (let t = 0; t < this.path.length; t++) this.path[t].updateScroll();
                let t = this.layout;
                this.layout = this.measure(!1), this.layoutVersion++, this.layoutCorrected || (this.layoutCorrected = Y()), this.isLayoutDirty = !1, this.projectionDelta = void 0, this.notifyListeners("measure", this.layout.layoutBox);
                let {
                    visualElement: e
                } = this.options;
                e && e.notify("LayoutMeasure", this.layout.layoutBox, t ? t.layoutBox : void 0)
            }
            updateScroll(t = "measure") {
                let e = !!(this.options.layoutScroll && this.instance);
                if (this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === t && (e = !1), e && this.instance) {
                    let e = n(this.instance);
                    this.scroll = {
                        animationId: this.root.animationId,
                        phase: t,
                        isRoot: e,
                        offset: i(this.instance),
                        wasRoot: this.scroll ? this.scroll.isRoot : e
                    }
                }
            }
            resetTransform() {
                if (!r) return;
                let t = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout,
                    e = this.projectionDelta && !rW(this.projectionDelta),
                    i = this.getTransformTemplate(),
                    n = i ? i(this.latestValues, "") : void 0,
                    s = n !== this.prevTransformTemplateValue;
                t && this.instance && (e || eX(this.latestValues) || s) && (r(this.instance, n), this.shouldResetTransform = !1, this.scheduleRender())
            }
            measure(t = !0) {
                var e;
                let i = this.measurePageBox(),
                    n = this.removeElementScroll(i);
                return t && (n = this.removeTransform(n)), sd((e = n).x), sd(e.y), {
                    animationId: this.root.animationId,
                    measuredBox: i,
                    layoutBox: n,
                    latestValues: {},
                    source: this.id
                }
            }
            measurePageBox() {
                let {
                    visualElement: t
                } = this.options;
                if (!t) return Y();
                let e = t.measureViewportBox();
                if (!(this.scroll?.wasRoot || this.path.some(sf))) {
                    let {
                        scroll: t
                    } = this.root;
                    t && (eQ(e.x, t.offset.x), eQ(e.y, t.offset.y))
                }
                return e
            }
            removeElementScroll(t) {
                let e = Y();
                if (rR(e, t), this.scroll?.wasRoot) return e;
                for (let i = 0; i < this.path.length; i++) {
                    let n = this.path[i],
                        {
                            scroll: r,
                            options: s
                        } = n;
                    n !== this.root && r && s.layoutScroll && (r.wasRoot && rR(e, t), eQ(e.x, r.offset.x), eQ(e.y, r.offset.y))
                }
                return e
            }
            applyTransform(t, e = !1, i) {
                let n = i || Y();
                rR(n, t);
                for (let t = 0; t < this.path.length; t++) {
                    let i = this.path[t];
                    !e && i.options.layoutScroll && i.scroll && i !== i.root && (eQ(n.x, -i.scroll.offset.x), eQ(n.y, -i.scroll.offset.y)), eX(i.latestValues) && e1(n, i.latestValues, i.layout?.layoutBox)
                }
                return eX(this.latestValues) && e1(n, this.latestValues, this.layout?.layoutBox), n
            }
            removeTransform(t) {
                let e = Y();
                rR(e, t);
                for (let t = 0; t < this.path.length; t++) {
                    let i, n = this.path[t];
                    eX(n.latestValues) && (n.instance && (eY(n.latestValues) && n.updateSnapshot(), rR(i = Y(), n.measurePageBox())), rI(e, n.latestValues, n.snapshot?.layoutBox, i))
                }
                return eX(this.latestValues) && rI(e, this.latestValues), e
            }
            setTargetDelta(t) {
                this.targetDelta = t, this.root.scheduleUpdateProjection(), this.isProjectionDirty = !0
            }
            setOptions(t) {
                this.options = {
                    ...this.options,
                    ...t,
                    crossfade: void 0 === t.crossfade || t.crossfade
                }
            }
            clearMeasurements() {
                this.scroll = void 0, this.layout = void 0, this.snapshot = void 0, this.prevTransformTemplateValue = void 0, this.targetDelta = void 0, this.target = void 0, this.isLayoutDirty = !1
            }
            forceRelativeParentToResolveTarget() {
                this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== tM.timestamp && this.relativeParent.resolveTargetDelta(!0)
            }
            resolveTargetDelta(t = !1) {
                let e = this.getLead();
                this.isProjectionDirty || (this.isProjectionDirty = e.isProjectionDirty), this.isTransformDirty || (this.isTransformDirty = e.isTransformDirty), this.isSharedProjectionDirty || (this.isSharedProjectionDirty = e.isSharedProjectionDirty);
                let i = !!this.resumingFrom || this !== e;
                if (!(t || i && this.isSharedProjectionDirty || this.isProjectionDirty || this.parent?.isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize)) return;
                let {
                    layout: n,
                    layoutId: r
                } = this.options;
                if (!this.layout || !(n || r)) return;
                this.resolvedRelativeTargetAt = tM.timestamp;
                let s = this.getClosestProjectingParent();
                if (s && this.linkedParentVersion !== s.layoutVersion && !s.options.layoutRoot && this.removeRelativeTarget(), this.targetDelta || this.relativeTarget || (!1 !== this.options.layoutAnchor && s && s.layout ? this.createRelativeTarget(s, this.layout.layoutBox, s.layout.layoutBox) : this.removeRelativeTarget()), this.relativeTarget || this.targetDelta) {
                    if (this.target || (this.target = Y(), this.targetWithTransforms = Y()), this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target) {
                        var o, a, l, u;
                        this.forceRelativeParentToResolveTarget(), o = this.target, a = this.relativeTarget, l = this.relativeParent.target, u = this.options.layoutAnchor || void 0, nG(o.x, a.x, l.x, u?.x), nG(o.y, a.y, l.y, u?.y)
                    } else this.targetDelta ? (this.resumingFrom ? this.applyTransform(this.layout.layoutBox, !1, this.target) : rR(this.target, this.layout.layoutBox), eZ(this.target, this.targetDelta)) : rR(this.target, this.layout.layoutBox);
                    this.attemptToResolveRelativeTarget && (this.attemptToResolveRelativeTarget = !1, !1 !== this.options.layoutAnchor && s && !!s.resumingFrom == !!this.resumingFrom && !s.options.layoutScroll && s.target && 1 !== this.animationProgress ? this.createRelativeTarget(s, this.target, s.target) : this.relativeParent = this.relativeTarget = void 0)
                }
            }
            getClosestProjectingParent() {
                if (!(!this.parent || eY(this.parent.latestValues) || eG(this.parent.latestValues)))
                    if (this.parent.isProjecting()) return this.parent;
                    else return this.parent.getClosestProjectingParent()
            }
            isProjecting() {
                return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout)
            }
            createRelativeTarget(t, e, i) {
                this.relativeParent = t, this.linkedParentVersion = t.layoutVersion, this.forceRelativeParentToResolveTarget(), this.relativeTarget = Y(), this.relativeTargetOrigin = Y(), nK(this.relativeTargetOrigin, e, i, this.options.layoutAnchor || void 0), rR(this.relativeTarget, this.relativeTargetOrigin)
            }
            removeRelativeTarget() {
                this.relativeParent = this.relativeTarget = void 0
            }
            calcProjection() {
                let t = this.getLead(),
                    e = !!this.resumingFrom || this !== t,
                    i = !0;
                if ((this.isProjectionDirty || this.parent?.isProjectionDirty) && (i = !1), e && (this.isSharedProjectionDirty || this.isTransformDirty) && (i = !1), this.resolvedRelativeTargetAt === tM.timestamp && (i = !1), i) return;
                let {
                    layout: n,
                    layoutId: r
                } = this.options;
                if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation), this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0), !this.layout || !(n || r)) return;
                rR(this.layoutCorrected, this.layout.layoutBox);
                let s = this.treeScale.x,
                    o = this.treeScale.y;
                ! function(t, e, i, n = !1) {
                    let r, s, o = i.length;
                    if (o) {
                        e.x = e.y = 1;
                        for (let a = 0; a < o; a++) {
                            s = (r = i[a]).projectionDelta;
                            let {
                                visualElement: o
                            } = r.options;
                            (!o || !o.props.style || "contents" !== o.props.style.display) && (n && r.options.layoutScroll && r.scroll && r !== r.root && (eQ(t.x, -r.scroll.offset.x), eQ(t.y, -r.scroll.offset.y)), s && (e.x *= s.x.scale, e.y *= s.y.scale, eZ(t, s)), n && eX(r.latestValues) && e1(t, r.latestValues, r.layout?.layoutBox))
                        }
                        e.x < 1.0000000000001 && e.x > .999999999999 && (e.x = 1), e.y < 1.0000000000001 && e.y > .999999999999 && (e.y = 1)
                    }
                }(this.layoutCorrected, this.treeScale, this.path, e), t.layout && !t.target && (1 !== this.treeScale.x || 1 !== this.treeScale.y) && (t.target = t.layout.layoutBox, t.targetWithTransforms = Y());
                let {
                    target: a
                } = t;
                if (!a) {
                    this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
                    return
                }
                this.projectionDelta && this.prevProjectionDelta ? (rO(this.prevProjectionDelta.x, this.projectionDelta.x), rO(this.prevProjectionDelta.y, this.projectionDelta.y)) : this.createProjectionDeltas(), nX(this.projectionDelta, this.layoutCorrected, a, this.latestValues), this.treeScale.x === s && this.treeScale.y === o && rX(this.projectionDelta.x, this.prevProjectionDelta.x) && rX(this.projectionDelta.y, this.prevProjectionDelta.y) || (this.hasProjected = !0, this.scheduleRender(), this.notifyListeners("projectionUpdate", a))
            }
            hide() {
                this.isVisible = !1
            }
            show() {
                this.isVisible = !0
            }
            scheduleRender(t = !0) {
                if (this.options.visualElement?.scheduleRender(), t) {
                    let t = this.getStack();
                    t && t.scheduleRender()
                }
                this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0)
            }
            createProjectionDeltas() {
                this.prevProjectionDelta = $(), this.projectionDelta = $(), this.projectionDeltaWithTransform = $()
            }
            setAnimationOrigin(t, e = !1, i) {
                let n, r = this.snapshot,
                    s = r ? r.latestValues : {},
                    o = {
                        ...this.latestValues
                    },
                    a = $();
                this.relativeParent && this.relativeParent.options.layoutRoot || (this.relativeTarget = this.relativeTargetOrigin = void 0), this.attemptToResolveRelativeTarget = !e;
                let l = Y(),
                    u = (r ? r.source : void 0) !== (this.layout ? this.layout.source : void 0),
                    h = this.getStack(),
                    c = !h || h.members.length <= 1,
                    d = !!(u && !c && !0 === this.options.crossfade && !this.path.some(sl));
                this.animationProgress = 0;
                let p = i?.interpolateProjection(t);
                this.mixTargetDelta = e => {
                    let i = e / 1e3,
                        r = p?.(i);
                    if (r ? (a.x.translate = r.x, a.x.scale = eF(t.x.scale, 1, i), a.x.origin = t.x.origin, a.x.originPoint = t.x.originPoint, a.y.translate = r.y, a.y.scale = eF(t.y.scale, 1, i), a.y.origin = t.y.origin, a.y.originPoint = t.y.originPoint) : (so(a.x, t.x, i), so(a.y, t.y, i)), this.setTargetDelta(a), this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout) {
                        var h, f, m, v, y, g;
                        nK(l, this.layout.layoutBox, this.relativeParent.layout.layoutBox, this.options.layoutAnchor || void 0), m = this.relativeTarget, v = this.relativeTargetOrigin, y = l, g = i, sa(m.x, v.x, y.x, g), sa(m.y, v.y, y.y, g), n && (h = this.relativeTarget, f = n, rz(h.x, f.x) && rz(h.y, f.y)) && (this.isProjectionDirty = !1), n || (n = Y()), rR(n, this.relativeTarget)
                    }
                    u && (this.animationValues = o, function(t, e, i, n, r, s) {
                        r ? (t.opacity = eF(0, i.opacity ?? 1, rC(n)), t.opacityExit = eF(e.opacity ?? 1, 0, rV(n))) : s && (t.opacity = eF(e.opacity ?? 1, i.opacity ?? 1, n));
                        for (let r = 0; r < rE; r++) {
                            let s = rj[r],
                                o = rM(e, s),
                                a = rM(i, s);
                            (void 0 !== o || void 0 !== a) && (o || (o = 0), a || (a = 0), 0 === o || 0 === a || rk(o) === rk(a) ? (t[s] = Math.max(eF(rA(o), rA(a), n), 0), (b.test(a) || b.test(o)) && (t[s] += "%")) : t[s] = a)
                        }(e.rotate || i.rotate) && (t.rotate = eF(e.rotate || 0, i.rotate || 0, n))
                    }(o, s, this.latestValues, i, d, c)), r && void 0 !== r.rotate && (this.animationValues || (this.animationValues = o), this.animationValues.pathRotation = r.rotate), this.root.scheduleUpdateProjection(), this.scheduleRender(), this.animationProgress = i
                }, this.mixTargetDelta(1e3 * !!this.options.layoutRoot)
            }
            startAnimation(t) {
                this.notifyListeners("animationStart"), this.currentAnimation?.stop(), this.resumingFrom?.currentAnimation?.stop(), this.pendingAnimation && (tk(this.pendingAnimation), this.pendingAnimation = void 0), this.pendingAnimation = tA.update(() => {
                    var e, i, n;
                    let r;
                    rb.hasAnimatedSinceResize = !0, t0.layout++, this.motionValue || (this.motionValue = es(0)), this.motionValue.jump(0, !1), this.currentAnimation = (e = this.motionValue, i = [0, 1e3], n = {
                        ...t,
                        velocity: 0,
                        isSync: !0,
                        onUpdate: e => {
                            this.mixTargetDelta(e), t.onUpdate && t.onUpdate(e)
                        },
                        onStop: () => {
                            t0.layout--
                        },
                        onComplete: () => {
                            t0.layout--, t.onComplete && t.onComplete(), this.completeAnimation()
                        }
                    }, (r = X(e) ? e : es(e)).start(nC("", r, i, n)), r.animation), this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation), this.pendingAnimation = void 0
                })
            }
            completeAnimation() {
                this.resumingFrom && (this.resumingFrom.currentAnimation = void 0, this.resumingFrom.preserveOpacity = void 0);
                let t = this.getStack();
                t && t.exitAnimationComplete(), this.resumingFrom = this.currentAnimation = this.animationValues = void 0, this.notifyListeners("animationComplete")
            }
            finishAnimation() {
                this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(1e3), this.currentAnimation.stop()), this.completeAnimation()
            }
            applyTransformsToTarget() {
                let t = this.getLead(),
                    {
                        targetWithTransforms: e,
                        target: i,
                        layout: n,
                        latestValues: r
                    } = t;
                if (e && i && n) {
                    if (this !== t && this.layout && n && sp(this.options.animationType, this.layout.layoutBox, n.layoutBox)) {
                        i = this.target || Y();
                        let e = nH(this.layout.layoutBox.x);
                        i.x.min = t.target.x.min, i.x.max = i.x.min + e;
                        let n = nH(this.layout.layoutBox.y);
                        i.y.min = t.target.y.min, i.y.max = i.y.min + n
                    }
                    rR(e, i), e1(e, r), nX(this.projectionDeltaWithTransform, this.layoutCorrected, e, r)
                }
            }
            registerSharedNode(t, e) {
                this.sharedNodes.has(t) || this.sharedNodes.set(t, new rG), this.sharedNodes.get(t).add(e);
                let i = e.options.initialPromotionConfig;
                e.promote({
                    transition: i ? i.transition : void 0,
                    preserveFollowOpacity: i && i.shouldPreserveFollowOpacity ? i.shouldPreserveFollowOpacity(e) : void 0
                })
            }
            isLead() {
                let t = this.getStack();
                return !t || t.lead === this
            }
            getLead() {
                let {
                    layoutId: t
                } = this.options;
                return t && this.getStack()?.lead || this
            }
            getPrevLead() {
                let {
                    layoutId: t
                } = this.options;
                return t ? this.getStack()?.prevLead : void 0
            }
            getStack() {
                let {
                    layoutId: t
                } = this.options;
                if (t) return this.root.sharedNodes.get(t)
            }
            promote({
                needsReset: t,
                transition: e,
                preserveFollowOpacity: i
            } = {}) {
                let n = this.getStack();
                n && n.promote(this, i), t && (this.projectionDelta = void 0, this.needsReset = !0), e && this.setOptions({
                    transition: e
                })
            }
            relegate() {
                let t = this.getStack();
                return !!t && t.relegate(this)
            }
            resetSkewAndRotation() {
                let {
                    visualElement: t
                } = this.options;
                if (!t) return;
                let e = !1,
                    {
                        latestValues: i
                    } = t;
                if ((i.z || i.rotate || i.rotateX || i.rotateY || i.rotateZ || i.skewX || i.skewY) && (e = !0), !e) return;
                let n = {};
                i.z && rJ("z", t, n, this.animationValues);
                for (let e = 0; e < rZ.length; e++) rJ(`rotate${rZ[e]}`, t, n, this.animationValues), rJ(`skew${rZ[e]}`, t, n, this.animationValues);
                for (let e in t.render(), n) t.setStaticValue(e, n[e]), this.animationValues && (this.animationValues[e] = n[e]);
                t.scheduleRender()
            }
            applyProjectionStyles(t, e) {
                if (!this.instance || this.isSVG) return;
                if (!this.isVisible) {
                    t.visibility = "hidden";
                    return
                }
                let i = this.getTransformTemplate();
                if (this.needsReset) {
                    this.needsReset = !1, t.visibility = "", t.opacity = "", t.pointerEvents = ih(e?.pointerEvents) || "", t.transform = i ? i(this.latestValues, "") : "none";
                    return
                }
                let n = this.getLead();
                if (!this.projectionDelta || !this.layout || !n.target) {
                    this.options.layoutId && (t.opacity = void 0 !== this.latestValues.opacity ? this.latestValues.opacity : 1, t.pointerEvents = ih(e?.pointerEvents) || ""), this.hasProjected && !eX(this.latestValues) && (t.transform = i ? i({}, "") : "none", this.hasProjected = !1);
                    return
                }
                t.visibility = "";
                let r = n.animationValues || n.latestValues;
                this.applyTransformsToTarget();
                let s = function(t, e, i) {
                    let n = "",
                        r = t.x.translate / e.x,
                        s = t.y.translate / e.y,
                        o = i?.z || 0;
                    if ((r || s || o) && (n = `translate3d(${r}px, ${s}px, ${o}px) `), (1 !== e.x || 1 !== e.y) && (n += `scale(${1/e.x}, ${1/e.y}) `), i) {
                        let {
                            transformPerspective: t,
                            rotate: e,
                            pathRotation: r,
                            rotateX: s,
                            rotateY: o,
                            skewX: a,
                            skewY: l
                        } = i;
                        t && (n = `perspective(${t}px) ${n}`), e && (n += `rotate(${e}deg) `), r && (n += `rotate(${r}deg) `), s && (n += `rotateX(${s}deg) `), o && (n += `rotateY(${o}deg) `), a && (n += `skewX(${a}deg) `), l && (n += `skewY(${l}deg) `)
                    }
                    let a = t.x.scale * e.x,
                        l = t.y.scale * e.y;
                    return (1 !== a || 1 !== l) && (n += `scale(${a}, ${l})`), n || "none"
                }(this.projectionDeltaWithTransform, this.treeScale, r);
                i && (s = i(r, s)), t.transform = s;
                let {
                    x: o,
                    y: a
                } = this.projectionDelta;
                for (let e in t.transformOrigin = `${100*o.origin}% ${100*a.origin}% 0`, n.animationValues ? t.opacity = n === this ? r.opacity ?? this.latestValues.opacity ?? 1 : this.preserveOpacity ? this.latestValues.opacity : r.opacityExit : t.opacity = n === this ? void 0 !== r.opacity ? r.opacity : "" : void 0 !== r.opacityExit ? r.opacityExit : 0, eB) {
                    if (void 0 === r[e]) continue;
                    let {
                        correct: i,
                        applyTo: o,
                        isCSSVariable: a
                    } = eB[e], l = "none" === s ? r[e] : i(r[e], n);
                    if (o) {
                        let e = o.length;
                        for (let i = 0; i < e; i++) t[o[i]] = l
                    } else a ? this.options.visualElement.renderState.vars[e] = l : t[e] = l
                }
                this.options.layoutId && (t.pointerEvents = n === this ? ih(e?.pointerEvents) || "" : "none")
            }
            clearSnapshot() {
                this.resumeFrom = this.snapshot = void 0
            }
            resetTree() {
                this.root.nodes.forEach(t => t.currentAnimation?.stop()), this.root.nodes.forEach(r6), this.root.sharedNodes.clear()
            }
        }
    }

    function r1(t) {
        t.updateLayout()
    }

    function r5(t) {
        let e = t.resumeFrom?.snapshot || t.snapshot;
        if (t.isLead() && t.layout && e && t.hasListeners("didUpdate")) {
            let {
                layoutBox: i,
                measuredBox: n
            } = t.layout, {
                animationType: r
            } = t.options, s = e.source !== t.layout.source;
            if ("size" === r) nW(t => {
                let n = s ? e.measuredBox[t] : e.layoutBox[t],
                    r = nH(n);
                n.min = i[t].min, n.max = n.min + r
            });
            else if ("x" === r || "y" === r) {
                let t = "x" === r ? "y" : "x";
                r_(s ? e.measuredBox[t] : e.layoutBox[t], i[t])
            } else sp(r, e.layoutBox, i) && nW(n => {
                let r = s ? e.measuredBox[n] : e.layoutBox[n],
                    o = nH(i[n]);
                r.max = r.min + o, t.relativeTarget && !t.currentAnimation && (t.isProjectionDirty = !0, t.relativeTarget[n].max = t.relativeTarget[n].min + o)
            });
            let o = $();
            nX(o, i, e.layoutBox);
            let a = $();
            s ? nX(a, t.applyTransform(n, !0), e.measuredBox) : nX(a, i, e.layoutBox);
            let l = !rW(o),
                u = !1;
            if (!t.resumeFrom) {
                let n = t.getClosestProjectingParent();
                if (n && !n.resumeFrom) {
                    let {
                        snapshot: r,
                        layout: s
                    } = n;
                    if (r && s) {
                        let o = t.options.layoutAnchor || void 0,
                            a = Y();
                        nK(a, e.layoutBox, r.layoutBox, o);
                        let l = Y();
                        nK(l, i, s.layoutBox, o), rH(a, l) || (u = !0), n.options.layoutRoot && (t.relativeTarget = l, t.relativeTargetOrigin = a, t.relativeParent = n)
                    }
                }
            }
            t.notifyListeners("didUpdate", {
                layout: i,
                snapshot: e,
                delta: a,
                layoutDelta: o,
                hasLayoutChanged: l,
                hasRelativeLayoutChanged: u
            })
        } else if (t.isLead()) {
            let {
                onExitComplete: e
            } = t.options;
            e && e()
        }
        t.options.transition = void 0
    }

    function r2(t) {
        t.parent && (t.isProjecting() || (t.isProjectionDirty = t.parent.isProjectionDirty), t.isSharedProjectionDirty || (t.isSharedProjectionDirty = !!(t.isProjectionDirty || t.parent.isProjectionDirty || t.parent.isSharedProjectionDirty)), t.isTransformDirty || (t.isTransformDirty = t.parent.isTransformDirty))
    }

    function r3(t) {
        t.isProjectionDirty = t.isSharedProjectionDirty = t.isTransformDirty = !1
    }

    function r4(t) {
        t.clearSnapshot()
    }

    function r6(t) {
        t.clearMeasurements()
    }

    function r9(t) {
        t.isLayoutDirty = !0, t.updateLayout()
    }

    function r8(t) {
        t.isLayoutDirty = !1
    }

    function r7(t) {
        t.isAnimationBlocked && t.layout && !t.isLayoutDirty && (t.snapshot = t.layout, t.isLayoutDirty = !0)
    }

    function st(t) {
        let {
            visualElement: e
        } = t.options;
        e && e.getProps().onBeforeLayoutMeasure && e.notify("BeforeLayoutMeasure"), t.resetTransform()
    }

    function se(t) {
        t.finishAnimation(), t.targetDelta = t.relativeTarget = t.target = void 0, t.isProjectionDirty = !0
    }

    function si(t) {
        t.resolveTargetDelta()
    }

    function sn(t) {
        t.calcProjection()
    }

    function sr(t) {
        t.resetSkewAndRotation()
    }

    function ss(t) {
        t.removeLeadSnapshot()
    }

    function so(t, e, i) {
        t.translate = eF(e.translate, 0, i), t.scale = eF(e.scale, 1, i), t.origin = e.origin, t.originPoint = e.originPoint
    }

    function sa(t, e, i, n) {
        t.min = eF(e.min, i.min, n), t.max = eF(e.max, i.max, n)
    }

    function sl(t) {
        return t.animationValues && void 0 !== t.animationValues.opacityExit
    }
    let su = {
            duration: .45,
            ease: [.4, 0, .1, 1]
        },
        sh = t => "u" > typeof navigator && navigator.userAgent && navigator.userAgent.toLowerCase().includes(t),
        sc = sh("applewebkit/") && !sh("chrome/") ? Math.round : tS;

    function sd(t) {
        t.min = sc(t.min), t.max = sc(t.max)
    }

    function sp(t, e, i) {
        return "position" === t || "preserve-aspect" === t && !(.2 >= Math.abs(rY(e) - rY(i)))
    }

    function sf(t) {
        return t !== t.root && t.scroll?.wasRoot
    }
    let sm = r0({
            attachResizeListener: (t, e) => nz(t, "resize", e),
            measureScroll: () => ({
                x: document.documentElement.scrollLeft || document.body?.scrollLeft || 0,
                y: document.documentElement.scrollTop || document.body?.scrollTop || 0
            }),
            checkIsScrollRoot: () => !0
        }),
        sv = {
            current: void 0
        },
        sy = r0({
            measureScroll: t => ({
                x: t.scrollLeft,
                y: t.scrollTop
            }),
            defaultParent: () => {
                if (!sv.current) {
                    let t = new sm({});
                    t.mount(window), t.setOptions({
                        layoutScroll: !0
                    }), sv.current = t
                }
                return sv.current
            },
            resetTransform: (t, e) => {
                t.style.transform = void 0 !== e ? e : "none"
            },
            checkIsScrollRoot: t => "fixed" === window.getComputedStyle(t).position
        });

    function sg(t, e) {
        let i = nJ(t),
            n = new AbortController;
        return [i, {
            passive: !0,
            ...e,
            signal: n.signal
        }, () => n.abort()]
    }

    function sx(t, e, i) {
        let {
            props: n
        } = t;
        t.animationState && n.whileHover && t.animationState.setActive("whileHover", "Start" === i);
        let r = n["onHover" + i];
        r && tA.postRender(() => r(e, re(e)))
    }
    let sb = (t, e) => !!e && (t === e || sb(t, e.parentElement)),
        sw = new WeakSet;

    function sT(t) {
        return e => {
            "Enter" === e.key && t(e)
        }
    }

    function sS(t, e) {
        t.dispatchEvent(new PointerEvent("pointer" + e, {
            isPrimary: !0,
            bubbles: !0
        }))
    }

    function sP(t) {
        return rt(t) && !(n$.x || n$.y)
    }
    let sj = new WeakSet;

    function sE(t, e, i) {
        let {
            props: n
        } = t;
        if (t.current instanceof HTMLButtonElement && t.current.disabled) return;
        t.animationState && n.whileTap && t.animationState.setActive("whileTap", "Start" === i);
        let r = n["onTap" + ("End" === i ? "" : i)];
        r && tA.postRender(() => r(e, re(e)))
    }
    let sA = new WeakMap,
        sk = new WeakMap,
        sM = t => {
            let e = sA.get(t.target);
            e && e(t)
        },
        sC = t => {
            t.forEach(sM)
        },
        sV = {
            some: 0,
            all: 1
        },
        sD = function(t, e) {
            if ("u" < typeof Proxy) return ij;
            let i = new Map,
                n = (i, n) => ij(i, n, t, e);
            return new Proxy((t, e) => n(t, e), {
                get: (r, s) => "create" === s ? n : (i.has(s) || i.set(s, ij(s, void 0, t, e)), i.get(s))
            })
        }({
            animation: {
                Feature: class extends iE {
                    constructor(t) {
                        super(t), t.animationState || (t.animationState = function(t) {
                            let e = e => Promise.all(e.map(({
                                    animation: e,
                                    options: i
                                }) => nR(t, e, i))),
                                i = nI(),
                                n = !0,
                                r = !1,
                                s = e => (i, n) => {
                                    let r = iA(t, n, "exit" === e ? t.presenceContext?.custom : void 0);
                                    if (r) {
                                        let {
                                            transition: t,
                                            transitionEnd: e,
                                            ...n
                                        } = r;
                                        i = {
                                            ...i,
                                            ...n,
                                            ...e
                                        }
                                    }
                                    return i
                                };

                            function o(o) {
                                let {
                                    props: a
                                } = t, l = function t(e) {
                                    if (!e) return;
                                    if (!e.isControllingVariants) {
                                        let i = e.parent && t(e.parent) || {};
                                        return void 0 !== e.props.initial && (i.initial = e.props.initial), i
                                    }
                                    let i = {};
                                    for (let t = 0; t < nO; t++) {
                                        let n = ec[t],
                                            r = e.props[n];
                                        (eu(r) || !1 === r) && (i[n] = r)
                                    }
                                    return i
                                }(t.parent) || {}, u = [], h = new Set, c = {}, d = 1 / 0;
                                for (let e = 0; e < nF; e++) {
                                    var p, f;
                                    let m = nN[e],
                                        v = i[m],
                                        y = void 0 !== a[m] ? a[m] : l[m],
                                        g = eu(y),
                                        x = m === o ? v.isActive : null;
                                    !1 === x && (d = e);
                                    let b = y === l[m] && y !== a[m] && g;
                                    if (b && (n || r) && t.manuallyAnimateOnMount && (b = !1), v.protectedKeys = {
                                            ...c
                                        }, !v.isActive && null === x || !y && !v.prevProp || el(y) || "boolean" == typeof y) continue;
                                    if ("exit" === m && v.isActive && !0 !== x) {
                                        v.prevResolvedValues && (c = {
                                            ...c,
                                            ...v.prevResolvedValues
                                        });
                                        continue
                                    }
                                    let w = (p = v.prevProp, "string" == typeof(f = y) ? f !== p : !!Array.isArray(f) && !nL(f, p)),
                                        T = w || m === o && v.isActive && !b && g || e > d && g,
                                        S = !1,
                                        P = Array.isArray(y) ? y : [y],
                                        j = P.reduce(s(m), {});
                                    !1 === x && (j = {});
                                    let {
                                        prevResolvedValues: E = {}
                                    } = v, A = {
                                        ...E,
                                        ...j
                                    }, k = e => {
                                        T = !0, h.has(e) && (S = !0, h.delete(e)), v.needsAnimating[e] = !0;
                                        let i = t.getValue(e);
                                        i && (i.liveStyle = !1)
                                    };
                                    for (let t in A) {
                                        let e = j[t],
                                            i = E[t];
                                        if (!c.hasOwnProperty(t))(iC(e) && iC(i) ? !nL(e, i) || w : e !== i) ? null != e ? k(t) : h.add(t) : void 0 !== e && h.has(t) ? k(t) : v.protectedKeys[t] = !0
                                    }
                                    v.prevProp = y, v.prevResolvedValues = j, v.isActive && (c = {
                                        ...c,
                                        ...j
                                    }), (n || r) && t.blockInitialAnimation && (T = !1);
                                    let M = b && w,
                                        C = !M || S;
                                    T && C && u.push(...P.map(e => {
                                        let i = {
                                            type: m
                                        };
                                        if ("string" == typeof e && (n || r) && !M && t.manuallyAnimateOnMount && t.parent) {
                                            let {
                                                parent: n
                                            } = t, r = iA(n, e);
                                            if (n.enteringChildren && r) {
                                                let {
                                                    delayChildren: e
                                                } = r.transition || {};
                                                i.delay = nD(n.enteringChildren, t, e)
                                            }
                                        }
                                        return {
                                            animation: e,
                                            options: i
                                        }
                                    }))
                                }
                                if (h.size) {
                                    let e = {};
                                    if ("boolean" != typeof a.initial) {
                                        let i = iA(t, Array.isArray(a.initial) ? a.initial[0] : a.initial);
                                        i && i.transition && (e.transition = i.transition)
                                    }
                                    h.forEach(i => {
                                        let n = t.getBaseTarget(i),
                                            r = t.getValue(i);
                                        r && (r.liveStyle = !0), e[i] = n ?? null
                                    }), u.push({
                                        animation: e
                                    })
                                }
                                let m = !!u.length;
                                return n && (!1 === a.initial || a.initial === a.animate) && !t.manuallyAnimateOnMount && (m = !1), n = !1, r = !1, m ? e(u) : Promise.resolve()
                            }
                            return {
                                animateChanges: o,
                                setActive: function(e, n) {
                                    if (i[e].isActive === n) return Promise.resolve();
                                    t.variantChildren?.forEach(t => t.animationState?.setActive(e, n)), i[e].isActive = n;
                                    let r = o(e);
                                    for (let t in i) i[t].protectedKeys = {};
                                    return r
                                },
                                setAnimateFunction: function(i) {
                                    e = i(t)
                                },
                                getState: () => i,
                                reset: () => {
                                    i = nI(), r = !0
                                }
                            }
                        }(t))
                    }
                    updateAnimationControlsSubscription() {
                        let {
                            animate: t
                        } = this.node.getProps();
                        el(t) && (this.unmountControls = t.subscribe(this.node))
                    }
                    mount() {
                        this.updateAnimationControlsSubscription()
                    }
                    update() {
                        let {
                            animate: t
                        } = this.node.getProps(), {
                            animate: e
                        } = this.node.prevProps || {};
                        t !== e && this.updateAnimationControlsSubscription()
                    }
                    unmount() {
                        this.node.animationState.reset(), this.unmountControls?.()
                    }
                }
            },
            exit: {
                Feature: class extends iE {
                    constructor() {
                        super(...arguments), this.id = nU++, this.isExitComplete = !1
                    }
                    update() {
                        if (!this.node.presenceContext) return;
                        let {
                            isPresent: t,
                            onExitComplete: e
                        } = this.node.presenceContext, {
                            isPresent: i
                        } = this.node.prevPresenceContext || {};
                        if (!this.node.animationState || t === i) return;
                        if (t && !1 === i) {
                            if (this.isExitComplete) {
                                let {
                                    initial: t,
                                    custom: e
                                } = this.node.getProps();
                                if ("string" == typeof t || "object" == typeof t && null !== t && !Array.isArray(t)) {
                                    let i = iA(this.node, t, e);
                                    if (i) {
                                        let {
                                            transition: t,
                                            transitionEnd: e,
                                            ...n
                                        } = i;
                                        for (let t in n) this.node.getValue(t)?.jump(n[t])
                                    }
                                }
                                this.node.animationState.reset(), this.node.animationState.animateChanges()
                            } else this.node.animationState.setActive("exit", !1);
                            this.isExitComplete = !1;
                            return
                        }
                        let n = this.node.animationState.setActive("exit", !t);
                        e && !t && n.then(() => {
                            this.isExitComplete = !0, e(this.id)
                        })
                    }
                    mount() {
                        let {
                            register: t,
                            onExitComplete: e
                        } = this.node.presenceContext || {};
                        e && e(this.id), t && (this.unmount = t(this.id))
                    }
                    unmount() {}
                }
            },
            inView: {
                Feature: class extends iE {
                    constructor() {
                        super(...arguments), this.hasEnteredView = !1, this.isInView = !1
                    }
                    startObserver() {
                        var t;
                        let e;
                        this.stopObserver?.();
                        let {
                            viewport: i = {}
                        } = this.node.getProps(), {
                            root: n,
                            margin: r,
                            amount: s = "some",
                            once: o
                        } = i, a = {
                            root: n ? n.current : void 0,
                            rootMargin: r,
                            threshold: "number" == typeof s ? s : sV[s]
                        }, l = t => {
                            let {
                                isIntersecting: e
                            } = t;
                            if (this.isInView === e || (this.isInView = e, o && !e && this.hasEnteredView)) return;
                            e && (this.hasEnteredView = !0), this.node.animationState && this.node.animationState.setActive("whileInView", e);
                            let {
                                onViewportEnter: i,
                                onViewportLeave: n
                            } = this.node.getProps(), r = e ? i : n;
                            r && r(t)
                        };
                        this.stopObserver = (t = this.node.current, e = function({
                            root: t,
                            ...e
                        }) {
                            let i = t || document;
                            sk.has(i) || sk.set(i, {});
                            let n = sk.get(i),
                                r = JSON.stringify(e);
                            return n[r] || (n[r] = new IntersectionObserver(sC, {
                                root: t,
                                ...e
                            })), n[r]
                        }(a), sA.set(t, l), e.observe(t), () => {
                            sA.delete(t), e.unobserve(t)
                        })
                    }
                    mount() {
                        this.startObserver()
                    }
                    update() {
                        if ("u" < typeof IntersectionObserver) return;
                        let {
                            props: t,
                            prevProps: e
                        } = this.node;
                        ["amount", "margin", "root"].some(function({
                            viewport: t = {}
                        }, {
                            viewport: e = {}
                        } = {}) {
                            return i => t[i] !== e[i]
                        }(t, e)) && this.startObserver()
                    }
                    unmount() {
                        this.stopObserver?.(), this.hasEnteredView = !1, this.isInView = !1
                    }
                }
            },
            tap: {
                Feature: class extends iE {
                    mount() {
                        let {
                            current: t
                        } = this.node;
                        if (!t) return;
                        let {
                            globalTapTarget: e,
                            propagate: i
                        } = this.node.props;
                        this.unmount = function(t, e, i = {}) {
                            let [n, r, s] = sg(t, i), o = t => {
                                let n = t.currentTarget;
                                if (!sP(t) || sj.has(t)) return;
                                sw.add(n), i.stopPropagation && sj.add(t);
                                let s = e(n, t),
                                    o = (t, e) => {
                                        window.removeEventListener("pointerup", a), window.removeEventListener("pointercancel", l), sw.has(n) && sw.delete(n), sP(t) && "function" == typeof s && s(t, {
                                            success: e
                                        })
                                    },
                                    a = t => {
                                        o(t, n === window || n === document || i.useGlobalTarget || sb(n, t.target))
                                    },
                                    l = t => {
                                        o(t, !1)
                                    };
                                window.addEventListener("pointerup", a, r), window.addEventListener("pointercancel", l, r)
                            };
                            return n.forEach(t => {
                                (i.useGlobalTarget ? window : t).addEventListener("pointerdown", o, r), nZ(t) && "offsetHeight" in t && !("ownerSVGElement" in t) && (t.addEventListener("focus", t => ((t, e) => {
                                    let i = t.currentTarget;
                                    if (!i) return;
                                    let n = sT(() => {
                                        if (sw.has(i)) return;
                                        sS(i, "down");
                                        let t = sT(() => {
                                            sS(i, "up")
                                        });
                                        i.addEventListener("keyup", t, e), i.addEventListener("blur", () => sS(i, "cancel"), e)
                                    });
                                    i.addEventListener("keydown", n, e), i.addEventListener("blur", () => i.removeEventListener("keydown", n), e)
                                })(t, r)), n8.has(t.tagName) || !0 === t.isContentEditable || t.hasAttribute("tabindex") || (t.tabIndex = 0))
                            }), s
                        }(t, (t, e) => (sE(this.node, e, "Start"), (t, {
                            success: e
                        }) => sE(this.node, t, e ? "End" : "Cancel")), {
                            useGlobalTarget: e,
                            stopPropagation: i?.tap === !1
                        })
                    }
                    unmount() {}
                }
            },
            focus: {
                Feature: class extends iE {
                    constructor() {
                        super(...arguments), this.isActive = !1
                    }
                    onFocus() {
                        let t = !1;
                        try {
                            t = this.node.current.matches(":focus-visible")
                        } catch (e) {
                            t = !0
                        }
                        t && this.node.animationState && (this.node.animationState.setActive("whileFocus", !0), this.isActive = !0)
                    }
                    onBlur() {
                        this.isActive && this.node.animationState && (this.node.animationState.setActive("whileFocus", !1), this.isActive = !1)
                    }
                    mount() {
                        this.unmount = i_(nz(this.node.current, "focus", () => this.onFocus()), nz(this.node.current, "blur", () => this.onBlur()))
                    }
                    unmount() {}
                }
            },
            hover: {
                Feature: class extends iE {
                    mount() {
                        let {
                            current: t
                        } = this.node;
                        t && (this.unmount = function(t, e, i = {}) {
                            let [n, r, s] = sg(t, i);
                            return n.forEach(t => {
                                let i, n = !1,
                                    s = !1,
                                    o = e => {
                                        i && (i(e), i = void 0), t.removeEventListener("pointerleave", l)
                                    },
                                    a = t => {
                                        n = !1, window.removeEventListener("pointerup", a), window.removeEventListener("pointercancel", a), s && (s = !1, o(t))
                                    },
                                    l = t => {
                                        if ("touch" !== t.pointerType) {
                                            if (n) {
                                                s = !0;
                                                return
                                            }
                                            o(t)
                                        }
                                    };
                                t.addEventListener("pointerenter", n => {
                                    if ("touch" === n.pointerType || n$.x || n$.y) return;
                                    s = !1;
                                    let o = e(t, n);
                                    "function" == typeof o && (i = o, t.addEventListener("pointerleave", l, r))
                                }, r), t.addEventListener("pointerdown", () => {
                                    n = !0, window.addEventListener("pointerup", a, r), window.addEventListener("pointercancel", a, r)
                                }, r)
                            }), s
                        }(t, (t, e) => (sx(this.node, e, "Start"), t => sx(this.node, t, "End"))))
                    }
                    unmount() {}
                }
            },
            pan: {
                Feature: class extends iE {
                    constructor() {
                        super(...arguments), this.removePointerDownListener = tS
                    }
                    onPointerDown(t) {
                        this.session = new ro(t, this.createPanHandlers(), {
                            transformPagePoint: this.node.getTransformPagePoint(),
                            contextWindow: rn(this.node)
                        })
                    }
                    createPanHandlers() {
                        let {
                            onPanSessionStart: t,
                            onPanStart: e,
                            onPan: i,
                            onPanEnd: n
                        } = this.node.getProps();
                        return {
                            onSessionStart: rx(t),
                            onStart: rx(e),
                            onMove: rx(i),
                            onEnd: (t, e) => {
                                delete this.session, n && tA.postRender(() => n(t, e))
                            }
                        }
                    }
                    mount() {
                        this.removePointerDownListener = ri(this.node.current, "pointerdown", t => this.onPointerDown(t))
                    }
                    update() {
                        this.session && this.session.updateHandlers(this.createPanHandlers())
                    }
                    unmount() {
                        this.removePointerDownListener(), this.session && this.session.end()
                    }
                }
            },
            drag: {
                Feature: class extends iE {
                    constructor(t) {
                        super(t), this.removeGroupControls = tS, this.removeListeners = tS, this.controls = new rv(t)
                    }
                    mount() {
                        let {
                            dragControls: t
                        } = this.node.getProps();
                        t && (this.removeGroupControls = t.subscribe(this.controls)), this.removeListeners = this.controls.addListeners() || tS
                    }
                    update() {
                        let {
                            dragControls: t
                        } = this.node.getProps(), {
                            dragControls: e
                        } = this.node.prevProps || {};
                        t !== e && (this.removeGroupControls(), t && (this.removeGroupControls = t.subscribe(this.controls)))
                    }
                    unmount() {
                        this.removeGroupControls(), this.removeListeners(), this.controls.isDragging || this.controls.endPanSession()
                    }
                },
                ProjectionNode: sy,
                MeasureLayout: rP
            },
            layout: {
                ProjectionNode: sy,
                MeasureLayout: rP
            }
        }, (t, e) => e.isSVG ?? e6(t) ? new ez(e) : new e2(e, {
            allowProjection: t !== e3.Fragment
        }));

    function s_(t, e) {
        [...e].reverse().forEach(i => {
            let n = t.getVariant(i);
            n && iV(t, n), t.variantChildren && t.variantChildren.forEach(t => {
                s_(t, e)
            })
        })
    }

    function sR() {
        let t = !1,
            e = new Set,
            i = {
                subscribe: t => (e.add(t), () => void e.delete(t)),
                start(i, n) {
                    te(t, "controls.start() should only be called after a component has mounted. Consider calling within a useEffect hook.");
                    let r = [];
                    return e.forEach(t => {
                        r.push(nR(t, i, {
                            transitionOverride: n
                        }))
                    }), Promise.all(r)
                },
                set: i => (te(t, "controls.set() should only be called after a component has mounted. Consider calling within a useEffect hook."), e.forEach(t => {
                    var e, n;
                    e = t, Array.isArray(n = i) ? s_(e, n) : "string" == typeof n ? s_(e, [n]) : iV(e, n)
                })),
                stop() {
                    e.forEach(t => {
                        t.values.forEach(t => t.stop())
                    })
                },
                mount: () => (t = !0, () => {
                    t = !1, i.stop()
                })
            };
        return i
    }
    t.s(["motion", 0, sD], 46932), t.s(["useAnimationControls", 0, function() {
        let t = id(sR);
        return iP(t.mount, []), t
    }], 70014)
}, 87652, t => {
    "use strict";
    var e = t.i(71645),
        i = t.i(49652);
    let n = {
        some: 0,
        all: 1
    };
    t.s(["useInView", 0, function(t, {
        root: r,
        margin: s,
        amount: o,
        once: a = !1,
        initial: l = !1
    } = {}) {
        let [u, h] = (0, e.useState)(l);
        return (0, e.useEffect)(() => {
            if (!t.current || a && u) return;
            let e = {
                root: r && r.current || void 0,
                margin: s,
                amount: o
            };
            return function(t, e, {
                root: r,
                margin: s,
                amount: o = "some"
            } = {}) {
                let a = (0, i.resolveElements)(t),
                    l = new WeakMap,
                    u = new IntersectionObserver(t => {
                        t.forEach(t => {
                            let i = l.get(t.target);
                            if (!!i !== t.isIntersecting)
                                if (t.isIntersecting) {
                                    let i = e(t.target, t);
                                    "function" == typeof i ? l.set(t.target, i) : u.unobserve(t.target)
                                } else "function" == typeof i && (i(t), l.delete(t.target))
                        })
                    }, {
                        root: r,
                        rootMargin: s,
                        threshold: "number" == typeof o ? o : n[o]
                    });
                return a.forEach(t => u.observe(t)), () => u.disconnect()
            }(t.current, () => (h(!0), a ? void 0 : () => h(!1)), e)
        }, [r, t, s, a, o]), u
    }], 87652)
}, 96200, t => {
    "use strict";
    var e = t.i(43476),
        i = t.i(71645),
        n = t.i(46932),
        r = t.i(70014),
        s = t.i(87652),
        o = t.i(45060);
    let a = t => (0, e.jsxs)("svg", {
            width: "30",
            height: "36",
            viewBox: "0 0 30 36",
            fill: "none",
            ...t,
            children: [(0, e.jsx)("path", {
                d: "M2 2h17l9 9v23H2V2Z",
                fill: "white",
                stroke: "#FC1313",
                strokeWidth: "2.2"
            }), (0, e.jsx)("path", {
                d: "M19 2v9h9",
                stroke: "#FC1313",
                strokeWidth: "2.2",
                fill: "none"
            }), (0, e.jsx)("path", {
                d: "M9.2 26.8c1.8-1 4.3-5.6 5-8.4.4-1.7.3-3-.5-3-.9 0-1 1.6-.6 3 .8 2.8 3.3 6.3 5.6 7.5 1.4.7 2.6.5 2.6-.4 0-1-1.6-1.3-3.4-1-2.8.3-6.2 1.5-8.7 2.3Z",
                stroke: "#FC1313",
                strokeWidth: "1.6",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                fill: "none"
            })]
        }),
        l = () => (0, e.jsx)("span", {
            className: "absolute right-2 top-2 flex size-4 items-center justify-center rounded-full bg-black",
            children: (0, e.jsx)("svg", {
                width: "8",
                height: "8",
                viewBox: "0 0 8 8",
                fill: "none",
                children: (0, e.jsx)("path", {
                    d: "M1 1l6 6M7 1L1 7",
                    stroke: "white",
                    strokeWidth: "1.4",
                    strokeLinecap: "round"
                })
            })
        }),
        u = () => (0, e.jsx)("svg", {
            width: "20",
            height: "20",
            viewBox: "0 0 24 24",
            fill: "none",
            children: (0, e.jsx)("path", {
                d: "M12 4v16M4 12h16",
                stroke: "black",
                strokeOpacity: "0.75",
                strokeWidth: "1.5",
                strokeLinecap: "round"
            })
        }),
        h = () => (0, e.jsx)("svg", {
            width: "12",
            height: "18",
            viewBox: "0 0 12 18",
            fill: "none",
            children: (0, e.jsx)("path", {
                d: "M2 6.5 6 2.5l4 4M2 11.5l4 4 4-4",
                stroke: "black",
                strokeOpacity: "0.65",
                strokeWidth: "1.5",
                strokeLinecap: "round",
                strokeLinejoin: "round"
            })
        }),
        c = () => (0, e.jsx)("svg", {
            width: "18",
            height: "18",
            viewBox: "0 0 20 20",
            fill: "none",
            children: (0, e.jsx)("path", {
                d: "M10 16V4M10 4l-5.5 5.5M10 4l5.5 5.5",
                stroke: "white",
                strokeWidth: "1.6",
                strokeLinecap: "round",
                strokeLinejoin: "round"
            })
        }),
        d = t => (0, e.jsxs)("svg", {
            width: "76",
            height: "62",
            viewBox: "0 0 76 62",
            fill: "none",
            ...t,
            children: [(0, e.jsx)("path", {
                d: "M6 9a5 5 0 0 1 5-5h17l6 6h31a5 5 0 0 1 5 5v37a5 5 0 0 1-5 5H11a5 5 0 0 1-5-5V9Z",
                fill: "#3E97F4"
            }), (0, e.jsx)("path", {
                d: "M3 19a5 5 0 0 1 5-5h60a5 5 0 0 1 5 5v33a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V19Z",
                fill: "#74BCFF"
            }), (0, e.jsx)("rect", {
                x: "22",
                y: "23",
                width: "32",
                height: "25",
                rx: "3",
                fill: "#2E86E8"
            }), (0, e.jsx)("rect", {
                x: "26.5",
                y: "31",
                width: "23",
                height: "9",
                rx: "1",
                fill: "#A9D6FF"
            }), (0, e.jsx)("rect", {
                x: "26",
                y: "25.5",
                width: "3.5",
                height: "3",
                rx: "0.75",
                fill: "white"
            }), (0, e.jsx)("rect", {
                x: "32.5",
                y: "25.5",
                width: "3.5",
                height: "3",
                rx: "0.75",
                fill: "white"
            }), (0, e.jsx)("rect", {
                x: "39",
                y: "25.5",
                width: "3.5",
                height: "3",
                rx: "0.75",
                fill: "white"
            }), (0, e.jsx)("rect", {
                x: "45.5",
                y: "25.5",
                width: "3.5",
                height: "3",
                rx: "0.75",
                fill: "white"
            }), (0, e.jsx)("rect", {
                x: "26",
                y: "42.5",
                width: "3.5",
                height: "3",
                rx: "0.75",
                fill: "white"
            }), (0, e.jsx)("rect", {
                x: "32.5",
                y: "42.5",
                width: "3.5",
                height: "3",
                rx: "0.75",
                fill: "white"
            }), (0, e.jsx)("rect", {
                x: "39",
                y: "42.5",
                width: "3.5",
                height: "3",
                rx: "0.75",
                fill: "white"
            }), (0, e.jsx)("rect", {
                x: "45.5",
                y: "42.5",
                width: "3.5",
                height: "3",
                rx: "0.75",
                fill: "white"
            })]
        }),
        p = [{
            name: "Dispute Procedures.pdf",
            type: "PDF File",
            Icon: a
        }, {
            name: "Disputes_SOP.pdf",
            type: "PDF File",
            Icon: a
        }, {
            name: "Training Session.mp4",
            type: "Video File",
            Icon: t => (0, e.jsxs)("svg", {
                width: "30",
                height: "36",
                viewBox: "0 0 30 36",
                fill: "none",
                ...t,
                children: [(0, e.jsx)("path", {
                    d: "M2 2h17l9 9v23H2V2Z",
                    fill: "white",
                    stroke: "#3279FC",
                    strokeWidth: "2.2"
                }), (0, e.jsx)("path", {
                    d: "M19 2v9h9",
                    stroke: "#3279FC",
                    strokeWidth: "2.2",
                    fill: "none"
                }), (0, e.jsx)("path", {
                    d: "M12 18.5l8.5 5.25L12 29V18.5Z",
                    fill: "#3279FC"
                })]
            })
        }, {
            name: "Workflow Screenshots.png",
            type: "Screenshot",
            Icon: t => (0, e.jsxs)("svg", {
                width: "30",
                height: "36",
                viewBox: "0 0 30 36",
                fill: "none",
                ...t,
                children: [(0, e.jsx)("path", {
                    d: "M2 2h17l9 9v23H2V2Z",
                    fill: "white",
                    stroke: "#16A34A",
                    strokeWidth: "2.2"
                }), (0, e.jsx)("path", {
                    d: "M19 2v9h9",
                    stroke: "#16A34A",
                    strokeWidth: "2.2",
                    fill: "none"
                }), (0, e.jsx)("circle", {
                    cx: "10.5",
                    cy: "19",
                    r: "2",
                    fill: "#16A34A"
                }), (0, e.jsx)("path", {
                    d: "M6 29.5l6-7 4 4.5 3-3.5 5 6H6Z",
                    fill: "#16A34A"
                })]
            })
        }],
        f = {
            hidden: {
                opacity: 0,
                x: 0,
                y: 190,
                scale: 1
            },
            visible: {
                x: 0,
                y: [190, 0, 0],
                opacity: [0, 1, 0],
                scale: [1, 1, .55],
                transition: {
                    delay: .3,
                    duration: .95,
                    times: [0, .65, 1]
                }
            },
            fade: {
                opacity: 0,
                transition: {
                    duration: .45
                }
            }
        },
        m = {
            hidden: {
                opacity: 0,
                scale: .85,
                y: 12
            },
            visible: t => ({
                opacity: 1,
                scale: 1,
                y: 0,
                transition: {
                    delay: 1.3 + .15 * t,
                    type: "spring",
                    stiffness: 300,
                    damping: 24
                }
            }),
            fade: {
                opacity: 0,
                transition: {
                    duration: .45
                }
            }
        },
        v = ({
            file: t,
            index: i
        }) => (0, e.jsxs)(n.motion.div, {
            variants: m,
            custom: i,
            className: "relative flex w-[calc(50%-6px)] items-center gap-2.5 rounded-xl border border-black/15 bg-white py-2.5 pl-3 pr-7 max-sm:w-full",
            children: [(0, e.jsx)(t.Icon, {
                className: "h-auto w-6 shrink-0 max-sm:w-5"
            }), (0, e.jsxs)("div", {
                className: "flex min-w-0 flex-col gap-0.5",
                children: [(0, e.jsx)("span", {
                    className: "truncate text-[13px] font-medium leading-tight text-black",
                    children: t.name
                }), (0, e.jsx)("span", {
                    className: "text-[12px] leading-tight text-black/40",
                    children: t.type
                })]
            }), (0, e.jsx)(l, {})]
        }),
        y = t => new Promise(e => setTimeout(e, t));
    t.s(["default", 0, ({
        className: t
    }) => {
        let a = (0, i.useRef)(null),
            l = (0, s.useInView)(a, {
                amount: .5
            }),
            m = (0, r.useAnimationControls)();
        return (0, i.useEffect)(() => {
            if (!l) return;
            let t = !1;
            return (async () => {
                for (; !t && (m.set("hidden"), await m.start("visible"), !t) && (await y(2400), !t);) {
                    ;
                    await m.start("fade")
                }
            })(), () => {
                t = !0
            }
        }, [l, m]), (0, e.jsx)(n.motion.div, {
            ref: a,
            initial: "hidden",
            animate: m,
            className: (0, o.cn)("flex w-full max-w-[560px] flex-col items-center", t),
            children: (0, e.jsxs)("div", {
                className: "relative flex min-h-[280px] w-full flex-col justify-between gap-6 rounded-[28px] border border-[#1F1500]/10 bg-[#FDFDFC] p-5 shadow-[0_8px_40px_rgba(0,0,0,0.05),0_12px_32px_-16px_rgba(0,0,51,0.06)]",
                children: [(0, e.jsx)("div", {
                    className: "flex flex-wrap gap-3",
                    children: p.map((t, i) => (0, e.jsx)(v, {
                        file: t,
                        index: i
                    }, t.name))
                }), (0, e.jsxs)("div", {
                    className: "flex items-center justify-between",
                    children: [(0, e.jsx)(u, {}), (0, e.jsxs)("div", {
                        className: "flex items-center gap-4",
                        children: [(0, e.jsxs)("span", {
                            className: "flex items-center gap-1.5 text-[15px] text-black/70",
                            children: ["GPT 5.5 Medium", (0, e.jsx)(h, {})]
                        }), (0, e.jsx)("span", {
                            className: "flex size-11 items-center justify-center rounded-full bg-black max-sm:size-9",
                            children: (0, e.jsx)(c, {})
                        })]
                    })]
                }), (0, e.jsx)("div", {
                    className: "pointer-events-none absolute inset-0 flex items-center justify-center",
                    children: (0, e.jsxs)(n.motion.div, {
                        variants: f,
                        className: "flex flex-col items-center gap-3",
                        children: [(0, e.jsx)(d, {
                            className: "h-auto w-16"
                        }), (0, e.jsx)("span", {
                            className: "rounded-full bg-[#3279FC] px-4 py-2 text-[15px] font-medium text-white",
                            children: "SOPs & Recordings"
                        })]
                    })
                })]
            })
        })
    }])
}, 27805, (t, e, i) => {
    let n;
    var r = t.i(47167);
    "u" > typeof self ? self : t.e, n = t.r(71645), e.exports = (() => {
        var t = {
                2: (t, e, i) => {
                    var n = i(2199),
                        r = i(4664),
                        s = i(5950);
                    t.exports = function(t) {
                        return n(t, s, r)
                    }
                },
                79: (t, e, i) => {
                    var n = i(3702),
                        r = i(80),
                        s = i(4739),
                        o = i(8655),
                        a = i(1175);

                    function l(t) {
                        var e = -1,
                            i = null == t ? 0 : t.length;
                        for (this.clear(); ++e < i;) {
                            var n = t[e];
                            this.set(n[0], n[1])
                        }
                    }
                    l.prototype.clear = n, l.prototype.delete = r, l.prototype.get = s, l.prototype.has = o, l.prototype.set = a, t.exports = l
                },
                80: (t, e, i) => {
                    var n = i(6025),
                        r = Array.prototype.splice;
                    t.exports = function(t) {
                        var e = this.__data__,
                            i = n(e, t);
                        return !(i < 0 || (i == e.length - 1 ? e.pop() : r.call(e, i, 1), --this.size, 0))
                    }
                },
                270: (t, e, i) => {
                    var n = i(7068),
                        r = i(346);
                    t.exports = function t(e, i, s, o, a) {
                        return e === i || (null != e && null != i && (r(e) || r(i)) ? n(e, i, s, o, t, a) : e != e && i != i)
                    }
                },
                289: (t, e, i) => {
                    var n = i(2651);
                    t.exports = function(t) {
                        return n(this, t).get(t)
                    }
                },
                294: t => {
                    t.exports = function(t) {
                        return "number" == typeof t && t > -1 && t % 1 == 0 && t <= 0x1fffffffffffff
                    }
                },
                317: t => {
                    t.exports = function(t) {
                        var e = -1,
                            i = Array(t.size);
                        return t.forEach(function(t, n) {
                            i[++e] = [n, t]
                        }), i
                    }
                },
                346: t => {
                    t.exports = function(t) {
                        return null != t && "object" == typeof t
                    }
                },
                361: t => {
                    var e = /^(?:0|[1-9]\d*)$/;
                    t.exports = function(t, i) {
                        var n = typeof t;
                        return !!(i = null == i ? 0x1fffffffffffff : i) && ("number" == n || "symbol" != n && e.test(t)) && t > -1 && t % 1 == 0 && t < i
                    }
                },
                392: t => {
                    t.exports = function(t, e) {
                        return null == t ? void 0 : t[e]
                    }
                },
                659: (t, e, i) => {
                    var n = i(1873),
                        r = Object.prototype,
                        s = r.hasOwnProperty,
                        o = r.toString,
                        a = n ? n.toStringTag : void 0;
                    t.exports = function(t) {
                        var e = s.call(t, a),
                            i = t[a];
                        try {
                            t[a] = void 0;
                            var n = !0
                        } catch (t) {}
                        var r = o.call(t);
                        return n && (e ? t[a] = i : delete t[a]), r
                    }
                },
                689: (t, e, i) => {
                    var n = i(2),
                        r = Object.prototype.hasOwnProperty;
                    t.exports = function(t, e, i, s, o, a) {
                        var l = 1 & i,
                            u = n(t),
                            h = u.length;
                        if (h != n(e).length && !l) return !1;
                        for (var c = h; c--;) {
                            var d = u[c];
                            if (!(l ? d in e : r.call(e, d))) return !1
                        }
                        var p = a.get(t),
                            f = a.get(e);
                        if (p && f) return p == e && f == t;
                        var m = !0;
                        a.set(t, e), a.set(e, t);
                        for (var v = l; ++c < h;) {
                            var y = t[d = u[c]],
                                g = e[d];
                            if (s) var x = l ? s(g, y, d, e, t, a) : s(y, g, d, t, e, a);
                            if (!(void 0 === x ? y === g || o(y, g, i, s, a) : x)) {
                                m = !1;
                                break
                            }
                            v || (v = "constructor" == d)
                        }
                        if (m && !v) {
                            var b = t.constructor,
                                w = e.constructor;
                            b == w || !("constructor" in t) || !("constructor" in e) || "function" == typeof b && b instanceof b && "function" == typeof w && w instanceof w || (m = !1)
                        }
                        return a.delete(t), a.delete(e), m
                    }
                },
                695: (t, e, i) => {
                    var n = i(8096),
                        r = i(2428),
                        s = i(6449),
                        o = i(3656),
                        a = i(361),
                        l = i(7167),
                        u = Object.prototype.hasOwnProperty;
                    t.exports = function(t, e) {
                        var i = s(t),
                            h = !i && r(t),
                            c = !i && !h && o(t),
                            d = !i && !h && !c && l(t),
                            p = i || h || c || d,
                            f = p ? n(t.length, String) : [],
                            m = f.length;
                        for (var v in t) !e && !u.call(t, v) || p && ("length" == v || c && ("offset" == v || "parent" == v) || d && ("buffer" == v || "byteLength" == v || "byteOffset" == v) || a(v, m)) || f.push(v);
                        return f
                    }
                },
                938: t => {
                    t.exports = function(t) {
                        var e = this.__data__,
                            i = e.delete(t);
                        return this.size = e.size, i
                    }
                },
                945: (t, e, i) => {
                    var n = i(79),
                        r = i(8223),
                        s = i(3661);
                    t.exports = function(t, e) {
                        var i = this.__data__;
                        if (i instanceof n) {
                            var o = i.__data__;
                            if (!r || o.length < 199) return o.push([t, e]), this.size = ++i.size, this;
                            i = this.__data__ = new s(o)
                        }
                        return i.set(t, e), this.size = i.size, this
                    }
                },
                1042: (t, e, i) => {
                    t.exports = i(6110)(Object, "create")
                },
                1175: (t, e, i) => {
                    var n = i(6025);
                    t.exports = function(t, e) {
                        var i = this.__data__,
                            r = n(i, t);
                        return r < 0 ? (++this.size, i.push([t, e])) : i[r][1] = e, this
                    }
                },
                1380: t => {
                    t.exports = function(t) {
                        return this.__data__.set(t, "__lodash_hash_undefined__"), this
                    }
                },
                1420: (t, e, i) => {
                    var n = i(79);
                    t.exports = function() {
                        this.__data__ = new n, this.size = 0
                    }
                },
                1459: t => {
                    t.exports = function(t) {
                        return this.__data__.has(t)
                    }
                },
                1549: (t, e, i) => {
                    var n = i(2032),
                        r = i(3862),
                        s = i(6721),
                        o = i(2749),
                        a = i(5749);

                    function l(t) {
                        var e = -1,
                            i = null == t ? 0 : t.length;
                        for (this.clear(); ++e < i;) {
                            var n = t[e];
                            this.set(n[0], n[1])
                        }
                    }
                    l.prototype.clear = n, l.prototype.delete = r, l.prototype.get = s, l.prototype.has = o, l.prototype.set = a, t.exports = l
                },
                1873: (t, e, i) => {
                    t.exports = i(9325).Symbol
                },
                1882: (t, e, i) => {
                    var n = i(2552),
                        r = i(3805);
                    t.exports = function(t) {
                        if (!r(t)) return !1;
                        var e = n(t);
                        return "[object Function]" == e || "[object GeneratorFunction]" == e || "[object AsyncFunction]" == e || "[object Proxy]" == e
                    }
                },
                1986: (t, e, i) => {
                    var n = i(1873),
                        r = i(7828),
                        s = i(5288),
                        o = i(5911),
                        a = i(317),
                        l = i(4247),
                        u = n ? n.prototype : void 0,
                        h = u ? u.valueOf : void 0;
                    t.exports = function(t, e, i, n, u, c, d) {
                        switch (i) {
                            case "[object DataView]":
                                if (t.byteLength != e.byteLength || t.byteOffset != e.byteOffset) break;
                                t = t.buffer, e = e.buffer;
                            case "[object ArrayBuffer]":
                                return !(t.byteLength != e.byteLength || !c(new r(t), new r(e)));
                            case "[object Boolean]":
                            case "[object Date]":
                            case "[object Number]":
                                return s(+t, +e);
                            case "[object Error]":
                                return t.name == e.name && t.message == e.message;
                            case "[object RegExp]":
                            case "[object String]":
                                return t == e + "";
                            case "[object Map]":
                                var p = a;
                            case "[object Set]":
                                var f = 1 & n;
                                if (p || (p = l), t.size != e.size && !f) break;
                                var m = d.get(t);
                                if (m) return m == e;
                                n |= 2, d.set(t, e);
                                var v = o(p(t), p(e), n, u, c, d);
                                return d.delete(t), v;
                            case "[object Symbol]":
                                if (h) return h.call(t) == h.call(e)
                        }
                        return !1
                    }
                },
                2032: (t, e, i) => {
                    var n = i(1042);
                    t.exports = function() {
                        this.__data__ = n ? n(null) : {}, this.size = 0
                    }
                },
                2199: (t, e, i) => {
                    var n = i(4528),
                        r = i(6449);
                    t.exports = function(t, e, i) {
                        var s = e(t);
                        return r(t) ? s : n(s, i(t))
                    }
                },
                2404: (t, e, i) => {
                    var n = i(270);
                    t.exports = function(t, e) {
                        return n(t, e)
                    }
                },
                2428: (t, e, i) => {
                    var n = i(7534),
                        r = i(346),
                        s = Object.prototype,
                        o = s.hasOwnProperty,
                        a = s.propertyIsEnumerable;
                    t.exports = n(function() {
                        return arguments
                    }()) ? n : function(t) {
                        return r(t) && o.call(t, "callee") && !a.call(t, "callee")
                    }
                },
                2552: (t, e, i) => {
                    var n = i(1873),
                        r = i(659),
                        s = i(9350),
                        o = n ? n.toStringTag : void 0;
                    t.exports = function(t) {
                        return null == t ? void 0 === t ? "[object Undefined]" : "[object Null]" : o && o in Object(t) ? r(t) : s(t)
                    }
                },
                2651: (t, e, i) => {
                    var n = i(4218);
                    t.exports = function(t, e) {
                        var i = t.__data__;
                        return n(e) ? i["string" == typeof e ? "string" : "hash"] : i.map
                    }
                },
                2749: (t, e, i) => {
                    var n = i(1042),
                        r = Object.prototype.hasOwnProperty;
                    t.exports = function(t) {
                        var e = this.__data__;
                        return n ? void 0 !== e[t] : r.call(e, t)
                    }
                },
                2804: (t, e, i) => {
                    t.exports = i(6110)(i(9325), "Promise")
                },
                2949: (t, e, i) => {
                    var n = i(2651);
                    t.exports = function(t, e) {
                        var i = n(this, t),
                            r = i.size;
                        return i.set(t, e), this.size += +(i.size != r), this
                    }
                },
                3040: (t, e, i) => {
                    var n = i(1549),
                        r = i(79),
                        s = i(8223);
                    t.exports = function() {
                        this.size = 0, this.__data__ = {
                            hash: new n,
                            map: new(s || r),
                            string: new n
                        }
                    }
                },
                3146: (t, e, i) => {
                    for (var n = i(3491), r = "u" < typeof window ? i.g : window, s = ["moz", "webkit"], o = "AnimationFrame", a = r["request" + o], l = r["cancel" + o] || r["cancelRequest" + o], u = 0; !a && u < s.length; u++) a = r[s[u] + "Request" + o], l = r[s[u] + "Cancel" + o] || r[s[u] + "CancelRequest" + o];
                    if (!a || !l) {
                        var h = 0,
                            c = 0,
                            d = [],
                            p = 1e3 / 60;
                        a = function(t) {
                            if (0 === d.length) {
                                var e = n(),
                                    i = Math.max(0, p - (e - h));
                                h = i + e, setTimeout(function() {
                                    var t = d.slice(0);
                                    d.length = 0;
                                    for (var e = 0; e < t.length; e++)
                                        if (!t[e].cancelled) try {
                                            t[e].callback(h)
                                        } catch (t) {
                                            setTimeout(function() {
                                                throw t
                                            }, 0)
                                        }
                                }, Math.round(i))
                            }
                            return d.push({
                                handle: ++c,
                                callback: t,
                                cancelled: !1
                            }), c
                        }, l = function(t) {
                            for (var e = 0; e < d.length; e++) d[e].handle === t && (d[e].cancelled = !0)
                        }
                    }
                    t.exports = function(t) {
                        return a.call(r, t)
                    }, t.exports.cancel = function() {
                        l.apply(r, arguments)
                    }, t.exports.polyfill = function(t) {
                        t || (t = r), t.requestAnimationFrame = a, t.cancelAnimationFrame = l
                    }
                },
                3345: t => {
                    t.exports = function() {
                        return []
                    }
                },
                3491: function(t) {
                    (function() {
                        var e, i, n, s;
                        "u" > typeof performance && null !== performance && performance.now ? t.exports = function() {
                            return performance.now()
                        } : void 0 !== r.default && null !== r.default && r.default.hrtime ? (t.exports = function() {
                            return (e() - s) / 1e6
                        }, i = r.default.hrtime, s = (e = function() {
                            var t;
                            return 1e9 * (t = i())[0] + t[1]
                        })() - 1e9 * r.default.uptime()) : Date.now ? (t.exports = function() {
                            return Date.now() - n
                        }, n = Date.now()) : (t.exports = function() {
                            return (new Date).getTime() - n
                        }, n = (new Date).getTime())
                    }).call(this)
                },
                3605: t => {
                    t.exports = function(t) {
                        return this.__data__.get(t)
                    }
                },
                3650: (t, e, i) => {
                    t.exports = i(4335)(Object.keys, Object)
                },
                3656: (t, e, i) => {
                    t = i.nmd(t);
                    var n = i(9325),
                        r = i(9935),
                        s = e && !e.nodeType && e,
                        o = s && t && !t.nodeType && t,
                        a = o && o.exports === s ? n.Buffer : void 0,
                        l = (a ? a.isBuffer : void 0) || r;
                    t.exports = l
                },
                3661: (t, e, i) => {
                    var n = i(3040),
                        r = i(7670),
                        s = i(289),
                        o = i(4509),
                        a = i(2949);

                    function l(t) {
                        var e = -1,
                            i = null == t ? 0 : t.length;
                        for (this.clear(); ++e < i;) {
                            var n = t[e];
                            this.set(n[0], n[1])
                        }
                    }
                    l.prototype.clear = n, l.prototype.delete = r, l.prototype.get = s, l.prototype.has = o, l.prototype.set = a, t.exports = l
                },
                3702: t => {
                    t.exports = function() {
                        this.__data__ = [], this.size = 0
                    }
                },
                3805: t => {
                    t.exports = function(t) {
                        var e = typeof t;
                        return null != t && ("object" == e || "function" == e)
                    }
                },
                3862: t => {
                    t.exports = function(t) {
                        var e = this.has(t) && delete this.__data__[t];
                        return this.size -= !!e, e
                    }
                },
                4218: t => {
                    t.exports = function(t) {
                        var e = typeof t;
                        return "string" == e || "number" == e || "symbol" == e || "boolean" == e ? "__proto__" !== t : null === t
                    }
                },
                4247: t => {
                    t.exports = function(t) {
                        var e = -1,
                            i = Array(t.size);
                        return t.forEach(function(t) {
                            i[++e] = t
                        }), i
                    }
                },
                4248: t => {
                    t.exports = function(t, e) {
                        for (var i = -1, n = null == t ? 0 : t.length; ++i < n;)
                            if (e(t[i], i, t)) return !0;
                        return !1
                    }
                },
                4335: t => {
                    t.exports = function(t, e) {
                        return function(i) {
                            return t(e(i))
                        }
                    }
                },
                4509: (t, e, i) => {
                    var n = i(2651);
                    t.exports = function(t) {
                        return n(this, t).has(t)
                    }
                },
                4528: t => {
                    t.exports = function(t, e) {
                        for (var i = -1, n = e.length, r = t.length; ++i < n;) t[r + i] = e[i];
                        return t
                    }
                },
                4664: (t, e, i) => {
                    var n = i(9770),
                        r = i(3345),
                        s = Object.prototype.propertyIsEnumerable,
                        o = Object.getOwnPropertySymbols;
                    t.exports = o ? function(t) {
                        return null == t ? [] : n(o(t = Object(t)), function(e) {
                            return s.call(t, e)
                        })
                    } : r
                },
                4739: (t, e, i) => {
                    var n = i(6025);
                    t.exports = function(t) {
                        var e = this.__data__,
                            i = n(e, t);
                        return i < 0 ? void 0 : e[i][1]
                    }
                },
                4840: (t, e, i) => {
                    t.exports = "object" == typeof i.g && i.g && i.g.Object === Object && i.g
                },
                4894: (t, e, i) => {
                    var n = i(1882),
                        r = i(294);
                    t.exports = function(t) {
                        return null != t && r(t.length) && !n(t)
                    }
                },
                4901: (t, e, i) => {
                    var n = i(2552),
                        r = i(294),
                        s = i(346),
                        o = {};
                    o["[object Float32Array]"] = o["[object Float64Array]"] = o["[object Int8Array]"] = o["[object Int16Array]"] = o["[object Int32Array]"] = o["[object Uint8Array]"] = o["[object Uint8ClampedArray]"] = o["[object Uint16Array]"] = o["[object Uint32Array]"] = !0, o["[object Arguments]"] = o["[object Array]"] = o["[object ArrayBuffer]"] = o["[object Boolean]"] = o["[object DataView]"] = o["[object Date]"] = o["[object Error]"] = o["[object Function]"] = o["[object Map]"] = o["[object Number]"] = o["[object Object]"] = o["[object RegExp]"] = o["[object Set]"] = o["[object String]"] = o["[object WeakMap]"] = !1, t.exports = function(t) {
                        return s(t) && r(t.length) && !!o[n(t)]
                    }
                },
                5083: (t, e, i) => {
                    var n = i(1882),
                        r = i(7296),
                        s = i(3805),
                        o = i(7473),
                        a = /^\[object .+?Constructor\]$/,
                        l = Object.prototype,
                        u = Function.prototype.toString,
                        h = l.hasOwnProperty,
                        c = RegExp("^" + u.call(h).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
                    t.exports = function(t) {
                        return !(!s(t) || r(t)) && (n(t) ? c : a).test(o(t))
                    }
                },
                5288: t => {
                    t.exports = function(t, e) {
                        return t === e || t != t && e != e
                    }
                },
                5481: (t, e, i) => {
                    t.exports = i(9325)["__core-js_shared__"]
                },
                5527: t => {
                    var e = Object.prototype;
                    t.exports = function(t) {
                        var i = t && t.constructor;
                        return t === ("function" == typeof i && i.prototype || e)
                    }
                },
                5580: (t, e, i) => {
                    t.exports = i(6110)(i(9325), "DataView")
                },
                5749: (t, e, i) => {
                    var n = i(1042);
                    t.exports = function(t, e) {
                        var i = this.__data__;
                        return this.size += +!this.has(t), i[t] = n && void 0 === e ? "__lodash_hash_undefined__" : e, this
                    }
                },
                5861: (t, e, i) => {
                    var n = i(5580),
                        r = i(8223),
                        s = i(2804),
                        o = i(6545),
                        a = i(8303),
                        l = i(2552),
                        u = i(7473),
                        h = "[object Map]",
                        c = "[object Promise]",
                        d = "[object Set]",
                        p = "[object WeakMap]",
                        f = "[object DataView]",
                        m = u(n),
                        v = u(r),
                        y = u(s),
                        g = u(o),
                        x = u(a),
                        b = l;
                    (n && b(new n(new ArrayBuffer(1))) != f || r && b(new r) != h || s && b(s.resolve()) != c || o && b(new o) != d || a && b(new a) != p) && (b = function(t) {
                        var e = l(t),
                            i = "[object Object]" == e ? t.constructor : void 0,
                            n = i ? u(i) : "";
                        if (n) switch (n) {
                            case m:
                                return f;
                            case v:
                                return h;
                            case y:
                                return c;
                            case g:
                                return d;
                            case x:
                                return p
                        }
                        return e
                    }), t.exports = b
                },
                5911: (t, e, i) => {
                    var n = i(8859),
                        r = i(4248),
                        s = i(9219);
                    t.exports = function(t, e, i, o, a, l) {
                        var u = 1 & i,
                            h = t.length,
                            c = e.length;
                        if (h != c && !(u && c > h)) return !1;
                        var d = l.get(t),
                            p = l.get(e);
                        if (d && p) return d == e && p == t;
                        var f = -1,
                            m = !0,
                            v = 2 & i ? new n : void 0;
                        for (l.set(t, e), l.set(e, t); ++f < h;) {
                            var y = t[f],
                                g = e[f];
                            if (o) var x = u ? o(g, y, f, e, t, l) : o(y, g, f, t, e, l);
                            if (void 0 !== x) {
                                if (x) continue;
                                m = !1;
                                break
                            }
                            if (v) {
                                if (!r(e, function(t, e) {
                                        if (!s(v, e) && (y === t || a(y, t, i, o, l))) return v.push(e)
                                    })) {
                                    m = !1;
                                    break
                                }
                            } else if (y !== g && !a(y, g, i, o, l)) {
                                m = !1;
                                break
                            }
                        }
                        return l.delete(t), l.delete(e), m
                    }
                },
                5950: (t, e, i) => {
                    var n = i(695),
                        r = i(8984),
                        s = i(4894);
                    t.exports = function(t) {
                        return s(t) ? n(t) : r(t)
                    }
                },
                6009: (t, e, i) => {
                    t = i.nmd(t);
                    var n = i(4840),
                        r = e && !e.nodeType && e,
                        s = r && t && !t.nodeType && t,
                        o = s && s.exports === r && n.process,
                        a = function() {
                            try {
                                return s && s.require && s.require("util").types || o && o.binding && o.binding("util")
                            } catch (t) {}
                        }();
                    t.exports = a
                },
                6025: (t, e, i) => {
                    var n = i(5288);
                    t.exports = function(t, e) {
                        for (var i = t.length; i--;)
                            if (n(t[i][0], e)) return i;
                        return -1
                    }
                },
                6110: (t, e, i) => {
                    var n = i(5083),
                        r = i(392);
                    t.exports = function(t, e) {
                        var i = r(t, e);
                        return n(i) ? i : void 0
                    }
                },
                6449: t => {
                    t.exports = Array.isArray
                },
                6545: (t, e, i) => {
                    t.exports = i(6110)(i(9325), "Set")
                },
                6721: (t, e, i) => {
                    var n = i(1042),
                        r = Object.prototype.hasOwnProperty;
                    t.exports = function(t) {
                        var e = this.__data__;
                        if (n) {
                            var i = e[t];
                            return "__lodash_hash_undefined__" === i ? void 0 : i
                        }
                        return r.call(e, t) ? e[t] : void 0
                    }
                },
                7068: (t, e, i) => {
                    var n = i(7217),
                        r = i(5911),
                        s = i(1986),
                        o = i(689),
                        a = i(5861),
                        l = i(6449),
                        u = i(3656),
                        h = i(7167),
                        c = "[object Arguments]",
                        d = "[object Array]",
                        p = "[object Object]",
                        f = Object.prototype.hasOwnProperty;
                    t.exports = function(t, e, i, m, v, y) {
                        var g = l(t),
                            x = l(e),
                            b = g ? d : a(t),
                            w = x ? d : a(e),
                            T = (b = b == c ? p : b) == p,
                            S = (w = w == c ? p : w) == p,
                            P = b == w;
                        if (P && u(t)) {
                            if (!u(e)) return !1;
                            g = !0, T = !1
                        }
                        if (P && !T) return y || (y = new n), g || h(t) ? r(t, e, i, m, v, y) : s(t, e, b, i, m, v, y);
                        if (!(1 & i)) {
                            var j = T && f.call(t, "__wrapped__"),
                                E = S && f.call(e, "__wrapped__");
                            if (j || E) {
                                var A = j ? t.value() : t,
                                    k = E ? e.value() : e;
                                return y || (y = new n), v(A, k, i, m, y)
                            }
                        }
                        return !!P && (y || (y = new n), o(t, e, i, m, v, y))
                    }
                },
                7167: (t, e, i) => {
                    var n = i(4901),
                        r = i(7301),
                        s = i(6009),
                        o = s && s.isTypedArray;
                    t.exports = o ? r(o) : n
                },
                7217: (t, e, i) => {
                    var n = i(79),
                        r = i(1420),
                        s = i(938),
                        o = i(3605),
                        a = i(9817),
                        l = i(945);

                    function u(t) {
                        var e = this.__data__ = new n(t);
                        this.size = e.size
                    }
                    u.prototype.clear = r, u.prototype.delete = s, u.prototype.get = o, u.prototype.has = a, u.prototype.set = l, t.exports = u
                },
                7296: (t, e, i) => {
                    var n, r = i(5481),
                        s = (n = /[^.]+$/.exec(r && r.keys && r.keys.IE_PROTO || "")) ? "Symbol(src)_1." + n : "";
                    t.exports = function(t) {
                        return !!s && s in t
                    }
                },
                7301: t => {
                    t.exports = function(t) {
                        return function(e) {
                            return t(e)
                        }
                    }
                },
                7473: t => {
                    var e = Function.prototype.toString;
                    t.exports = function(t) {
                        if (null != t) {
                            try {
                                return e.call(t)
                            } catch (t) {}
                            try {
                                return t + ""
                            } catch (t) {}
                        }
                        return ""
                    }
                },
                7534: (t, e, i) => {
                    var n = i(2552),
                        r = i(346);
                    t.exports = function(t) {
                        return r(t) && "[object Arguments]" == n(t)
                    }
                },
                7670: (t, e, i) => {
                    var n = i(2651);
                    t.exports = function(t) {
                        var e = n(this, t).delete(t);
                        return this.size -= !!e, e
                    }
                },
                7828: (t, e, i) => {
                    t.exports = i(9325).Uint8Array
                },
                8096: t => {
                    t.exports = function(t, e) {
                        for (var i = -1, n = Array(t); ++i < t;) n[i] = e(i);
                        return n
                    }
                },
                8223: (t, e, i) => {
                    t.exports = i(6110)(i(9325), "Map")
                },
                8303: (t, e, i) => {
                    t.exports = i(6110)(i(9325), "WeakMap")
                },
                8655: (t, e, i) => {
                    var n = i(6025);
                    t.exports = function(t) {
                        return n(this.__data__, t) > -1
                    }
                },
                8859: (t, e, i) => {
                    var n = i(3661),
                        r = i(1380),
                        s = i(1459);

                    function o(t) {
                        var e = -1,
                            i = null == t ? 0 : t.length;
                        for (this.__data__ = new n; ++e < i;) this.add(t[e])
                    }
                    o.prototype.add = o.prototype.push = r, o.prototype.has = s, t.exports = o
                },
                8984: (t, e, i) => {
                    var n = i(5527),
                        r = i(3650),
                        s = Object.prototype.hasOwnProperty;
                    t.exports = function(t) {
                        if (!n(t)) return r(t);
                        var e = [];
                        for (var i in Object(t)) s.call(t, i) && "constructor" != i && e.push(i);
                        return e
                    }
                },
                9155: t => {
                    "use strict";
                    t.exports = n
                },
                9219: t => {
                    t.exports = function(t, e) {
                        return t.has(e)
                    }
                },
                9325: (t, e, i) => {
                    var n = i(4840),
                        r = "object" == typeof self && self && self.Object === Object && self;
                    t.exports = n || r || Function("return this")()
                },
                9350: t => {
                    var e = Object.prototype.toString;
                    t.exports = function(t) {
                        return e.call(t)
                    }
                },
                9770: t => {
                    t.exports = function(t, e) {
                        for (var i = -1, n = null == t ? 0 : t.length, r = 0, s = []; ++i < n;) {
                            var o = t[i];
                            e(o, i, t) && (s[r++] = o)
                        }
                        return s
                    }
                },
                9817: t => {
                    t.exports = function(t) {
                        return this.__data__.has(t)
                    }
                },
                9905: (t, e, i) => {
                    "use strict";
                    i.d(e, {
                        default: () => E
                    });
                    var n = i(3146),
                        r = i.n(n);
                    let s = function(t) {
                            return new RegExp(/<[a-z][\s\S]*>/i).test(t)
                        },
                        o = function(t, e) {
                            return Math.floor(Math.random() * (e - t + 1)) + t
                        };
                    var a = "TYPE_CHARACTER",
                        l = "REMOVE_CHARACTER",
                        u = "REMOVE_ALL",
                        h = "REMOVE_LAST_VISIBLE_NODE",
                        c = "PAUSE_FOR",
                        d = "CALL_FUNCTION",
                        p = "ADD_HTML_TAG_ELEMENT",
                        f = "CHANGE_DELETE_SPEED",
                        m = "CHANGE_DELAY",
                        v = "CHANGE_CURSOR",
                        y = "PASTE_STRING",
                        g = "HTML_TAG";

                    function x(t) {
                        return (x = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                            return typeof t
                        } : function(t) {
                            return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                        })(t)
                    }

                    function b(t, e) {
                        var i = Object.keys(t);
                        if (Object.getOwnPropertySymbols) {
                            var n = Object.getOwnPropertySymbols(t);
                            e && (n = n.filter(function(e) {
                                return Object.getOwnPropertyDescriptor(t, e).enumerable
                            })), i.push.apply(i, n)
                        }
                        return i
                    }

                    function w(t) {
                        for (var e = 1; e < arguments.length; e++) {
                            var i = null != arguments[e] ? arguments[e] : {};
                            e % 2 ? b(Object(i), !0).forEach(function(e) {
                                P(t, e, i[e])
                            }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(i)) : b(Object(i)).forEach(function(e) {
                                Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(i, e))
                            })
                        }
                        return t
                    }

                    function T(t) {
                        return function(t) {
                            if (Array.isArray(t)) return S(t)
                        }(t) || function(t) {
                            if ("u" > typeof Symbol && null != t[Symbol.iterator] || null != t["@@iterator"]) return Array.from(t)
                        }(t) || function(t) {
                            if (t) {
                                if ("string" == typeof t) return S(t, void 0);
                                var e = ({}).toString.call(t).slice(8, -1);
                                return "Object" === e && t.constructor && (e = t.constructor.name), "Map" === e || "Set" === e ? Array.from(t) : "Arguments" === e || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e) ? S(t, void 0) : void 0
                            }
                        }(t) || function() {
                            throw TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                        }()
                    }

                    function S(t, e) {
                        (null == e || e > t.length) && (e = t.length);
                        for (var i = 0, n = Array(e); i < e; i++) n[i] = t[i];
                        return n
                    }

                    function P(t, e, i) {
                        return (e = j(e)) in t ? Object.defineProperty(t, e, {
                            value: i,
                            enumerable: !0,
                            configurable: !0,
                            writable: !0
                        }) : t[e] = i, t
                    }

                    function j(t) {
                        var e = function(t) {
                            if ("object" != x(t) || !t) return t;
                            var e = t[Symbol.toPrimitive];
                            if (void 0 !== e) {
                                var i = e.call(t, "string");
                                if ("object" != x(i)) return i;
                                throw TypeError("@@toPrimitive must return a primitive value.")
                            }
                            return String(t)
                        }(t);
                        return "symbol" == x(e) ? e : e + ""
                    }
                    let E = function() {
                        var t;

                        function e(t, i) {
                            var x = this;
                            if (function(t, e) {
                                    if (!(t instanceof e)) throw TypeError("Cannot call a class as a function")
                                }(this, e), P(this, "state", {
                                    cursorAnimation: null,
                                    lastFrameTime: null,
                                    pauseUntil: null,
                                    eventQueue: [],
                                    eventLoop: null,
                                    eventLoopPaused: !1,
                                    reverseCalledEvents: [],
                                    calledEvents: [],
                                    visibleNodes: [],
                                    initialOptions: null,
                                    elements: {
                                        container: null,
                                        wrapper: document.createElement("span"),
                                        cursor: document.createElement("span")
                                    }
                                }), P(this, "options", {
                                    strings: null,
                                    cursor: "|",
                                    delay: "natural",
                                    pauseFor: 1500,
                                    deleteSpeed: "natural",
                                    loop: !1,
                                    autoStart: !1,
                                    devMode: !1,
                                    skipAddStyles: !1,
                                    wrapperClassName: "Typewriter__wrapper",
                                    cursorClassName: "Typewriter__cursor",
                                    stringSplitter: null,
                                    onCreateTextNode: null,
                                    onRemoveNode: null
                                }), P(this, "setupWrapperElement", function() {
                                    x.state.elements.container && (x.state.elements.wrapper.className = x.options.wrapperClassName, x.state.elements.cursor.className = x.options.cursorClassName, x.state.elements.cursor.innerHTML = x.options.cursor, x.state.elements.container.innerHTML = "", x.state.elements.container.appendChild(x.state.elements.wrapper), x.state.elements.container.appendChild(x.state.elements.cursor))
                                }), P(this, "start", function() {
                                    return x.state.eventLoopPaused = !1, x.runEventLoop(), x
                                }), P(this, "pause", function() {
                                    return x.state.eventLoopPaused = !0, x
                                }), P(this, "stop", function() {
                                    return x.state.eventLoop && ((0, n.cancel)(x.state.eventLoop), x.state.eventLoop = null), x
                                }), P(this, "pauseFor", function(t) {
                                    return x.addEventToQueue(c, {
                                        ms: t
                                    }), x
                                }), P(this, "typeOutAllStrings", function() {
                                    return "string" == typeof x.options.strings ? x.typeString(x.options.strings).pauseFor(x.options.pauseFor) : x.options.strings.forEach(function(t) {
                                        x.typeString(t).pauseFor(x.options.pauseFor).deleteAll(x.options.deleteSpeed)
                                    }), x
                                }), P(this, "typeString", function(t) {
                                    var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
                                    if (s(t)) return x.typeOutHTMLString(t, e);
                                    if (t) {
                                        var i = (x.options || {}).stringSplitter,
                                            n = "function" == typeof i ? i(t) : t.split("");
                                        x.typeCharacters(n, e)
                                    }
                                    return x
                                }), P(this, "pasteString", function(t) {
                                    var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
                                    return s(t) ? x.typeOutHTMLString(t, e, !0) : (t && x.addEventToQueue(y, {
                                        character: t,
                                        node: e
                                    }), x)
                                }), P(this, "typeOutHTMLString", function(t) {
                                    var e, i = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
                                        n = arguments.length > 2 ? arguments[2] : void 0,
                                        r = ((e = document.createElement("div")).innerHTML = t, e.childNodes);
                                    if (r.length > 0)
                                        for (var s = 0; s < r.length; s++) {
                                            var o = r[s],
                                                a = o.innerHTML;
                                            o && 3 !== o.nodeType ? (o.innerHTML = "", x.addEventToQueue(p, {
                                                node: o,
                                                parentNode: i
                                            }), n ? x.pasteString(a, o) : x.typeString(a, o)) : o.textContent && (n ? x.pasteString(o.textContent, i) : x.typeString(o.textContent, i))
                                        }
                                    return x
                                }), P(this, "deleteAll", function() {
                                    var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "natural";
                                    return x.addEventToQueue(u, {
                                        speed: t
                                    }), x
                                }), P(this, "changeDeleteSpeed", function(t) {
                                    if (!t) throw Error("Must provide new delete speed");
                                    return x.addEventToQueue(f, {
                                        speed: t
                                    }), x
                                }), P(this, "changeDelay", function(t) {
                                    if (!t) throw Error("Must provide new delay");
                                    return x.addEventToQueue(m, {
                                        delay: t
                                    }), x
                                }), P(this, "changeCursor", function(t) {
                                    if (!t) throw Error("Must provide new cursor");
                                    return x.addEventToQueue(v, {
                                        cursor: t
                                    }), x
                                }), P(this, "deleteChars", function(t) {
                                    if (!t) throw Error("Must provide amount of characters to delete");
                                    for (var e = 0; e < t; e++) x.addEventToQueue(l);
                                    return x
                                }), P(this, "callFunction", function(t, e) {
                                    if (!t || "function" != typeof t) throw Error("Callback must be a function");
                                    return x.addEventToQueue(d, {
                                        cb: t,
                                        thisArg: e
                                    }), x
                                }), P(this, "typeCharacters", function(t) {
                                    var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
                                    if (!t || !Array.isArray(t)) throw Error("Characters must be an array");
                                    return t.forEach(function(t) {
                                        x.addEventToQueue(a, {
                                            character: t,
                                            node: e
                                        })
                                    }), x
                                }), P(this, "removeCharacters", function(t) {
                                    if (!t || !Array.isArray(t)) throw Error("Characters must be an array");
                                    return t.forEach(function() {
                                        x.addEventToQueue(l)
                                    }), x
                                }), P(this, "addEventToQueue", function(t, e) {
                                    var i = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
                                    return x.addEventToStateProperty(t, e, i, "eventQueue")
                                }), P(this, "addReverseCalledEvent", function(t, e) {
                                    var i = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
                                    return x.options.loop ? x.addEventToStateProperty(t, e, i, "reverseCalledEvents") : x
                                }), P(this, "addEventToStateProperty", function(t, e) {
                                    var i = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
                                        n = arguments.length > 3 ? arguments[3] : void 0,
                                        r = {
                                            eventName: t,
                                            eventArgs: e || {}
                                        };
                                    return x.state[n] = i ? [r].concat(T(x.state[n])) : [].concat(T(x.state[n]), [r]), x
                                }), P(this, "runEventLoop", function() {
                                    x.state.lastFrameTime || (x.state.lastFrameTime = Date.now());
                                    var t = Date.now(),
                                        e = t - x.state.lastFrameTime;
                                    if (!x.state.eventQueue.length) {
                                        if (!x.options.loop) return;
                                        x.state.eventQueue = T(x.state.calledEvents), x.state.calledEvents = [], x.options = w({}, x.state.initialOptions)
                                    }
                                    if (x.state.eventLoop = r()(x.runEventLoop), !x.state.eventLoopPaused) {
                                        if (x.state.pauseUntil) {
                                            if (t < x.state.pauseUntil) return;
                                            x.state.pauseUntil = null
                                        }
                                        var i, n = T(x.state.eventQueue),
                                            s = n.shift();
                                        if (!(e <= (i = s.eventName === h || s.eventName === l ? "natural" === x.options.deleteSpeed ? o(40, 80) : x.options.deleteSpeed : "natural" === x.options.delay ? o(120, 160) : x.options.delay))) {
                                            var b = s.eventName,
                                                S = s.eventArgs;
                                            switch (x.logInDevMode({
                                                    currentEvent: s,
                                                    state: x.state,
                                                    delay: i
                                                }), b) {
                                                case y:
                                                case a:
                                                    var P = S.character,
                                                        j = S.node,
                                                        E = document.createTextNode(P),
                                                        A = E;
                                                    x.options.onCreateTextNode && "function" == typeof x.options.onCreateTextNode && (A = x.options.onCreateTextNode(P, E)), A && (j ? j.appendChild(A) : x.state.elements.wrapper.appendChild(A)), x.state.visibleNodes = [].concat(T(x.state.visibleNodes), [{
                                                        type: "TEXT_NODE",
                                                        character: P,
                                                        node: A
                                                    }]);
                                                    break;
                                                case l:
                                                    n.unshift({
                                                        eventName: h,
                                                        eventArgs: {
                                                            removingCharacterNode: !0
                                                        }
                                                    });
                                                    break;
                                                case c:
                                                    var k = s.eventArgs.ms;
                                                    x.state.pauseUntil = Date.now() + parseInt(k);
                                                    break;
                                                case d:
                                                    var M = s.eventArgs,
                                                        C = M.cb,
                                                        V = M.thisArg;
                                                    C.call(V, {
                                                        elements: x.state.elements
                                                    });
                                                    break;
                                                case p:
                                                    var D = s.eventArgs,
                                                        _ = D.node,
                                                        R = D.parentNode;
                                                    R ? R.appendChild(_) : x.state.elements.wrapper.appendChild(_), x.state.visibleNodes = [].concat(T(x.state.visibleNodes), [{
                                                        type: g,
                                                        node: _,
                                                        parentNode: R || x.state.elements.wrapper
                                                    }]);
                                                    break;
                                                case u:
                                                    var O = x.state.visibleNodes,
                                                        L = S.speed,
                                                        N = [];
                                                    L && N.push({
                                                        eventName: f,
                                                        eventArgs: {
                                                            speed: L,
                                                            temp: !0
                                                        }
                                                    });
                                                    for (var F = 0, B = O.length; F < B; F++) N.push({
                                                        eventName: h,
                                                        eventArgs: {
                                                            removingCharacterNode: !1
                                                        }
                                                    });
                                                    L && N.push({
                                                        eventName: f,
                                                        eventArgs: {
                                                            speed: x.options.deleteSpeed,
                                                            temp: !0
                                                        }
                                                    }), n.unshift.apply(n, N);
                                                    break;
                                                case h:
                                                    var I = s.eventArgs.removingCharacterNode;
                                                    if (x.state.visibleNodes.length) {
                                                        var U = x.state.visibleNodes.pop(),
                                                            W = U.type,
                                                            z = U.node,
                                                            $ = U.character;
                                                        x.options.onRemoveNode && "function" == typeof x.options.onRemoveNode && x.options.onRemoveNode({
                                                            node: z,
                                                            character: $
                                                        }), z && z.parentNode.removeChild(z), W === g && I && n.unshift({
                                                            eventName: h,
                                                            eventArgs: {}
                                                        })
                                                    }
                                                    break;
                                                case f:
                                                    x.options.deleteSpeed = s.eventArgs.speed;
                                                    break;
                                                case m:
                                                    x.options.delay = s.eventArgs.delay;
                                                    break;
                                                case v:
                                                    x.options.cursor = s.eventArgs.cursor, x.state.elements.cursor.innerHTML = s.eventArgs.cursor
                                            }
                                            x.options.loop && (s.eventName === h || s.eventArgs && s.eventArgs.temp || (x.state.calledEvents = [].concat(T(x.state.calledEvents), [s]))), x.state.eventQueue = n, x.state.lastFrameTime = t
                                        }
                                    }
                                }), t)
                                if ("string" == typeof t) {
                                    var b = document.querySelector(t);
                                    if (!b) throw Error("Could not find container element");
                                    this.state.elements.container = b
                                } else this.state.elements.container = t;
                            i && (this.options = w(w({}, this.options), i)), this.state.initialOptions = w({}, this.options), this.init()
                        }
                        return t = [{
                                key: "init",
                                value: function() {
                                    var t;
                                    this.setupWrapperElement(), this.addEventToQueue(v, {
                                        cursor: this.options.cursor
                                    }, !0), this.addEventToQueue(u, null, !0), !window || window.___TYPEWRITER_JS_STYLES_ADDED___ || this.options.skipAddStyles || ((t = document.createElement("style")).appendChild(document.createTextNode(".Typewriter__cursor{-webkit-animation:Typewriter-cursor 1s infinite;animation:Typewriter-cursor 1s infinite;margin-left:1px}@-webkit-keyframes Typewriter-cursor{0%{opacity:0}50%{opacity:1}100%{opacity:0}}@keyframes Typewriter-cursor{0%{opacity:0}50%{opacity:1}100%{opacity:0}}")), document.head.appendChild(t), window.___TYPEWRITER_JS_STYLES_ADDED___ = !0), !0 === this.options.autoStart && this.options.strings && this.typeOutAllStrings().start()
                                }
                            }, {
                                key: "logInDevMode",
                                value: function(t) {
                                    this.options.devMode && console.log(t)
                                }
                            }],
                            function(t, e) {
                                for (var i = 0; i < e.length; i++) {
                                    var n = e[i];
                                    n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(t, j(n.key), n)
                                }
                            }(e.prototype, t), Object.defineProperty(e, "prototype", {
                                writable: !1
                            }), e
                    }()
                },
                9935: t => {
                    t.exports = function() {
                        return !1
                    }
                }
            },
            e = {};

        function i(n) {
            var r = e[n];
            if (void 0 !== r) return r.exports;
            var s = e[n] = {
                id: n,
                loaded: !1,
                exports: {}
            };
            return t[n].call(s.exports, s, s.exports, i), s.loaded = !0, s.exports
        }
        i.n = t => {
            var e = t && t.__esModule ? () => t.default : () => t;
            return i.d(e, {
                a: e
            }), e
        }, i.d = (t, e) => {
            for (var n in e) i.o(e, n) && !i.o(t, n) && Object.defineProperty(t, n, {
                enumerable: !0,
                get: e[n]
            })
        }, i.g = function() {
            if ("object" == typeof globalThis) return globalThis;
            try {
                return this || Function("return this")()
            } catch (t) {
                if ("object" == typeof window) return window
            }
        }(), i.o = (t, e) => Object.prototype.hasOwnProperty.call(t, e), i.nmd = t => (t.paths = [], t.children || (t.children = []), t);
        var s = {};
        return (() => {
            "use strict";
            i.d(s, {
                default: () => f
            });
            var t = i(9155),
                e = i.n(t),
                n = i(9905),
                r = i(2404),
                o = i.n(r);

            function a(t) {
                return (a = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(t) {
                    return typeof t
                } : function(t) {
                    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t
                })(t)
            }

            function l(t, e) {
                return (l = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(t, e) {
                    return t.__proto__ = e, t
                })(t, e)
            }

            function u(t) {
                if (void 0 === t) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
                return t
            }

            function h() {
                try {
                    var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {}))
                } catch (t) {}
                return (h = function() {
                    return !!t
                })()
            }

            function c(t) {
                return (c = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(t) {
                    return t.__proto__ || Object.getPrototypeOf(t)
                })(t)
            }

            function d(t) {
                var e = function(t) {
                    if ("object" != a(t) || !t) return t;
                    var e = t[Symbol.toPrimitive];
                    if (void 0 !== e) {
                        var i = e.call(t, "string");
                        if ("object" != a(i)) return i;
                        throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return String(t)
                }(t);
                return "symbol" == a(e) ? e : e + ""
            }
            var p = function(t) {
                if ("function" != typeof t && null !== t) throw TypeError("Super expression must either be null or a function");
                p.prototype = Object.create(t && t.prototype, {
                    constructor: {
                        value: p,
                        writable: !0,
                        configurable: !0
                    }
                }), Object.defineProperty(p, "prototype", {
                    writable: !1
                }), t && l(p, t);
                var i, r, s = (i = h(), function() {
                    var t, e = c(p);
                    if (t = i ? Reflect.construct(e, arguments, c(this).constructor) : e.apply(this, arguments), t && ("object" == a(t) || "function" == typeof t)) return t;
                    if (void 0 !== t) throw TypeError("Derived constructors may only return object or undefined");
                    return u(this)
                });

                function p() {
                    var t, e, i, n;
                    if (!(this instanceof p)) throw TypeError("Cannot call a class as a function");
                    for (var r = arguments.length, o = Array(r), a = 0; a < r; a++) o[a] = arguments[a];
                    return e = u(t = s.call.apply(s, [this].concat(o))), n = {
                        instance: null
                    }, (i = d(i = "state")) in e ? Object.defineProperty(e, i, {
                        value: n,
                        enumerable: !0,
                        configurable: !0,
                        writable: !0
                    }) : e[i] = n, t
                }
                return r = [{
                        key: "componentDidMount",
                        value: function() {
                            var t = this,
                                e = new n.default(this.typewriter, this.props.options);
                            this.setState({
                                instance: e
                            }, function() {
                                var i = t.props.onInit;
                                i && i(e)
                            })
                        }
                    }, {
                        key: "componentDidUpdate",
                        value: function(t) {
                            o()(this.props.options, t.options) || this.setState({
                                instance: new n.default(this.typewriter, this.props.options)
                            })
                        }
                    }, {
                        key: "componentWillUnmount",
                        value: function() {
                            this.state.instance && this.state.instance.stop()
                        }
                    }, {
                        key: "render",
                        value: function() {
                            var t = this,
                                i = this.props.component;
                            return e().createElement(i, {
                                ref: function(e) {
                                    return t.typewriter = e
                                },
                                className: "Typewriter",
                                "data-testid": "typewriter-wrapper"
                            })
                        }
                    }],
                    function(t, e) {
                        for (var i = 0; i < e.length; i++) {
                            var n = e[i];
                            n.enumerable = n.enumerable || !1, n.configurable = !0, "value" in n && (n.writable = !0), Object.defineProperty(t, d(n.key), n)
                        }
                    }(p.prototype, r), Object.defineProperty(p, "prototype", {
                        writable: !1
                    }), p
            }(t.Component);
            p.defaultProps = {
                component: "div"
            };
            let f = p
        })(), s.default
    })()
}, 10797, t => {
    "use strict";
    var e = t.i(43476),
        i = t.i(71645),
        n = t.i(46932),
        r = t.i(70014),
        s = t.i(87652),
        o = t.i(27805),
        a = t.i(45060);
    let l = () => (0, e.jsxs)("svg", {
            width: "16",
            height: "16",
            viewBox: "0 0 16 16",
            fill: "none",
            children: [(0, e.jsx)("circle", {
                cx: "8",
                cy: "8",
                r: "8",
                fill: "#16A34A",
                fillOpacity: "0.12"
            }), (0, e.jsx)("path", {
                d: "M4.5 8.2 7 10.7l4.5-5",
                stroke: "#16A34A",
                strokeWidth: "1.6",
                strokeLinecap: "round",
                strokeLinejoin: "round"
            })]
        }),
        u = [
            ["w-14", "w-32", "w-10"],
            ["w-12", "w-24", "w-12"],
            ["w-14", "w-28", "w-9"]
        ],
        h = () => (0, e.jsxs)("div", {
            className: "overflow-hidden rounded-xl border border-black/10",
            children: [(0, e.jsxs)("div", {
                className: "grid grid-cols-[1fr_2fr_1fr] items-center gap-4 border-b border-black/10 bg-black/3 px-4 py-2.5",
                children: [(0, e.jsx)("span", {
                    className: "h-2 w-10 rounded-full bg-black/15"
                }), (0, e.jsx)("span", {
                    className: "h-2 w-16 rounded-full bg-black/15"
                }), (0, e.jsx)("span", {
                    className: "h-2 w-12 justify-self-end rounded-full bg-black/15"
                })]
            }), u.map((t, i) => (0, e.jsxs)("div", {
                className: "grid grid-cols-[1fr_2fr_1fr] items-center gap-4 border-b border-black/6 px-4 py-3 last:border-b-0",
                children: [(0, e.jsx)("span", {
                    className: (0, a.cn)("h-2 rounded-full bg-black/10", t[0])
                }), (0, e.jsx)("span", {
                    className: (0, a.cn)("h-2 rounded-full bg-black/10", t[1])
                }), (0, e.jsx)("span", {
                    className: (0, a.cn)("h-2 justify-self-end rounded-full bg-black/10", t[2])
                })]
            }, i))]
        }),
        c = ["Our SOP only checks 8 hours, but these transactions span 12 —", " widening to 16 hours could catch more first-party fraud patterns", " and improve decision quality.", "   Can you update?"],
        d = c.join(""),
        p = {
            hidden: {
                opacity: 0,
                y: 16
            },
            visible: {
                opacity: 1,
                y: 0,
                transition: {
                    delay: .2,
                    duration: .5,
                    ease: [.22, 1, .36, 1]
                }
            },
            fade: {
                opacity: 0,
                transition: {
                    duration: .45
                }
            }
        },
        f = {
            hidden: {
                opacity: 0,
                scale: .92,
                y: 14
            },
            visible: {
                opacity: 1,
                scale: 1,
                y: 0,
                transition: {
                    delay: .7,
                    type: "spring",
                    stiffness: 260,
                    damping: 24
                }
            },
            fade: {
                opacity: 0,
                transition: {
                    duration: .45
                }
            }
        },
        m = t => new Promise(e => setTimeout(e, t));
    t.s(["default", 0, ({
        className: t
    }) => {
        let u = (0, i.useRef)(null),
            v = (0, s.useInView)(u, {
                amount: .5
            }),
            y = (0, r.useAnimationControls)(),
            g = (0, i.useRef)(null);
        return (0, i.useEffect)(() => {
            if (!v) return;
            let t = !1,
                e = t => new Promise(e => {
                    let i = g.current;
                    if (!i) return e();
                    t(i).callFunction(() => e()).start()
                });
            return (async () => {
                for (; !t && (y.set("hidden"), await e(t => t.deleteAll(1)), await y.start("visible"), !t) && (await e(t => c.reduce((t, e, i) => t.changeDelay(16 + 24 * Math.random()).typeString(e).pauseFor(i === c.length - 1 ? 0 : 180 + 240 * Math.random()), t.pauseFor(250))), !t && (await m(2400), !t));) {
                    ;
                    await y.start("fade")
                }
            })(), () => {
                t = !0
            }
        }, [v, y]), (0, e.jsxs)(n.motion.div, {
            ref: u,
            initial: "hidden",
            animate: y,
            className: (0, a.cn)("flex w-full max-w-[560px] flex-col", t),
            children: [(0, e.jsxs)(n.motion.div, {
                variants: p,
                className: "flex w-[92%] flex-col gap-3.5 rounded-2xl border border-[#1F1500]/10 bg-[#FDFDFC] p-5 pb-7 shadow-[0_8px_40px_rgba(0,0,0,0.05),0_12px_32px_-16px_rgba(0,0,51,0.06)]",
                children: [(0, e.jsx)("h4", {
                    className: "text-[14px] font-semibold tracking-[-0.01em] text-black",
                    children: "1. Card Freeze / Unfreeze Check"
                }), (0, e.jsxs)("p", {
                    className: "flex items-start gap-2 text-[13px] leading-relaxed text-black/80",
                    children: [(0, e.jsx)("span", {
                        className: "mt-0.5 shrink-0",
                        children: (0, e.jsx)(l, {})
                    }), (0, e.jsxs)("span", {
                        children: [(0, e.jsx)("span", {
                            className: "font-semibold text-black",
                            children: "Investigation result:"
                        }), " ", "Found no unusual card freeze / unfreeze events."]
                    })]
                }), (0, e.jsx)("p", {
                    className: "text-[13px] leading-relaxed text-black/60",
                    children: "Evidence: There were no card freeze and unfreeze events within 8 hours of the disputed transactions. This is not sufficient evidence to indicate the member had control over their account."
                }), (0, e.jsx)(h, {})]
            }), (0, e.jsxs)(n.motion.div, {
                variants: f,
                className: "z-10 mt-[-44px] flex w-[64%] flex-col self-end rounded-2xl border border-[#1F1500]/10 bg-white p-5 shadow-[0_8px_40px_rgba(0,0,0,0.1),0_12px_32px_-16px_rgba(0,0,51,0.1)] max-sm:w-[88%]",
                children: [(0, e.jsxs)("div", {
                    className: "relative text-[13px] leading-relaxed text-black",
                    children: [(0, e.jsx)("span", {
                        className: "invisible",
                        children: d
                    }), (0, e.jsx)("div", {
                        className: "absolute inset-0",
                        children: (0, e.jsx)(o.default, {
                            options: {
                                delay: 25,
                                cursor: "|"
                            },
                            onInit: t => {
                                g.current = t
                            }
                        })
                    })]
                }), (0, e.jsx)("span", {
                    className: "self-end rounded-full bg-black px-4 py-2 text-[13px] font-medium text-white",
                    children: "Submit feedback"
                })]
            })]
        })
    }])
}, 65545, t => {
    "use strict";
    var e = t.i(43476),
        i = t.i(71645),
        n = t.i(46932),
        r = t.i(70014),
        s = t.i(87652),
        o = t.i(45060);
    let a = {
            hidden: {
                opacity: 0,
                y: 16
            },
            visible: {
                opacity: 1,
                y: 0,
                transition: {
                    delay: .2,
                    duration: .5,
                    ease: [.22, 1, .36, 1]
                }
            },
            fade: {
                opacity: 0,
                transition: {
                    duration: .45
                }
            }
        },
        l = {
            hidden: {
                opacity: 1
            },
            visible: {
                opacity: [1, 1, 0],
                transition: {
                    delay: .2,
                    duration: 1.2,
                    times: [0, .8, 1]
                }
            },
            fade: {
                opacity: 0,
                transition: {
                    duration: .45
                }
            }
        },
        u = {
            hidden: {
                opacity: 0
            },
            visible: {
                opacity: [0, 1, 1, 0],
                transition: {
                    delay: 1.4,
                    duration: 1.5,
                    times: [0, .12, .88, 1]
                }
            },
            fade: {
                opacity: 0,
                transition: {
                    duration: .45
                }
            }
        },
        h = {
            hidden: {
                opacity: 0,
                scale: .9
            },
            visible: {
                opacity: 1,
                scale: 1,
                transition: {
                    delay: 2.95,
                    type: "spring",
                    stiffness: 320,
                    damping: 22
                }
            },
            fade: {
                opacity: 0,
                transition: {
                    duration: .45
                }
            }
        },
        c = {
            hidden: {
                opacity: 0,
                scale: .92,
                y: 14
            },
            visible: {
                opacity: 1,
                scale: 1,
                y: 0,
                transition: {
                    delay: 3.9,
                    type: "spring",
                    stiffness: 260,
                    damping: 24
                }
            },
            fade: {
                opacity: 0,
                transition: {
                    duration: .45
                }
            }
        },
        d = t => new Promise(e => setTimeout(e, t)),
        p = ({
            className: t
        }) => (0, e.jsx)("span", {
            className: (0, o.cn)("h-2 rounded-full bg-black/10", t)
        });
    t.s(["default", 0, ({
        className: t
    }) => {
        let f = (0, i.useRef)(null),
            m = (0, s.useInView)(f, {
                amount: .5
            }),
            v = (0, r.useAnimationControls)();
        return (0, i.useEffect)(() => {
            if (!m) return;
            let t = !1;
            return (async () => {
                for (; !t && (v.set("hidden"), await v.start("visible"), !t) && (await d(2600), !t);) {
                    ;
                    await v.start("fade")
                }
            })(), () => {
                t = !0
            }
        }, [m, v]), (0, e.jsxs)(n.motion.div, {
            ref: f,
            initial: "hidden",
            animate: v,
            className: (0, o.cn)("relative flex w-full max-w-[560px] flex-col", t),
            children: [(0, e.jsxs)(n.motion.div, {
                variants: a,
                className: "flex w-full flex-col overflow-hidden rounded-2xl border border-[#1F1500]/10 bg-[#FDFDFC] shadow-[0_8px_40px_rgba(0,0,0,0.05),0_12px_32px_-16px_rgba(0,0,51,0.06)]",
                children: [(0, e.jsxs)("div", {
                    className: "flex items-center border-b border-black/6 bg-black/3 px-4 py-2.5",
                    children: [(0, e.jsxs)("span", {
                        className: "flex gap-1.5",
                        children: [(0, e.jsx)("span", {
                            className: "size-2 rounded-full bg-black/10"
                        }), (0, e.jsx)("span", {
                            className: "size-2 rounded-full bg-black/10"
                        }), (0, e.jsx)("span", {
                            className: "size-2 rounded-full bg-black/10"
                        })]
                    }), (0, e.jsx)("span", {
                        className: "mx-auto rounded-full bg-black/5 px-4 py-1 text-[11px] text-black/35",
                        children: "ellisonbank.internal/disputes"
                    }), (0, e.jsx)("span", {
                        className: "w-[34px]",
                        "aria-hidden": !0
                    })]
                }), (0, e.jsxs)("div", {
                    className: "flex items-center justify-between border-b border-black/6 px-5 py-3",
                    children: [(0, e.jsx)("span", {
                        className: "text-[12px] font-semibold text-black/45",
                        children: "Dispute Case Management"
                    }), (0, e.jsx)(p, {
                        className: "w-16 bg-black/6"
                    })]
                }), (0, e.jsxs)("div", {
                    className: "flex items-center gap-5 border-b border-black/6 px-5 pt-3 text-[11px]",
                    children: [(0, e.jsx)("span", {
                        className: "border-b-2 border-black/40 pb-2 font-medium text-black/55",
                        children: "Overview"
                    }), (0, e.jsxs)("span", {
                        className: "grid w-[84px] pb-2 text-center",
                        children: [(0, e.jsx)(n.motion.span, {
                            variants: l,
                            className: "self-center [grid-area:1/1] text-black/35",
                            children: "Documents"
                        }), (0, e.jsx)(n.motion.span, {
                            variants: u,
                            className: "animate-pulse self-stretch rounded-full border border-dashed border-black/30 [grid-area:1/1]"
                        }), (0, e.jsx)(n.motion.span, {
                            variants: h,
                            className: "self-center rounded-full bg-amber-400/20 px-2 py-0.5 text-amber-700 [grid-area:1/1]",
                            children: "Attachments"
                        })]
                    })]
                }), (0, e.jsxs)("div", {
                    className: "grid grid-cols-[1fr_1.8fr] gap-4 p-5",
                    children: [(0, e.jsxs)("div", {
                        className: "flex flex-col gap-3 rounded-xl border border-black/10 p-3.5",
                        children: [(0, e.jsx)(p, {
                            className: "w-16 bg-black/15"
                        }), (0, e.jsx)(p, {
                            className: "w-20"
                        }), (0, e.jsx)(p, {
                            className: "w-12"
                        }), (0, e.jsx)(p, {
                            className: "w-[72px]"
                        }), (0, e.jsx)(p, {
                            className: "w-14"
                        })]
                    }), (0, e.jsx)("div", {
                        className: "overflow-hidden rounded-xl border border-black/10",
                        children: [
                            ["w-12", "w-20", "w-10"],
                            ["w-14", "w-16", "w-12"],
                            ["w-12", "w-24", "w-9"],
                            ["w-14", "w-20", "w-10"]
                        ].map((t, i) => (0, e.jsxs)("div", {
                            className: "grid grid-cols-[1fr_1.6fr_1fr] items-center gap-3 border-b border-black/6 px-3.5 py-3 last:border-b-0",
                            children: [(0, e.jsx)(p, {
                                className: t[0]
                            }), (0, e.jsx)(p, {
                                className: t[1]
                            }), (0, e.jsx)(p, {
                                className: (0, o.cn)("justify-self-end", t[2])
                            })]
                        }, i))
                    })]
                })]
            }), (0, e.jsx)("div", {
                className: "pointer-events-none absolute inset-0 flex items-center justify-center",
                children: (0, e.jsxs)(n.motion.div, {
                    variants: c,
                    className: "flex w-[72%] flex-col gap-2 rounded-2xl border border-[#1F1500]/10 bg-white p-5 shadow-[0_8px_40px_rgba(0,0,0,0.1),0_12px_32px_-16px_rgba(0,0,51,0.1)]",
                    children: [(0, e.jsxs)("span", {
                        className: "flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-black/40",
                        children: [(0, e.jsx)("span", {
                            className: "size-1.5 animate-pulse rounded-full bg-amber-500"
                        }), "Recovering"]
                    }), (0, e.jsx)("h4", {
                        className: "text-[14px] font-semibold tracking-[-0.01em] text-black",
                        children: "Found the “Attachments” tab"
                    }), (0, e.jsx)("p", {
                        className: "text-[13px] leading-relaxed text-black/60",
                        children: "The “Documents” tab was renamed to “Attachments”. The other contents on the page match — continuing."
                    })]
                })
            })]
        })
    }])
}]);