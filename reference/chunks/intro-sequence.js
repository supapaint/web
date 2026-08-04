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
        width: "524",
        height: "127",
        viewBox: "0 0 524 127",
        fill: "none",
        ...e,
        children: [(0, t.jsx)("path", {
            d: "M0.768 84.96L13.248 74.112C15.488 77.248 18.176 79.616 21.312 81.216C24.448 82.816 27.456 83.616 30.336 83.616C33.792 83.616 36.288 83.104 37.824 82.08C39.424 80.992 40.224 79.648 40.224 78.048C40.224 76.448 39.488 75.2 38.016 74.304C36.608 73.344 33.408 71.904 28.416 69.984L19.872 66.72C14.56 64.672 10.624 62.144 8.064 59.136C5.568 56.128 4.32 52.16 4.32 47.232C4.32 41.152 6.784 36.192 11.712 32.352C16.64 28.512 22.912 26.592 30.528 26.592C41.6 26.592 50.656 30.784 57.696 39.168L45.6 49.44C40.352 43.36 34.464 40.32 27.936 40.32C25.824 40.32 24.128 40.8 22.848 41.76C21.568 42.656 20.928 43.872 20.928 45.408C20.928 47.008 21.472 48.352 22.56 49.44C23.712 50.464 25.888 51.52 29.088 52.608L38.784 55.968C45.184 58.208 49.856 60.896 52.8 64.032C55.744 67.104 57.216 71.136 57.216 76.128C57.216 82.464 54.816 87.648 50.016 91.68C45.216 95.712 38.528 97.728 29.952 97.728C24.384 97.728 18.976 96.608 13.728 94.368C8.48 92.128 4.16 88.992 0.768 84.96ZM122.213 28.224V66.816C122.213 77.376 119.845 85.152 115.109 90.144C110.437 95.136 103.141 97.632 93.2205 97.632C83.1725 97.632 75.9725 95.104 71.6205 90.048C67.3325 84.992 65.1885 77.184 65.1885 66.624V28.224H81.3165V67.584C81.3165 73.408 82.3725 77.504 84.4845 79.872C86.5965 82.24 89.6045 83.424 93.5085 83.424C97.7325 83.424 100.869 82.24 102.917 79.872C105.029 77.504 106.085 73.376 106.085 67.488V28.224H122.213ZM132.97 28.224H162.154C171.946 28.224 178.954 30.176 183.178 34.08C187.21 37.856 189.226 43.392 189.226 50.688C189.226 57.792 186.954 63.424 182.41 67.584C178.122 71.616 171.53 73.632 162.634 73.632H149.098V96H132.97V28.224ZM149.098 41.664V60.192H159.466C164.65 60.192 168.202 59.328 170.122 57.6C171.658 56.128 172.426 53.952 172.426 51.072C172.426 47.808 171.434 45.408 169.45 43.872C167.466 42.4 164.234 41.664 159.754 41.664H149.098ZM249.93 96H232.554L228.138 82.56H204.138L199.626 96H182.25L207.498 28.224H225.738L249.93 96ZM207.402 70.464H224.682C220.65 58.368 217.834 49.504 216.234 43.872C215.018 47.84 212.074 56.704 207.402 70.464ZM255.314 28.224H284.498C294.29 28.224 301.298 30.176 305.522 34.08C309.554 37.856 311.57 43.392 311.57 50.688C311.57 57.792 309.298 63.424 304.754 67.584C300.466 71.616 293.874 73.632 284.978 73.632H271.442V96H255.314V28.224ZM271.442 41.664V60.192H281.81C286.994 60.192 290.546 59.328 292.466 57.6C294.002 56.128 294.77 53.952 294.77 51.072C294.77 47.808 293.778 45.408 291.794 43.872C289.81 42.4 286.578 41.664 282.098 41.664H271.442ZM372.274 96H354.898L350.482 82.56H326.482L321.97 96H304.594L329.842 28.224H348.082L372.274 96ZM329.746 70.464H347.026C342.994 58.368 340.178 49.504 338.578 43.872C337.362 47.84 334.418 56.704 329.746 70.464ZM394.361 28.224V96H377.657V28.224H394.361ZM405.126 28.224H422.502C436.07 51.904 444.102 66.4 446.598 71.712C446.15 65.888 445.926 51.392 445.926 28.224H462.054V96H444.678C433.414 76.48 425.478 62.208 420.87 53.184C421.126 59.392 421.254 73.664 421.254 96H405.126V28.224ZM503.918 96H487.214V41.664H469.262V28.224H521.966V41.664H503.918V96Z",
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