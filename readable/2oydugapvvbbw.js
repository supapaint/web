(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 98183, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    });
    var n = {
        assign: function() {
            return l
        },
        searchParamsToUrlQuery: function() {
            return u
        },
        urlQueryToSearchParams: function() {
            return i
        }
    };
    for (var o in n) Object.defineProperty(r, o, {
        enumerable: !0,
        get: n[o]
    });

    function u(e) {
        let t = {};
        for (let [r, n] of e.entries()) {
            let e = t[r];
            void 0 === e ? t[r] = n : Array.isArray(e) ? e.push(n) : t[r] = [e, n]
        }
        return t
    }

    function a(e) {
        return "string" == typeof e ? e : ("number" != typeof e || isNaN(e)) && "boolean" != typeof e ? "" : String(e)
    }

    function i(e) {
        let t = new URLSearchParams;
        for (let [r, n] of Object.entries(e))
            if (Array.isArray(n))
                for (let e of n) t.append(r, a(e));
            else t.set(r, a(n));
        return t
    }

    function l(e, ...t) {
        for (let r of t) {
            for (let t of r.keys()) e.delete(t);
            for (let [t, n] of r.entries()) e.append(t, n)
        }
        return e
    }
}, 18967, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    });
    var n = {
        DecodeError: function() {
            return y
        },
        MiddlewareNotFoundError: function() {
            return x
        },
        MissingStaticPage: function() {
            return C
        },
        NormalizeError: function() {
            return v
        },
        PageNotFoundError: function() {
            return b
        },
        SP: function() {
            return m
        },
        ST: function() {
            return g
        },
        WEB_VITALS: function() {
            return u
        },
        execOnce: function() {
            return a
        },
        getDisplayName: function() {
            return f
        },
        getLocationOrigin: function() {
            return s
        },
        getURL: function() {
            return c
        },
        isAbsoluteUrl: function() {
            return l
        },
        isResSent: function() {
            return d
        },
        loadGetInitialProps: function() {
            return h
        },
        normalizeRepeatedSlashes: function() {
            return p
        },
        stringifyError: function() {
            return L
        }
    };
    for (var o in n) Object.defineProperty(r, o, {
        enumerable: !0,
        get: n[o]
    });
    let u = ["CLS", "FCP", "FID", "INP", "LCP", "TTFB"];

    function a(e) {
        let t, r = !1;
        return (...n) => (r || (r = !0, t = e(...n)), t)
    }
    let i = /^[a-zA-Z][a-zA-Z\d+\-.]*?:/,
        l = e => i.test(e);

    function s() {
        let {
            protocol: e,
            hostname: t,
            port: r
        } = window.location;
        return `${e}//${t}${r?":"+r:""}`
    }

    function c() {
        let {
            href: e
        } = window.location, t = s();
        return e.substring(t.length)
    }

    function f(e) {
        return "string" == typeof e ? e : e.displayName || e.name || "Unknown"
    }

    function d(e) {
        return e.finished || e.headersSent
    }

    function p(e) {
        let t = e.split("?");
        return t[0].replace(/\\/g, "/").replace(/\/\/+/g, "/") + (t[1] ? `?${t.slice(1).join("?")}` : "")
    }
    async function h(e, t) {
        let r = t.res || t.ctx && t.ctx.res;
        if (!e.getInitialProps) return t.ctx && t.Component ? {
            pageProps: await h(t.Component, t.ctx)
        } : {};
        let n = await e.getInitialProps(t);
        if (r && d(r)) return n;
        if (!n) throw Object.defineProperty(Error(`"${f(e)}.getInitialProps()" should resolve to an object. But found "${n}" instead.`), "__NEXT_ERROR_CODE", {
            value: "E1025",
            enumerable: !1,
            configurable: !0
        });
        return n
    }
    let m = "u" > typeof performance,
        g = m && ["mark", "measure", "getEntriesByName"].every(e => "function" == typeof performance[e]);
    class y extends Error {}
    class v extends Error {}
    class b extends Error {
        constructor(e) {
            super(), this.code = "ENOENT", this.name = "PageNotFoundError", this.message = `Cannot find module for page: ${e}`
        }
    }
    class C extends Error {
        constructor(e, t) {
            super(), this.message = `Failed to load static file for page: ${e} ${t}`
        }
    }
    class x extends Error {
        constructor() {
            super(), this.code = "ENOENT", this.message = "Cannot find the middleware module"
        }
    }

    function L(e) {
        return JSON.stringify({
            message: e.message,
            stack: e.stack
        })
    }
}, 33525, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "warnOnce", {
        enumerable: !0,
        get: function() {
            return n
        }
    });
    let n = e => {}
}, 95057, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    });
    var n = {
        formatUrl: function() {
            return i
        },
        formatWithValidation: function() {
            return s
        },
        urlObjectKeys: function() {
            return l
        }
    };
    for (var o in n) Object.defineProperty(r, o, {
        enumerable: !0,
        get: n[o]
    });
    let u = e.r(90809)._(e.r(98183)),
        a = /https?|ftp|gopher|file/;

    function i(e) {
        let {
            auth: t,
            hostname: r
        } = e, n = e.protocol || "", o = e.pathname || "", i = e.hash || "", l = e.query || "", s = !1;
        t = t ? encodeURIComponent(t).replace(/%3A/i, ":") + "@" : "", e.host ? s = t + e.host : r && (s = t + (~r.indexOf(":") ? `[${r}]` : r), e.port && (s += ":" + e.port)), l && "object" == typeof l && (l = String(u.urlQueryToSearchParams(l)));
        let c = e.search || l && `?${l}` || "";
        return n && !n.endsWith(":") && (n += ":"), e.slashes || (!n || a.test(n)) && !1 !== s ? (s = "//" + (s || ""), o && "/" !== o[0] && (o = "/" + o)) : s || (s = ""), i && "#" !== i[0] && (i = "#" + i), c && "?" !== c[0] && (c = "?" + c), o = o.replace(/[?#]/g, encodeURIComponent), c = c.replace("#", "%23"), `${n}${s}${o}${c}${i}`
    }
    let l = ["auth", "hash", "host", "hostname", "href", "path", "pathname", "port", "protocol", "query", "search", "slashes"];

    function s(e) {
        return i(e)
    }
}, 18581, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "useMergedRef", {
        enumerable: !0,
        get: function() {
            return o
        }
    });
    let n = e.r(71645);

    function o(e, t) {
        let r = (0, n.useRef)(null),
            o = (0, n.useRef)(null);
        return (0, n.useCallback)(n => {
            if (null === n) {
                let e = r.current;
                e && (r.current = null, e());
                let t = o.current;
                t && (o.current = null, t())
            } else e && (r.current = u(e, n)), t && (o.current = u(t, n))
        }, [e, t])
    }

    function u(e, t) {
        if ("function" != typeof e) return e.current = t, () => {
            e.current = null
        };
        {
            let r = e(t);
            return "function" == typeof r ? r : () => e(null)
        }
    }("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
        value: !0
    }), Object.assign(r.default, r), t.exports = r.default)
}, 73668, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "isLocalURL", {
        enumerable: !0,
        get: function() {
            return u
        }
    });
    let n = e.r(18967),
        o = e.r(52817);

    function u(e) {
        if (!(0, n.isAbsoluteUrl)(e)) return !0;
        try {
            let t = (0, n.getLocationOrigin)(),
                r = new URL(e, t);
            return r.origin === t && (0, o.hasBasePath)(r.pathname)
        } catch (e) {
            return !1
        }
    }
}, 84508, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    }), Object.defineProperty(r, "errorOnce", {
        enumerable: !0,
        get: function() {
            return n
        }
    });
    let n = e => {}
}, 22016, (e, t, r) => {
    "use strict";
    Object.defineProperty(r, "__esModule", {
        value: !0
    });
    var n = {
        default: function() {
            return y
        },
        useLinkStatus: function() {
            return b
        }
    };
    for (var o in n) Object.defineProperty(r, o, {
        enumerable: !0,
        get: n[o]
    });
    let u = e.r(90809),
        a = e.r(43476),
        i = u._(e.r(71645)),
        l = e.r(95057),
        s = e.r(8372),
        c = e.r(18581),
        f = e.r(18967),
        d = e.r(5550);
    e.r(33525);
    let p = e.r(88540),
        h = e.r(91949),
        m = e.r(73668),
        g = e.r(9396);

    function y(t) {
        var r, n;
        let o, u, y, [b, C] = (0, i.useOptimistic)(h.IDLE_LINK_STATUS),
            x = (0, i.useRef)(null),
            {
                href: L,
                as: j,
                children: P,
                prefetch: E = null,
                passHref: w,
                replace: _,
                shallow: O,
                scroll: S,
                onClick: T,
                onMouseEnter: M,
                onTouchStart: R,
                legacyBehavior: N = !1,
                onNavigate: k,
                transitionTypes: A,
                ref: I,
                unstable_dynamicOnHover: U,
                ...$
            } = t;
        o = P, N && ("string" == typeof o || "number" == typeof o) && (o = (0, a.jsx)("a", {
            children: o
        }));
        let B = i.default.useContext(s.AppRouterContext),
            D = !1 !== E,
            F = !1 !== E ? null === (n = E) || "auto" === n ? g.FetchStrategy.PPR : g.FetchStrategy.Full : g.FetchStrategy.PPR,
            Z = "string" == typeof(r = j || L) ? r : (0, l.formatUrl)(r);
        if (N) {
            if (o?.$$typeof === Symbol.for("react.lazy")) throw Object.defineProperty(Error("`<Link legacyBehavior>` received a direct child that is either a Server Component, or JSX that was loaded with React.lazy(). This is not supported. Either remove legacyBehavior, or make the direct child a Client Component that renders the Link's `<a>` tag."), "__NEXT_ERROR_CODE", {
                value: "E863",
                enumerable: !1,
                configurable: !0
            });
            u = i.default.Children.only(o)
        }
        let z = N ? u && "object" == typeof u && u.ref : I,
            K = i.default.useCallback(e => (null !== B && (x.current = (0, h.mountLinkInstance)(e, Z, B, F, D, C)), () => {
                x.current && ((0, h.unmountLinkForCurrentNavigation)(x.current), x.current = null), (0, h.unmountPrefetchableInstance)(e)
            }), [D, Z, B, F, C]),
            W = {
                ref: (0, c.useMergedRef)(K, z),
                onClick(t) {
                    N || "function" != typeof T || T(t), N && u.props && "function" == typeof u.props.onClick && u.props.onClick(t), !B || t.defaultPrevented || function(t, r, n, o, u, a, l) {
                        if ("u" > typeof window) {
                            let s, {
                                nodeName: c
                            } = t.currentTarget;
                            if ("A" === c.toUpperCase() && ((s = t.currentTarget.getAttribute("target")) && "_self" !== s || t.metaKey || t.ctrlKey || t.shiftKey || t.altKey || t.nativeEvent && 2 === t.nativeEvent.which) || t.currentTarget.hasAttribute("download")) return;
                            if (!(0, m.isLocalURL)(r)) {
                                o && (t.preventDefault(), location.replace(r));
                                return
                            }
                            if (t.preventDefault(), a) {
                                let e = !1;
                                if (a({
                                        preventDefault: () => {
                                            e = !0
                                        }
                                    }), e) return
                            }
                            let {
                                dispatchNavigateAction: f
                            } = e.r(99781);
                            i.default.startTransition(() => {
                                f(r, o ? "replace" : "push", !1 === u ? p.ScrollBehavior.NoScroll : p.ScrollBehavior.Default, n.current, l)
                            })
                        }
                    }(t, Z, x, _, S, k, A)
                },
                onMouseEnter(e) {
                    N || "function" != typeof M || M(e), N && u.props && "function" == typeof u.props.onMouseEnter && u.props.onMouseEnter(e), B && D && (0, h.onNavigationIntent)(e.currentTarget, !0 === U)
                },
                onTouchStart: function(e) {
                    N || "function" != typeof R || R(e), N && u.props && "function" == typeof u.props.onTouchStart && u.props.onTouchStart(e), B && D && (0, h.onNavigationIntent)(e.currentTarget, !0 === U)
                }
            };
        return (0, f.isAbsoluteUrl)(Z) ? W.href = Z : N && !w && ("a" !== u.type || "href" in u.props) || (W.href = (0, d.addBasePath)(Z)), y = N ? i.default.cloneElement(u, W) : (0, a.jsx)("a", {
            ...$,
            ...W,
            children: o
        }), (0, a.jsx)(v.Provider, {
            value: b,
            children: y
        })
    }
    e.r(84508);
    let v = (0, i.createContext)(h.IDLE_LINK_STATUS),
        b = () => (0, i.useContext)(v);
    ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
        value: !0
    }), Object.assign(r.default, r), t.exports = r.default)
}, 41063, e => {
    "use strict";
    var t = e.i(43476);
    e.s(["default", 0, e => (0, t.jsx)("svg", {
        viewBox: "0 0 20 20",
        fill: "none",
        stroke: "currentColor",
        ...e,
        children: (0, t.jsx)("path", {
            d: "M5 5l10 10M15 5L5 15",
            strokeWidth: 1.5,
            strokeLinecap: "round"
        })
    })])
}, 65672, e => {
    "use strict";
    var t = e.i(43476);
    e.s(["default", 0, e => (0, t.jsxs)("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        width: "626",
        height: "137",
        viewBox: "0 0 626 137",
        fill: "none",
        ...e,
        children: [(0, t.jsx)("path", {
            d: "M-1.4271e-05 128.214L1.05639 1.82305L55.7657 2.28033C82.4883 2.50368 103.161 13.6913 102.927 41.6779C102.688 70.2062 81.1142 80.499 55.1137 80.2817L28.5716 80.0598L28.1671 128.45L-1.4271e-05 128.214ZM54.7667 56.9851C68.1281 57.0968 73.9557 51.1866 74.0372 41.4364C74.1172 31.8668 68.9308 25.8646 55.0278 25.7484L29.0274 25.5311L28.7663 56.7678L54.7667 56.9851Z",
            fill: "currentcolor"
        }), (0, t.jsx)("path", {
            d: "M171.03 132.894C134.738 132.591 108.034 108.532 108.39 65.9201C108.735 24.5722 135.848 -0.300605 172.141 0.00273416C208.252 0.304565 235.662 26.3554 235.322 66.9811C234.971 109.051 207.142 133.196 171.03 132.894ZM171.228 109.241C191.45 109.41 206.02 94.5441 206.253 66.7381C206.476 40.0154 192.346 23.8265 171.943 23.6559C151.359 23.4839 137.867 39.0808 137.64 66.1646C137.411 93.6095 150.824 109.07 171.228 109.241Z",
            fill: "currentcolor"
        }), (0, t.jsx)("path", {
            d: "M243.995 130.253L245.051 3.86242L335.331 4.617L335.131 28.4507L273.019 27.9316L272.8 54.1126L332.204 54.6091L332.008 78.0817L272.604 77.5852L272.361 106.655L337.362 107.198L337.163 131.032L243.995 130.253Z",
            fill: "currentcolor"
        }), (0, t.jsx)("path", {
            d: "M386.651 131.446L387.508 28.8885L346.16 28.5429L346.359 4.70918L456.861 5.63278L456.662 29.4665L415.675 29.1239L414.818 131.681L386.651 131.446Z",
            fill: "currentcolor"
        }), (0, t.jsx)("path", {
            d: "M465.261 132.103L466.317 5.71182L494.484 5.94724L493.428 132.338L465.261 132.103Z",
            fill: "currentcolor"
        }), (0, t.jsx)("path", {
            d: "M565.047 136.187C527.13 135.87 502.959 111.111 503.315 68.4987C503.66 27.3313 531.671 3.00777 567.963 3.31111C599.741 3.57672 622.704 21.6452 625.33 53.0866L596.26 52.8436C594.402 37.4795 584.739 26.9256 567.586 26.7822C547.544 26.6147 532.791 41.84 532.566 68.7432C532.337 96.1881 546.284 112.556 566.326 112.724C583.299 112.865 594.948 101.767 597.252 85.3547L625.6 85.5916C622.64 115.722 600.797 136.486 565.047 136.187Z",
            fill: "currentcolor"
        })]
    })])
}, 62740, e => {
    "use strict";
    var t = e.i(43476),
        r = e.i(71645);
    let n = ["#221fc3", "#4744e6", "#6c69ff"],
        o = ({
            onRevealStart: e,
            onComplete: o
        }) => {
            let u = (0, r.useRef)(e);
            u.current = e, (0, r.useEffect)(() => {
                let e = setTimeout(() => u.current(), 260);
                return () => clearTimeout(e)
            }, []);
            let a = n.length - 1;
            return (0, t.jsx)(t.Fragment, {
                children: n.map((e, r) => (0, t.jsx)("div", {
                    "aria-hidden": !0,
                    className: "animate-intro-cover-wipe pointer-events-none fixed inset-0",
                    style: {
                        background: e,
                        zIndex: 103 - r,
                        animationDelay: `${(r+1)*80}ms`
                    },
                    onAnimationEnd: r === a ? o : void 0
                }, e))
            })
        };
    var u = e.i(65672);
    let a = ({
            canAnimate: e,
            isInitial: n,
            onDone: a,
            onReveal: i
        }) => {
            let [l, s] = (0, r.useState)("assembling"), c = (0, r.useRef)(a);
            c.current = a;
            let f = (0, r.useRef)(i);
            f.current = i;
            let d = (0, r.useRef)(!1),
                p = (0, r.useCallback)(() => {
                    d.current || (d.current = !0, f.current())
                }, []);
            (0, r.useEffect)(() => {
                if (n) {
                    if ("done" === l) {
                        document.body.style.overflow = "";
                        return
                    }
                    return document.body.style.overflow = "hidden", () => {
                        document.body.style.overflow = ""
                    }
                }
            }, [n, l]), (0, r.useEffect)(() => {
                if ("assembling" !== l) return;
                let t = setTimeout(() => s(e ? "revealing" : "fading"), 1500);
                return () => clearTimeout(t)
            }, [l, e]), (0, r.useEffect)(() => {
                let e = setTimeout(() => s(e => "assembling" === e ? "fading" : "revealing" === e ? "done" : e), 4e3);
                return () => clearTimeout(e)
            }, []);
            let h = (0, r.useCallback)(e => {
                e.target === e.currentTarget && s(e => "fading" === e ? "done" : e)
            }, []);
            return ((0, r.useEffect)(() => {
                "fading" === l && p(), "done" === l && (p(), c.current())
            }, [l, p]), "done" === l) ? null : (0, t.jsxs)(t.Fragment, {
                children: [(0, t.jsx)("div", {
                    "aria-hidden": !0,
                    onAnimationEnd: h,
                    className: "fixed inset-0 z-[104] flex items-center justify-center bg-black will-change-transform" + ("revealing" === l ? " animate-intro-cover-wipe" : "") + ("fading" === l ? " animate-intro-fade-out" : ""),
                    children: (0, t.jsxs)("div", {
                        className: "relative h-[56px] w-[256px] max-sm:scale-[0.7]",
                        children: [(0, t.jsx)(u.default, {
                            className: "absolute inset-0 size-full text-white" + ("assembling" === l ? " animate-intro-logo" : "")
                        }), (0, t.jsx)("div", {
                            className: "absolute inset-y-0 left-0 w-[312px] overflow-hidden",
                            children: (0, t.jsx)("span", {
                                className: "animate-intro-bar absolute inset-y-0 left-0 w-[56px] bg-[#221fc3]"
                            })
                        })]
                    })
                }), "revealing" === l && (0, t.jsx)(o, {
                    onRevealStart: p,
                    onComplete: () => s("done")
                })]
            })
        },
        i = (0, r.createContext)(null);
    e.s(["BurnProvider", 0, ({
        children: e
    }) => {
        let [n, o] = (0, r.useState)(!0), [u, l] = (0, r.useState)(0), s = (0, r.useMemo)(() => !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches, []), c = (0, r.useCallback)(() => l(e => e + 1), []), f = (0, r.useMemo)(() => ({
            generation: 0,
            revealKey: u
        }), [u]);
        return (0, t.jsxs)(i.Provider, {
            value: f,
            children: [e, n && (0, t.jsx)(a, {
                canAnimate: s,
                isInitial: !0,
                onDone: () => o(!1),
                onReveal: c
            })]
        })
    }, "useBurn", 0, () => {
        let e = (0, r.useContext)(i);
        if (!e) throw Error("useBurn must be used within <BurnProvider>");
        return e
    }], 62740)
}, 75103, e => {
    "use strict";
    var t = e.i(43476),
        r = e.i(71645);
    let n = {
            fadeDuration: .05,
            holdDelay: .25,
            colorDuration: .3,
            stagger: .05,
            delay: .3,
            flashColor: "#221fc3"
        },
        o = (0, r.createContext)(null);
    e.s(["DEFAULT_TIMING", 0, n, "RevealHeadlineProvider", 0, ({
        children: e
    }) => {
        let [u, a] = (0, r.useState)(n), [i, l] = (0, r.useState)(0), s = (0, r.useCallback)(e => a(t => ({
            ...t,
            ...e
        })), []), c = (0, r.useCallback)(() => l(e => e + 1), []), f = (0, r.useMemo)(() => ({
            timing: u,
            generation: i,
            setTiming: s,
            retrigger: c
        }), [u, i, s, c]);
        return (0, t.jsx)(o.Provider, {
            value: f,
            children: e
        })
    }, "useRevealHeadline", 0, () => (0, r.useContext)(o)])
}]);