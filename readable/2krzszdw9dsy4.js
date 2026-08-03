(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 91282, e => {
    "use strict";
    let t, n, r;
    var o, i, a, l, u, c, s, d, f, p = e.i(43476),
        m = e.i(22016),
        v = e.i(45060);
    let h = e => (0, p.jsx)("svg", {
        viewBox: "0 0 20 20",
        fill: "none",
        stroke: "currentColor",
        ...e,
        children: (0, p.jsx)("path", {
            d: "M3 6h14M3 10h14M3 14h14",
            strokeWidth: 1.5,
            strokeLinecap: "round"
        })
    });
    var y = e.i(41063),
        g = e.i(71645);

    function b(e, t, {
        checkForDefaultPrevented: n = !0
    } = {}) {
        return function(r) {
            if (e?.(r), !1 === n || !r.defaultPrevented) return t?.(r)
        }
    }

    function E(e, t) {
        if ("function" == typeof e) return e(t);
        null != e && (e.current = t)
    }

    function w(...e) {
        return g.useCallback(function(...e) {
            return t => {
                let n = !1,
                    r = e.map(e => {
                        let r = E(e, t);
                        return n || "function" != typeof r || (n = !0), r
                    });
                if (n) return () => {
                    for (let t = 0; t < r.length; t++) {
                        let n = r[t];
                        "function" == typeof n ? n() : E(e[t], null)
                    }
                }
            }
        }(...e), e)
    }
    "u" > typeof window && window.document && window.document.createElement;
    var x = globalThis?.document ? g.useLayoutEffect : () => {},
        N = g[" useId ".trim().toString()] || (() => void 0),
        C = 0;

    function j(e) {
        let [t, n] = g.useState(N());
        return x(() => {
            e || n(e => e ?? String(C++))
        }, [e]), e || (t ? `radix-${t}` : "")
    }
    g[" useEffectEvent ".trim().toString()], g[" useInsertionEffect ".trim().toString()];
    var R = g[" useInsertionEffect ".trim().toString()] || x;
    Symbol("RADIX:SYNC_STATE");
    var S = e.i(74080);

    function O(e) {
        let t = g.forwardRef((t, n) => {
            var r;
            let o, i, {
                    children: a,
                    ...l
                } = t,
                u = null,
                c = !1,
                s = [];
            M(a) && "function" == typeof A && (a = A(a._payload)), g.Children.forEach(a, e => {
                var t;
                if (t = e, g.isValidElement(t) && "function" == typeof t.type && "__radixId" in t.type && t.type.__radixId === P) {
                    c = !0;
                    let t = "child" in e.props ? e.props.child : e.props.children;
                    M(t) && "function" == typeof A && (t = A(t._payload)), u = D(e, t), s.push(u?.props?.children)
                } else s.push(e)
            }), u ? u = g.cloneElement(u, void 0, s) : !c && 1 === g.Children.count(a) && g.isValidElement(a) && (u = a);
            let d = u ? (r = u, (i = (o = Object.getOwnPropertyDescriptor(r.props, "ref")?.get) && "isReactWarning" in o && o.isReactWarning) ? r.ref : (i = (o = Object.getOwnPropertyDescriptor(r, "ref")?.get) && "isReactWarning" in o && o.isReactWarning) ? r.props.ref : r.props.ref || r.ref) : void 0,
                f = w(n, d);
            if (!u) {
                if (a || 0 === a) throw Error(c ? L(e) : k(e));
                return a
            }
            let p = function(e, t) {
                let n = {
                    ...t
                };
                for (let r in t) {
                    let o = e[r],
                        i = t[r];
                    /^on[A-Z]/.test(r) ? o && i ? n[r] = (...e) => {
                        let t = i(...e);
                        return o(...e), t
                    } : o && (n[r] = o) : "style" === r ? n[r] = {
                        ...o,
                        ...i
                    } : "className" === r && (n[r] = [o, i].filter(Boolean).join(" "))
                }
                return {
                    ...e,
                    ...n
                }
            }(l, u.props ?? {});
            return u.type !== g.Fragment && (p.ref = n ? f : d), g.cloneElement(u, p)
        });
        return t.displayName = `${e}.Slot`, t
    }
    var P = Symbol.for("radix.slottable"),
        D = (e, t) => {
            if ("child" in e.props) {
                let t = e.props.child;
                return g.isValidElement(t) ? g.cloneElement(t, void 0, e.props.children(t.props.children)) : null
            }
            return g.isValidElement(t) ? t : null
        },
        T = Symbol.for("react.lazy");

    function M(e) {
        var t;
        return null != e && "object" == typeof e && "$$typeof" in e && e.$$typeof === T && "_payload" in e && "object" == typeof(t = e._payload) && null !== t && "then" in t
    }
    var k = e => `${e} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`,
        L = e => `${e} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`,
        A = g[" use ".trim().toString()],
        I = ["a", "button", "div", "form", "h2", "h3", "img", "input", "label", "li", "nav", "ol", "p", "select", "span", "svg", "ul"].reduce((e, t) => {
            let n = O(`Primitive.${t}`),
                r = g.forwardRef((e, r) => {
                    let {
                        asChild: o,
                        ...i
                    } = e;
                    return "u" > typeof window && (window[Symbol.for("radix-ui")] = !0), (0, p.jsx)(o ? n : t, {
                        ...i,
                        ref: r
                    })
                });
            return r.displayName = `Primitive.${t}`, {
                ...e,
                [t]: r
            }
        }, {});

    function _(e) {
        let t = g.useRef(e);
        return g.useEffect(() => {
            t.current = e
        }), g.useMemo(() => (...e) => t.current?.(...e), [])
    }
    var F = "dismissableLayer.update",
        W = g.createContext({
            layers: new Set,
            layersWithOutsidePointerEventsDisabled: new Set,
            branches: new Set
        }),
        $ = g.forwardRef((e, t) => {
            let {
                disableOutsidePointerEvents: n = !1,
                onEscapeKeyDown: r,
                onPointerDownOutside: o,
                onFocusOutside: i,
                onInteractOutside: a,
                onDismiss: l,
                ...u
            } = e, c = g.useContext(W), [s, f] = g.useState(null), m = s?.ownerDocument ?? globalThis?.document, [, v] = g.useState({}), h = w(t, e => f(e)), y = Array.from(c.layers), [E] = [...c.layersWithOutsidePointerEventsDisabled].slice(-1), x = y.indexOf(E), N = s ? y.indexOf(s) : -1, C = c.layersWithOutsidePointerEventsDisabled.size > 0, j = N >= x, R = function(e, t = globalThis?.document) {
                let n = _(e),
                    r = g.useRef(!1),
                    o = g.useRef(() => {});
                return g.useEffect(() => {
                    let e = e => {
                            if (e.target && !r.current) {
                                let r = function() {
                                        U("dismissableLayer.pointerDownOutside", n, i, {
                                            discrete: !0
                                        })
                                    },
                                    i = {
                                        originalEvent: e
                                    };
                                "touch" === e.pointerType ? (t.removeEventListener("click", o.current), o.current = r, t.addEventListener("click", o.current, {
                                    once: !0
                                })) : r()
                            } else t.removeEventListener("click", o.current);
                            r.current = !1
                        },
                        i = window.setTimeout(() => {
                            t.addEventListener("pointerdown", e)
                        }, 0);
                    return () => {
                        window.clearTimeout(i), t.removeEventListener("pointerdown", e), t.removeEventListener("click", o.current)
                    }
                }, [t, n]), {
                    onPointerDownCapture: () => r.current = !0
                }
            }(e => {
                let t = e.target,
                    n = [...c.branches].some(e => e.contains(t));
                j && !n && (o?.(e), a?.(e), e.defaultPrevented || l?.())
            }, m), S = function(e, t = globalThis?.document) {
                let n = _(e),
                    r = g.useRef(!1);
                return g.useEffect(() => {
                    let e = e => {
                        e.target && !r.current && U("dismissableLayer.focusOutside", n, {
                            originalEvent: e
                        }, {
                            discrete: !1
                        })
                    };
                    return t.addEventListener("focusin", e), () => t.removeEventListener("focusin", e)
                }, [t, n]), {
                    onFocusCapture: () => r.current = !0,
                    onBlurCapture: () => r.current = !1
                }
            }(e => {
                let t = e.target;
                ![...c.branches].some(e => e.contains(t)) && (i?.(e), a?.(e), e.defaultPrevented || l?.())
            }, m);
            return ! function(e, t = globalThis?.document) {
                let n = _(e);
                g.useEffect(() => {
                    let e = e => {
                        "Escape" === e.key && n(e)
                    };
                    return t.addEventListener("keydown", e, {
                        capture: !0
                    }), () => t.removeEventListener("keydown", e, {
                        capture: !0
                    })
                }, [n, t])
            }(e => {
                N === c.layers.size - 1 && (r?.(e), !e.defaultPrevented && l && (e.preventDefault(), l()))
            }, m), g.useEffect(() => {
                if (s) return n && (0 === c.layersWithOutsidePointerEventsDisabled.size && (d = m.body.style.pointerEvents, m.body.style.pointerEvents = "none"), c.layersWithOutsidePointerEventsDisabled.add(s)), c.layers.add(s), B(), () => {
                    n && (c.layersWithOutsidePointerEventsDisabled.delete(s), 0 === c.layersWithOutsidePointerEventsDisabled.size && (m.body.style.pointerEvents = d))
                }
            }, [s, m, n, c]), g.useEffect(() => () => {
                s && (c.layers.delete(s), c.layersWithOutsidePointerEventsDisabled.delete(s), B())
            }, [s, c]), g.useEffect(() => {
                let e = () => v({});
                return document.addEventListener(F, e), () => document.removeEventListener(F, e)
            }, []), (0, p.jsx)(I.div, {
                ...u,
                ref: h,
                style: {
                    pointerEvents: C ? j ? "auto" : "none" : void 0,
                    ...e.style
                },
                onFocusCapture: b(e.onFocusCapture, S.onFocusCapture),
                onBlurCapture: b(e.onBlurCapture, S.onBlurCapture),
                onPointerDownCapture: b(e.onPointerDownCapture, R.onPointerDownCapture)
            })
        });

    function B() {
        let e = new CustomEvent(F);
        document.dispatchEvent(e)
    }

    function U(e, t, n, {
        discrete: r
    }) {
        let o = n.originalEvent.target,
            i = new CustomEvent(e, {
                bubbles: !1,
                cancelable: !0,
                detail: n
            });
        if (t && o.addEventListener(e, t, {
                once: !0
            }), r) o && S.flushSync(() => o.dispatchEvent(i));
        else o.dispatchEvent(i)
    }
    $.displayName = "DismissableLayer", g.forwardRef((e, t) => {
        let n = g.useContext(W),
            r = g.useRef(null),
            o = w(t, r);
        return g.useEffect(() => {
            let e = r.current;
            if (e) return n.branches.add(e), () => {
                n.branches.delete(e)
            }
        }, [n.branches]), (0, p.jsx)(I.div, {
            ...e,
            ref: o
        })
    }).displayName = "DismissableLayerBranch";
    var z = "focusScope.autoFocusOnMount",
        K = "focusScope.autoFocusOnUnmount",
        Y = {
            bubbles: !1,
            cancelable: !0
        },
        X = g.forwardRef((e, t) => {
            let {
                loop: n = !1,
                trapped: r = !1,
                onMountAutoFocus: o,
                onUnmountAutoFocus: i,
                ...a
            } = e, [l, u] = g.useState(null), c = _(o), s = _(i), d = g.useRef(null), f = w(t, e => u(e)), m = g.useRef({
                paused: !1,
                pause() {
                    this.paused = !0
                },
                resume() {
                    this.paused = !1
                }
            }).current;
            g.useEffect(() => {
                if (r) {
                    let e = function(e) {
                            if (m.paused || !l) return;
                            let t = e.target;
                            l.contains(t) ? d.current = t : Z(d.current, {
                                select: !0
                            })
                        },
                        t = function(e) {
                            if (m.paused || !l) return;
                            let t = e.relatedTarget;
                            null !== t && (l.contains(t) || Z(d.current, {
                                select: !0
                            }))
                        };
                    document.addEventListener("focusin", e), document.addEventListener("focusout", t);
                    let n = new MutationObserver(function(e) {
                        if (document.activeElement === document.body)
                            for (let t of e) t.removedNodes.length > 0 && Z(l)
                    });
                    return l && n.observe(l, {
                        childList: !0,
                        subtree: !0
                    }), () => {
                        document.removeEventListener("focusin", e), document.removeEventListener("focusout", t), n.disconnect()
                    }
                }
            }, [r, l, m.paused]), g.useEffect(() => {
                if (l) {
                    q.add(m);
                    let e = document.activeElement;
                    if (!l.contains(e)) {
                        let t = new CustomEvent(z, Y);
                        l.addEventListener(z, c), l.dispatchEvent(t), t.defaultPrevented || (function(e, {
                            select: t = !1
                        } = {}) {
                            let n = document.activeElement;
                            for (let r of e)
                                if (Z(r, {
                                        select: t
                                    }), document.activeElement !== n) return
                        }(H(l).filter(e => "A" !== e.tagName), {
                            select: !0
                        }), document.activeElement === e && Z(l))
                    }
                    return () => {
                        l.removeEventListener(z, c), setTimeout(() => {
                            let t = new CustomEvent(K, Y);
                            l.addEventListener(K, s), l.dispatchEvent(t), t.defaultPrevented || Z(e ?? document.body, {
                                select: !0
                            }), l.removeEventListener(K, s), q.remove(m)
                        }, 0)
                    }
                }
            }, [l, c, s, m]);
            let v = g.useCallback(e => {
                if (!n && !r || m.paused) return;
                let t = "Tab" === e.key && !e.altKey && !e.ctrlKey && !e.metaKey,
                    o = document.activeElement;
                if (t && o) {
                    var i;
                    let t, r = e.currentTarget,
                        [a, l] = [V(t = H(i = r), i), V(t.reverse(), i)];
                    a && l ? e.shiftKey || o !== l ? e.shiftKey && o === a && (e.preventDefault(), n && Z(l, {
                        select: !0
                    })) : (e.preventDefault(), n && Z(a, {
                        select: !0
                    })) : o === r && e.preventDefault()
                }
            }, [n, r, m.paused]);
            return (0, p.jsx)(I.div, {
                tabIndex: -1,
                ...a,
                ref: f,
                onKeyDown: v
            })
        });

    function H(e) {
        let t = [],
            n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
                acceptNode: e => {
                    let t = "INPUT" === e.tagName && "hidden" === e.type;
                    return e.disabled || e.hidden || t ? NodeFilter.FILTER_SKIP : e.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP
                }
            });
        for (; n.nextNode();) t.push(n.currentNode);
        return t
    }

    function V(e, t) {
        for (let n of e)
            if (! function(e, {
                    upTo: t
                }) {
                    if ("hidden" === getComputedStyle(e).visibility) return !0;
                    for (; e && (void 0 === t || e !== t);) {
                        if ("none" === getComputedStyle(e).display) return !0;
                        e = e.parentElement
                    }
                    return !1
                }(n, {
                    upTo: t
                })) return n
    }

    function Z(e, {
        select: t = !1
    } = {}) {
        if (e && e.focus) {
            var n;
            let r = document.activeElement;
            e.focus({
                preventScroll: !0
            }), e !== r && (n = e) instanceof HTMLInputElement && "select" in n && t && e.select()
        }
    }
    X.displayName = "FocusScope";
    var q = (r = [], {
        add(e) {
            let t = r[0];
            e !== t && t?.pause(), (r = G(r, e)).unshift(e)
        },
        remove(e) {
            r = G(r, e), r[0]?.resume()
        }
    });

    function G(e, t) {
        let n = [...e],
            r = n.indexOf(t);
        return -1 !== r && n.splice(r, 1), n
    }
    var J = g.forwardRef((e, t) => {
        let {
            container: n,
            ...r
        } = e, [o, i] = g.useState(!1);
        x(() => i(!0), []);
        let a = n || o && globalThis?.document?.body;
        return a ? S.createPortal((0, p.jsx)(I.div, {
            ...r,
            ref: t
        }), a) : null
    });
    J.displayName = "Portal";
    var Q = e => {
        var t;
        let n, r, {
                present: o,
                children: i
            } = e,
            a = function(e) {
                var t, n;
                let [r, o] = g.useState(), i = g.useRef(null), a = g.useRef(e), l = g.useRef("none"), [u, c] = (t = e ? "mounted" : "unmounted", n = {
                    mounted: {
                        UNMOUNT: "unmounted",
                        ANIMATION_OUT: "unmountSuspended"
                    },
                    unmountSuspended: {
                        MOUNT: "mounted",
                        ANIMATION_END: "unmounted"
                    },
                    unmounted: {
                        MOUNT: "mounted"
                    }
                }, g.useReducer((e, t) => n[e][t] ?? e, t));
                return g.useEffect(() => {
                    let e = et(i.current);
                    l.current = "mounted" === u ? e : "none"
                }, [u]), x(() => {
                    let t = i.current,
                        n = a.current;
                    if (n !== e) {
                        let r = l.current,
                            o = et(t);
                        e ? c("MOUNT") : "none" === o || t?.display === "none" ? c("UNMOUNT") : n && r !== o ? c("ANIMATION_OUT") : c("UNMOUNT"), a.current = e
                    }
                }, [e, c]), x(() => {
                    if (r) {
                        let e, t = r.ownerDocument.defaultView ?? window,
                            n = n => {
                                let o = et(i.current).includes(CSS.escape(n.animationName));
                                if (n.target === r && o && (c("ANIMATION_END"), !a.current)) {
                                    let n = r.style.animationFillMode;
                                    r.style.animationFillMode = "forwards", e = t.setTimeout(() => {
                                        "forwards" === r.style.animationFillMode && (r.style.animationFillMode = n)
                                    })
                                }
                            },
                            o = e => {
                                e.target === r && (l.current = et(i.current))
                            };
                        return r.addEventListener("animationstart", o), r.addEventListener("animationcancel", n), r.addEventListener("animationend", n), () => {
                            t.clearTimeout(e), r.removeEventListener("animationstart", o), r.removeEventListener("animationcancel", n), r.removeEventListener("animationend", n)
                        }
                    }
                    c("ANIMATION_END")
                }, [r, c]), {
                    isPresent: ["mounted", "unmountSuspended"].includes(u),
                    ref: g.useCallback(e => {
                        i.current = e ? getComputedStyle(e) : null, o(e)
                    }, [])
                }
            }(o),
            l = "function" == typeof i ? i({
                present: a.isPresent
            }) : g.Children.only(i),
            u = function(...e) {
                let t = g.useRef(e);
                return t.current = e, g.useCallback(e => {
                    let n = t.current,
                        r = !1,
                        o = n.map(t => {
                            let n = ee(t, e);
                            return r || "function" != typeof n || (r = !0), n
                        });
                    if (r) return () => {
                        for (let e = 0; e < o.length; e++) {
                            let t = o[e];
                            "function" == typeof t ? t() : ee(n[e], null)
                        }
                    }
                }, [])
            }(a.ref, (t = l, (r = (n = Object.getOwnPropertyDescriptor(t.props, "ref")?.get) && "isReactWarning" in n && n.isReactWarning) ? t.ref : (r = (n = Object.getOwnPropertyDescriptor(t, "ref")?.get) && "isReactWarning" in n && n.isReactWarning) ? t.props.ref : t.props.ref || t.ref));
        return "function" == typeof i || a.isPresent ? g.cloneElement(l, {
            ref: u
        }) : null
    };

    function ee(e, t) {
        if ("function" == typeof e) return e(t);
        null != e && (e.current = t)
    }

    function et(e) {
        return e?.animationName || "none"
    }
    Q.displayName = "Presence";
    var en = 0,
        er = null;

    function eo() {
        let e = document.createElement("span");
        return e.setAttribute("data-radix-focus-guard", ""), e.tabIndex = 0, e.style.outline = "none", e.style.opacity = "0", e.style.position = "fixed", e.style.pointerEvents = "none", e
    }
    var ei = function() {
        return (ei = Object.assign || function(e) {
            for (var t, n = 1, r = arguments.length; n < r; n++)
                for (var o in t = arguments[n]) Object.prototype.hasOwnProperty.call(t, o) && (e[o] = t[o]);
            return e
        }).apply(this, arguments)
    };

    function ea(e, t) {
        var n = {};
        for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && 0 > t.indexOf(r) && (n[r] = e[r]);
        if (null != e && "function" == typeof Object.getOwnPropertySymbols)
            for (var o = 0, r = Object.getOwnPropertySymbols(e); o < r.length; o++) 0 > t.indexOf(r[o]) && Object.prototype.propertyIsEnumerable.call(e, r[o]) && (n[r[o]] = e[r[o]]);
        return n
    }
    var el = ("function" == typeof SuppressedError && SuppressedError, "right-scroll-bar-position"),
        eu = "width-before-scroll-bar";

    function ec(e, t) {
        return "function" == typeof e ? e(t) : e && (e.current = t), e
    }
    var es = "u" > typeof window ? g.useLayoutEffect : g.useEffect,
        ed = new WeakMap,
        ef = (void 0 === o && (o = {}), (void 0 === i && (i = function(e) {
            return e
        }), a = [], l = !1, u = {
            read: function() {
                if (l) throw Error("Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.");
                return a.length ? a[a.length - 1] : null
            },
            useMedium: function(e) {
                var t = i(e, l);
                return a.push(t),
                    function() {
                        a = a.filter(function(e) {
                            return e !== t
                        })
                    }
            },
            assignSyncMedium: function(e) {
                for (l = !0; a.length;) {
                    var t = a;
                    a = [], t.forEach(e)
                }
                a = {
                    push: function(t) {
                        return e(t)
                    },
                    filter: function() {
                        return a
                    }
                }
            },
            assignMedium: function(e) {
                l = !0;
                var t = [];
                if (a.length) {
                    var n = a;
                    a = [], n.forEach(e), t = a
                }
                var r = function() {
                        var n = t;
                        t = [], n.forEach(e)
                    },
                    o = function() {
                        return Promise.resolve().then(r)
                    };
                o(), a = {
                    push: function(e) {
                        t.push(e), o()
                    },
                    filter: function(e) {
                        return t = t.filter(e), a
                    }
                }
            }
        }).options = ei({
            async: !0,
            ssr: !1
        }, o), u),
        ep = function() {},
        em = g.forwardRef(function(e, t) {
            var n, r, o, i, a = g.useRef(null),
                l = g.useState({
                    onScrollCapture: ep,
                    onWheelCapture: ep,
                    onTouchMoveCapture: ep
                }),
                u = l[0],
                c = l[1],
                s = e.forwardProps,
                d = e.children,
                f = e.className,
                p = e.removeScrollBar,
                m = e.enabled,
                v = e.shards,
                h = e.sideCar,
                y = e.noRelative,
                b = e.noIsolation,
                E = e.inert,
                w = e.allowPinchZoom,
                x = e.as,
                N = e.gapMode,
                C = ea(e, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]),
                j = (n = [a, t], r = function(e) {
                    return n.forEach(function(t) {
                        return ec(t, e)
                    })
                }, (o = (0, g.useState)(function() {
                    return {
                        value: null,
                        callback: r,
                        facade: {
                            get current() {
                                return o.value
                            },
                            set current(value) {
                                var e = o.value;
                                e !== value && (o.value = value, o.callback(value, e))
                            }
                        }
                    }
                })[0]).callback = r, i = o.facade, es(function() {
                    var e = ed.get(i);
                    if (e) {
                        var t = new Set(e),
                            r = new Set(n),
                            o = i.current;
                        t.forEach(function(e) {
                            r.has(e) || ec(e, null)
                        }), r.forEach(function(e) {
                            t.has(e) || ec(e, o)
                        })
                    }
                    ed.set(i, n)
                }, [n]), i),
                R = ei(ei({}, C), u);
            return g.createElement(g.Fragment, null, m && g.createElement(h, {
                sideCar: ef,
                removeScrollBar: p,
                shards: v,
                noRelative: y,
                noIsolation: b,
                inert: E,
                setCallbacks: c,
                allowPinchZoom: !!w,
                lockRef: a,
                gapMode: N
            }), s ? g.cloneElement(g.Children.only(d), ei(ei({}, R), {
                ref: j
            })) : g.createElement(void 0 === x ? "div" : x, ei({}, R, {
                className: f,
                ref: j
            }), d))
        });
    em.defaultProps = {
        enabled: !0,
        removeScrollBar: !0,
        inert: !1
    }, em.classNames = {
        fullWidth: eu,
        zeroRight: el
    };
    var ev = function(e) {
        var t = e.sideCar,
            n = ea(e, ["sideCar"]);
        if (!t) throw Error("Sidecar: please provide `sideCar` property to import the right car");
        var r = t.read();
        if (!r) throw Error("Sidecar medium not found");
        return g.createElement(r, ei({}, n))
    };
    ev.isSideCarExport = !0;
    var eh = function() {
            var e = 0,
                t = null;
            return {
                add: function(n) {
                    if (0 == e && (t = function() {
                            if (!document) return null;
                            var e = document.createElement("style");
                            e.type = "text/css";
                            var t = f || ("u" > typeof __webpack_nonce__ ? __webpack_nonce__ : void 0);
                            return t && e.setAttribute("nonce", t), e
                        }())) {
                        var r, o;
                        (r = t).styleSheet ? r.styleSheet.cssText = n : r.appendChild(document.createTextNode(n)), o = t, (document.head || document.getElementsByTagName("head")[0]).appendChild(o)
                    }
                    e++
                },
                remove: function() {
                    --e || !t || (t.parentNode && t.parentNode.removeChild(t), t = null)
                }
            }
        },
        ey = function() {
            var e = eh();
            return function(t, n) {
                g.useEffect(function() {
                    return e.add(t),
                        function() {
                            e.remove()
                        }
                }, [t && n])
            }
        },
        eg = function() {
            var e = ey();
            return function(t) {
                return e(t.styles, t.dynamic), null
            }
        },
        eb = {
            left: 0,
            top: 0,
            right: 0,
            gap: 0
        },
        eE = function(e) {
            return parseInt(e || "", 10) || 0
        },
        ew = function(e) {
            var t = window.getComputedStyle(document.body),
                n = t["padding" === e ? "paddingLeft" : "marginLeft"],
                r = t["padding" === e ? "paddingTop" : "marginTop"],
                o = t["padding" === e ? "paddingRight" : "marginRight"];
            return [eE(n), eE(r), eE(o)]
        },
        ex = function(e) {
            if (void 0 === e && (e = "margin"), "u" < typeof window) return eb;
            var t = ew(e),
                n = document.documentElement.clientWidth,
                r = window.innerWidth;
            return {
                left: t[0],
                top: t[1],
                right: t[2],
                gap: Math.max(0, r - n + t[2] - t[0])
            }
        },
        eN = eg(),
        eC = "data-scroll-locked",
        ej = function(e, t, n, r) {
            var o = e.left,
                i = e.top,
                a = e.right,
                l = e.gap;
            return void 0 === n && (n = "margin"), "\n  .".concat("with-scroll-bars-hidden", " {\n   overflow: hidden ").concat(r, ";\n   padding-right: ").concat(l, "px ").concat(r, ";\n  }\n  body[").concat(eC, "] {\n    overflow: hidden ").concat(r, ";\n    overscroll-behavior: contain;\n    ").concat([t && "position: relative ".concat(r, ";"), "margin" === n && "\n    padding-left: ".concat(o, "px;\n    padding-top: ").concat(i, "px;\n    padding-right: ").concat(a, "px;\n    margin-left:0;\n    margin-top:0;\n    margin-right: ").concat(l, "px ").concat(r, ";\n    "), "padding" === n && "padding-right: ".concat(l, "px ").concat(r, ";")].filter(Boolean).join(""), "\n  }\n  \n  .").concat(el, " {\n    right: ").concat(l, "px ").concat(r, ";\n  }\n  \n  .").concat(eu, " {\n    margin-right: ").concat(l, "px ").concat(r, ";\n  }\n  \n  .").concat(el, " .").concat(el, " {\n    right: 0 ").concat(r, ";\n  }\n  \n  .").concat(eu, " .").concat(eu, " {\n    margin-right: 0 ").concat(r, ";\n  }\n  \n  body[").concat(eC, "] {\n    ").concat("--removed-body-scroll-bar-size", ": ").concat(l, "px;\n  }\n")
        },
        eR = function() {
            var e = parseInt(document.body.getAttribute(eC) || "0", 10);
            return isFinite(e) ? e : 0
        },
        eS = function() {
            g.useEffect(function() {
                return document.body.setAttribute(eC, (eR() + 1).toString()),
                    function() {
                        var e = eR() - 1;
                        e <= 0 ? document.body.removeAttribute(eC) : document.body.setAttribute(eC, e.toString())
                    }
            }, [])
        },
        eO = function(e) {
            var t = e.noRelative,
                n = e.noImportant,
                r = e.gapMode,
                o = void 0 === r ? "margin" : r;
            eS();
            var i = g.useMemo(function() {
                return ex(o)
            }, [o]);
            return g.createElement(eN, {
                styles: ej(i, !t, o, n ? "" : "!important")
            })
        },
        eP = !1;
    if ("u" > typeof window) try {
        var eD = Object.defineProperty({}, "passive", {
            get: function() {
                return eP = !0, !0
            }
        });
        window.addEventListener("test", eD, eD), window.removeEventListener("test", eD, eD)
    } catch (e) {
        eP = !1
    }
    var eT = !!eP && {
            passive: !1
        },
        eM = function(e, t) {
            if (!(e instanceof Element)) return !1;
            var n = window.getComputedStyle(e);
            return "hidden" !== n[t] && (n.overflowY !== n.overflowX || "TEXTAREA" === e.tagName || "visible" !== n[t])
        },
        ek = function(e, t) {
            var n = t.ownerDocument,
                r = t;
            do {
                if ("u" > typeof ShadowRoot && r instanceof ShadowRoot && (r = r.host), eL(e, r)) {
                    var o = eA(e, r);
                    if (o[1] > o[2]) return !0
                }
                r = r.parentNode
            } while (r && r !== n.body) return !1
        },
        eL = function(e, t) {
            return "v" === e ? eM(t, "overflowY") : eM(t, "overflowX")
        },
        eA = function(e, t) {
            return "v" === e ? [t.scrollTop, t.scrollHeight, t.clientHeight] : [t.scrollLeft, t.scrollWidth, t.clientWidth]
        },
        eI = function(e, t, n, r, o) {
            var i, a = (i = window.getComputedStyle(t).direction, "h" === e && "rtl" === i ? -1 : 1),
                l = a * r,
                u = n.target,
                c = t.contains(u),
                s = !1,
                d = l > 0,
                f = 0,
                p = 0;
            do {
                if (!u) break;
                var m = eA(e, u),
                    v = m[0],
                    h = m[1] - m[2] - a * v;
                (v || h) && eL(e, u) && (f += h, p += v);
                var y = u.parentNode;
                u = y && y.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? y.host : y
            } while (!c && u !== document.body || c && (t.contains(u) || t === u)) return d && (o && 1 > Math.abs(f) || !o && l > f) ? s = !0 : !d && (o && 1 > Math.abs(p) || !o && -l > p) && (s = !0), s
        },
        e_ = function(e) {
            return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0]
        },
        eF = function(e) {
            return [e.deltaX, e.deltaY]
        },
        eW = function(e) {
            return e && "current" in e ? e.current : e
        },
        e$ = 0,
        eB = [];
    let eU = (c = function(e) {
        var t = g.useRef([]),
            n = g.useRef([0, 0]),
            r = g.useRef(),
            o = g.useState(e$++)[0],
            i = g.useState(eg)[0],
            a = g.useRef(e);
        g.useEffect(function() {
            a.current = e
        }, [e]), g.useEffect(function() {
            if (e.inert) {
                document.body.classList.add("block-interactivity-".concat(o));
                var t = (function(e, t, n) {
                    if (n || 2 == arguments.length)
                        for (var r, o = 0, i = t.length; o < i; o++) !r && o in t || (r || (r = Array.prototype.slice.call(t, 0, o)), r[o] = t[o]);
                    return e.concat(r || Array.prototype.slice.call(t))
                })([e.lockRef.current], (e.shards || []).map(eW), !0).filter(Boolean);
                return t.forEach(function(e) {
                        return e.classList.add("allow-interactivity-".concat(o))
                    }),
                    function() {
                        document.body.classList.remove("block-interactivity-".concat(o)), t.forEach(function(e) {
                            return e.classList.remove("allow-interactivity-".concat(o))
                        })
                    }
            }
        }, [e.inert, e.lockRef.current, e.shards]);
        var l = g.useCallback(function(e, t) {
                if ("touches" in e && 2 === e.touches.length || "wheel" === e.type && e.ctrlKey) return !a.current.allowPinchZoom;
                var o, i = e_(e),
                    l = n.current,
                    u = "deltaX" in e ? e.deltaX : l[0] - i[0],
                    c = "deltaY" in e ? e.deltaY : l[1] - i[1],
                    s = e.target,
                    d = Math.abs(u) > Math.abs(c) ? "h" : "v";
                if ("touches" in e && "h" === d && "range" === s.type) return !1;
                var f = window.getSelection(),
                    p = f && f.anchorNode;
                if (p && (p === s || p.contains(s))) return !1;
                var m = ek(d, s);
                if (!m) return !0;
                if (m ? o = d : (o = "v" === d ? "h" : "v", m = ek(d, s)), !m) return !1;
                if (!r.current && "changedTouches" in e && (u || c) && (r.current = o), !o) return !0;
                var v = r.current || o;
                return eI(v, t, e, "h" === v ? u : c, !0)
            }, []),
            u = g.useCallback(function(e) {
                if (eB.length && eB[eB.length - 1] === i) {
                    var n = "deltaY" in e ? eF(e) : e_(e),
                        r = t.current.filter(function(t) {
                            var r;
                            return t.name === e.type && (t.target === e.target || e.target === t.shadowParent) && (r = t.delta, r[0] === n[0] && r[1] === n[1])
                        })[0];
                    if (r && r.should) {
                        e.cancelable && e.preventDefault();
                        return
                    }
                    if (!r) {
                        var o = (a.current.shards || []).map(eW).filter(Boolean).filter(function(t) {
                            return t.contains(e.target)
                        });
                        (o.length > 0 ? l(e, o[0]) : !a.current.noIsolation) && e.cancelable && e.preventDefault()
                    }
                }
            }, []),
            c = g.useCallback(function(e, n, r, o) {
                var i = {
                    name: e,
                    delta: n,
                    target: r,
                    should: o,
                    shadowParent: function(e) {
                        for (var t = null; null !== e;) e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
                        return t
                    }(r)
                };
                t.current.push(i), setTimeout(function() {
                    t.current = t.current.filter(function(e) {
                        return e !== i
                    })
                }, 1)
            }, []),
            s = g.useCallback(function(e) {
                n.current = e_(e), r.current = void 0
            }, []),
            d = g.useCallback(function(t) {
                c(t.type, eF(t), t.target, l(t, e.lockRef.current))
            }, []),
            f = g.useCallback(function(t) {
                c(t.type, e_(t), t.target, l(t, e.lockRef.current))
            }, []);
        g.useEffect(function() {
            return eB.push(i), e.setCallbacks({
                    onScrollCapture: d,
                    onWheelCapture: d,
                    onTouchMoveCapture: f
                }), document.addEventListener("wheel", u, eT), document.addEventListener("touchmove", u, eT), document.addEventListener("touchstart", s, eT),
                function() {
                    eB = eB.filter(function(e) {
                        return e !== i
                    }), document.removeEventListener("wheel", u, eT), document.removeEventListener("touchmove", u, eT), document.removeEventListener("touchstart", s, eT)
                }
        }, []);
        var p = e.removeScrollBar,
            m = e.inert;
        return g.createElement(g.Fragment, null, m ? g.createElement(i, {
            styles: "\n  .block-interactivity-".concat(o, " {pointer-events: none;}\n  .allow-interactivity-").concat(o, " {pointer-events: all;}\n")
        }) : null, p ? g.createElement(eO, {
            noRelative: e.noRelative,
            gapMode: e.gapMode
        }) : null)
    }, ef.useMedium(c), ev);
    var ez = g.forwardRef(function(e, t) {
        return g.createElement(em, ei({}, e, {
            ref: t,
            sideCar: eU
        }))
    });
    ez.classNames = em.classNames;
    var eK = new WeakMap,
        eY = new WeakMap,
        eX = {},
        eH = 0,
        eV = function(e) {
            return e && (e.host || eV(e.parentNode))
        },
        eZ = function(e, t, n, r) {
            var o = (Array.isArray(e) ? e : [e]).map(function(e) {
                if (t.contains(e)) return e;
                var n = eV(e);
                return n && t.contains(n) ? n : (console.error("aria-hidden", e, "in not contained inside", t, ". Doing nothing"), null)
            }).filter(function(e) {
                return !!e
            });
            eX[n] || (eX[n] = new WeakMap);
            var i = eX[n],
                a = [],
                l = new Set,
                u = new Set(o),
                c = function(e) {
                    !e || l.has(e) || (l.add(e), c(e.parentNode))
                };
            o.forEach(c);
            var s = function(e) {
                !e || u.has(e) || Array.prototype.forEach.call(e.children, function(e) {
                    if (l.has(e)) s(e);
                    else try {
                        var t = e.getAttribute(r),
                            o = null !== t && "false" !== t,
                            u = (eK.get(e) || 0) + 1,
                            c = (i.get(e) || 0) + 1;
                        eK.set(e, u), i.set(e, c), a.push(e), 1 === u && o && eY.set(e, !0), 1 === c && e.setAttribute(n, "true"), o || e.setAttribute(r, "true")
                    } catch (t) {
                        console.error("aria-hidden: cannot operate on ", e, t)
                    }
                })
            };
            return s(t), l.clear(), eH++,
                function() {
                    a.forEach(function(e) {
                        var t = eK.get(e) - 1,
                            o = i.get(e) - 1;
                        eK.set(e, t), i.set(e, o), t || (eY.has(e) || e.removeAttribute(r), eY.delete(e)), o || e.removeAttribute(n)
                    }), --eH || (eK = new WeakMap, eK = new WeakMap, eY = new WeakMap, eX = {})
                }
        },
        eq = function(e, t, n) {
            void 0 === n && (n = "data-aria-hidden");
            var r = Array.from(Array.isArray(e) ? e : [e]),
                o = t || ("u" < typeof document ? null : (Array.isArray(e) ? e[0] : e).ownerDocument.body);
            return o ? (r.push.apply(r, Array.from(o.querySelectorAll("[aria-live], script"))), eZ(r, o, n, "aria-hidden")) : function() {
                return null
            }
        },
        eG = "Dialog",
        [eJ, eQ] = function(e, t = []) {
            let n = [],
                r = () => {
                    let t = n.map(e => g.createContext(e));
                    return function(n) {
                        let r = n?.[e] || t;
                        return g.useMemo(() => ({
                            [`__scope${e}`]: {
                                ...n,
                                [e]: r
                            }
                        }), [n, r])
                    }
                };
            return r.scopeName = e, [function(t, r) {
                let o = g.createContext(r);
                o.displayName = t + "Context";
                let i = n.length;
                n = [...n, r];
                let a = t => {
                    let {
                        scope: n,
                        children: r,
                        ...a
                    } = t, l = n?.[e]?.[i] || o, u = g.useMemo(() => a, Object.values(a));
                    return (0, p.jsx)(l.Provider, {
                        value: u,
                        children: r
                    })
                };
                return a.displayName = t + "Provider", [a, function(n, a) {
                    let l = a?.[e]?.[i] || o,
                        u = g.useContext(l);
                    if (u) return u;
                    if (void 0 !== r) return r;
                    throw Error(`\`${n}\` must be used within \`${t}\``)
                }]
            }, function(...e) {
                let t = e[0];
                if (1 === e.length) return t;
                let n = () => {
                    let n = e.map(e => ({
                        useScope: e(),
                        scopeName: e.scopeName
                    }));
                    return function(e) {
                        let r = n.reduce((t, {
                            useScope: n,
                            scopeName: r
                        }) => {
                            let o = n(e)[`__scope${r}`];
                            return {
                                ...t,
                                ...o
                            }
                        }, {});
                        return g.useMemo(() => ({
                            [`__scope${t.scopeName}`]: r
                        }), [r])
                    }
                };
                return n.scopeName = t.scopeName, n
            }(r, ...t)]
        }(eG),
        [e0, e1] = eJ(eG),
        e2 = e => {
            let {
                __scopeDialog: t,
                children: n,
                open: r,
                defaultOpen: o,
                onOpenChange: i,
                modal: a = !0
            } = e, l = g.useRef(null), u = g.useRef(null), [c, s] = function({
                prop: e,
                defaultProp: t,
                onChange: n = () => {},
                caller: r
            }) {
                let [o, i, a] = function({
                    defaultProp: e,
                    onChange: t
                }) {
                    let [n, r] = g.useState(e), o = g.useRef(n), i = g.useRef(t);
                    return R(() => {
                        i.current = t
                    }, [t]), g.useEffect(() => {
                        o.current !== n && (i.current?.(n), o.current = n)
                    }, [n, o]), [n, r, i]
                }({
                    defaultProp: t,
                    onChange: n
                }), l = void 0 !== e, u = l ? e : o;
                {
                    let t = g.useRef(void 0 !== e);
                    g.useEffect(() => {
                        let e = t.current;
                        if (e !== l) {
                            let t = l ? "controlled" : "uncontrolled";
                            console.warn(`${r} is changing from ${e?"controlled":"uncontrolled"} to ${t}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`)
                        }
                        t.current = l
                    }, [l, r])
                }
                return [u, g.useCallback(t => {
                    if (l) {
                        let n = "function" == typeof t ? t(e) : t;
                        n !== e && a.current?.(n)
                    } else i(t)
                }, [l, e, i, a])]
            }({
                prop: r,
                defaultProp: o ?? !1,
                onChange: i,
                caller: eG
            });
            return (0, p.jsx)(e0, {
                scope: t,
                triggerRef: l,
                contentRef: u,
                contentId: j(),
                titleId: j(),
                descriptionId: j(),
                open: c,
                onOpenChange: s,
                onOpenToggle: g.useCallback(() => s(e => !e), [s]),
                modal: a,
                children: n
            })
        };
    e2.displayName = eG;
    var e4 = "DialogTrigger",
        e6 = g.forwardRef((e, t) => {
            let {
                __scopeDialog: n,
                ...r
            } = e, o = e1(e4, n), i = w(t, o.triggerRef);
            return (0, p.jsx)(I.button, {
                type: "button",
                "aria-haspopup": "dialog",
                "aria-expanded": o.open,
                "aria-controls": o.open ? o.contentId : void 0,
                "data-state": tp(o.open),
                ...r,
                ref: i,
                onClick: b(e.onClick, o.onOpenToggle)
            })
        });
    e6.displayName = e4;
    var e7 = "DialogPortal",
        [e3, e5] = eJ(e7, {
            forceMount: void 0
        }),
        e8 = e => {
            let {
                __scopeDialog: t,
                forceMount: n,
                children: r,
                container: o
            } = e, i = e1(e7, t);
            return (0, p.jsx)(e3, {
                scope: t,
                forceMount: n,
                children: g.Children.map(r, e => (0, p.jsx)(Q, {
                    present: n || i.open,
                    children: (0, p.jsx)(J, {
                        asChild: !0,
                        container: o,
                        children: e
                    })
                }))
            })
        };
    e8.displayName = e7;
    var e9 = "DialogOverlay",
        te = g.forwardRef((e, t) => {
            let n = e5(e9, e.__scopeDialog),
                {
                    forceMount: r = n.forceMount,
                    ...o
                } = e,
                i = e1(e9, e.__scopeDialog);
            return i.modal ? (0, p.jsx)(Q, {
                present: r || i.open,
                children: (0, p.jsx)(tn, {
                    ...o,
                    ref: t
                })
            }) : null
        });
    te.displayName = e9;
    var tt = O("DialogOverlay.RemoveScroll"),
        tn = g.forwardRef((e, t) => {
            let {
                __scopeDialog: n,
                ...r
            } = e, o = e1(e9, n);
            return (0, p.jsx)(ez, {
                as: tt,
                allowPinchZoom: !0,
                shards: [o.contentRef],
                children: (0, p.jsx)(I.div, {
                    "data-state": tp(o.open),
                    ...r,
                    ref: t,
                    style: {
                        pointerEvents: "auto",
                        ...r.style
                    }
                })
            })
        }),
        tr = "DialogContent",
        to = g.forwardRef((e, t) => {
            let n = e5(tr, e.__scopeDialog),
                {
                    forceMount: r = n.forceMount,
                    ...o
                } = e,
                i = e1(tr, e.__scopeDialog);
            return (0, p.jsx)(Q, {
                present: r || i.open,
                children: i.modal ? (0, p.jsx)(ti, {
                    ...o,
                    ref: t
                }) : (0, p.jsx)(ta, {
                    ...o,
                    ref: t
                })
            })
        });
    to.displayName = tr;
    var ti = g.forwardRef((e, t) => {
            let n = e1(tr, e.__scopeDialog),
                r = g.useRef(null),
                o = w(t, n.contentRef, r);
            return g.useEffect(() => {
                let e = r.current;
                if (e) return eq(e)
            }, []), (0, p.jsx)(tl, {
                ...e,
                ref: o,
                trapFocus: n.open,
                disableOutsidePointerEvents: n.open,
                onCloseAutoFocus: b(e.onCloseAutoFocus, e => {
                    e.preventDefault(), n.triggerRef.current?.focus()
                }),
                onPointerDownOutside: b(e.onPointerDownOutside, e => {
                    let t = e.detail.originalEvent,
                        n = 0 === t.button && !0 === t.ctrlKey;
                    (2 === t.button || n) && e.preventDefault()
                }),
                onFocusOutside: b(e.onFocusOutside, e => e.preventDefault())
            })
        }),
        ta = g.forwardRef((e, t) => {
            let n = e1(tr, e.__scopeDialog),
                r = g.useRef(!1),
                o = g.useRef(!1);
            return (0, p.jsx)(tl, {
                ...e,
                ref: t,
                trapFocus: !1,
                disableOutsidePointerEvents: !1,
                onCloseAutoFocus: t => {
                    e.onCloseAutoFocus?.(t), t.defaultPrevented || (r.current || n.triggerRef.current?.focus(), t.preventDefault()), r.current = !1, o.current = !1
                },
                onInteractOutside: t => {
                    e.onInteractOutside?.(t), t.defaultPrevented || (r.current = !0, "pointerdown" === t.detail.originalEvent.type && (o.current = !0));
                    let i = t.target;
                    n.triggerRef.current?.contains(i) && t.preventDefault(), "focusin" === t.detail.originalEvent.type && o.current && t.preventDefault()
                }
            })
        }),
        tl = g.forwardRef((e, t) => {
            let {
                __scopeDialog: n,
                trapFocus: r,
                onOpenAutoFocus: o,
                onCloseAutoFocus: i,
                ...a
            } = e, l = e1(tr, n), u = g.useRef(null), c = w(t, u);
            return g.useEffect(() => {
                er || (er = {
                    start: eo(),
                    end: eo()
                });
                let {
                    start: e,
                    end: t
                } = er;
                return document.body.firstElementChild !== e && document.body.insertAdjacentElement("afterbegin", e), document.body.lastElementChild !== t && document.body.insertAdjacentElement("beforeend", t), en++, () => {
                    1 === en && (er?.start.remove(), er?.end.remove(), er = null), en = Math.max(0, en - 1)
                }
            }, []), (0, p.jsxs)(p.Fragment, {
                children: [(0, p.jsx)(X, {
                    asChild: !0,
                    loop: !0,
                    trapped: r,
                    onMountAutoFocus: o,
                    onUnmountAutoFocus: i,
                    children: (0, p.jsx)($, {
                        role: "dialog",
                        id: l.contentId,
                        "aria-describedby": l.descriptionId,
                        "aria-labelledby": l.titleId,
                        "data-state": tp(l.open),
                        ...a,
                        ref: c,
                        onDismiss: () => l.onOpenChange(!1)
                    })
                }), (0, p.jsxs)(p.Fragment, {
                    children: [(0, p.jsx)(ty, {
                        titleId: l.titleId
                    }), (0, p.jsx)(tg, {
                        contentRef: u,
                        descriptionId: l.descriptionId
                    })]
                })]
            })
        }),
        tu = "DialogTitle",
        tc = g.forwardRef((e, t) => {
            let {
                __scopeDialog: n,
                ...r
            } = e, o = e1(tu, n);
            return (0, p.jsx)(I.h2, {
                id: o.titleId,
                ...r,
                ref: t
            })
        });
    tc.displayName = tu;
    var ts = "DialogDescription";
    g.forwardRef((e, t) => {
        let {
            __scopeDialog: n,
            ...r
        } = e, o = e1(ts, n);
        return (0, p.jsx)(I.p, {
            id: o.descriptionId,
            ...r,
            ref: t
        })
    }).displayName = ts;
    var td = "DialogClose",
        tf = g.forwardRef((e, t) => {
            let {
                __scopeDialog: n,
                ...r
            } = e, o = e1(td, n);
            return (0, p.jsx)(I.button, {
                type: "button",
                ...r,
                ref: t,
                onClick: b(e.onClick, () => o.onOpenChange(!1))
            })
        });

    function tp(e) {
        return e ? "open" : "closed"
    }
    tf.displayName = td;
    var tm = "DialogTitleWarning",
        [tv, th] = (s = {
            contentName: tr,
            titleName: tu,
            docsSlug: "dialog"
        }, (t = g.createContext(s)).displayName = tm + "Context", (n = e => {
            let {
                children: n,
                ...r
            } = e, o = g.useMemo(() => r, Object.values(r));
            return (0, p.jsx)(t.Provider, {
                value: o,
                children: n
            })
        }).displayName = tm + "Provider", [n, function(e) {
            let n = g.useContext(t);
            if (n) return n;
            if (void 0 !== s) return s;
            throw Error(`\`${e}\` must be used within \`${tm}\``)
        }]),
        ty = ({
            titleId: e
        }) => {
            let t = th(tm),
                n = `\`${t.contentName}\` requires a \`${t.titleName}\` for the component to be accessible for screen reader users.

If you want to hide the \`${t.titleName}\`, you can wrap it with our VisuallyHidden component.

For more information, see https://radix-ui.com/primitives/docs/components/${t.docsSlug}`;
            return g.useEffect(() => {
                e && (document.getElementById(e) || console.error(n))
            }, [n, e]), null
        },
        tg = ({
            contentRef: e,
            descriptionId: t
        }) => {
            let n = th("DialogDescriptionWarning"),
                r = `Warning: Missing \`Description\` or \`aria-describedby={undefined}\` for {${n.contentName}}.`;
            return g.useEffect(() => {
                let n = e.current?.getAttribute("aria-describedby");
                t && n && (document.getElementById(t) || console.warn(r))
            }, [r, e, t]), null
        };
    let tb = (0, g.forwardRef)(({
        className: e,
        children: t,
        ...n
    }, r) => (0, p.jsxs)(e8, {
        children: [(0, p.jsx)(te, {
            className: "sheet-overlay fixed inset-0 z-40 bg-black/10"
        }), (0, p.jsxs)(to, {
            ref: r,
            className: (0, v.cn)("sheet-content fixed inset-0 z-50 outline-none", e),
            ...n,
            children: [(0, p.jsx)(tc, {
                className: "sr-only",
                children: "Menu"
            }), t]
        })]
    }));
    tb.displayName = "SheetContent";
    var tE = e.i(65672);
    let tw = [{
            label: "Product",
            href: "/product"
        }, {
            label: "Careers",
            href: "/careers"
        }],
        tx = e => ({
            "--row": e
        });
    e.s(["default", 0, ({
        className: e
    }) => (0, p.jsxs)(e2, {
        children: [(0, p.jsx)(e6, {
            asChild: !0,
            children: (0, p.jsx)("button", {
                type: "button",
                "aria-label": "Open menu",
                className: (0, v.cn)("inline-flex h-7 w-7 items-center justify-center text-black", e),
                children: (0, p.jsx)(h, {
                    className: "h-7 w-7"
                })
            })
        }), (0, p.jsxs)(tb, {
            className: "flex flex-col bg-sand-1 text-sand-12",
            children: [(0, p.jsxs)("div", {
                className: "menu-row flex items-center justify-between px-5 pt-5",
                style: tx(0),
                children: [(0, p.jsx)(tf, {
                    asChild: !0,
                    children: (0, p.jsx)(m.default, {
                        href: "/",
                        "aria-label": "supapaint home",
                        children: (0, p.jsx)(tE.default, {
                            className: "h-[26px] w-[107.28px] text-black"
                        })
                    })
                }), (0, p.jsx)(tf, {
                    asChild: !0,
                    children: (0, p.jsx)("button", {
                        type: "button",
                        "aria-label": "Close menu",
                        className: "inline-flex h-7 w-7 items-center justify-center text-black",
                        children: (0, p.jsx)(y.default, {
                            className: "h-7 w-7"
                        })
                    })
                })]
            }), (0, p.jsx)("nav", {
                className: "flex flex-1 flex-col gap-3 px-5 pt-12",
                children: tw.map((e, t) => (0, p.jsx)(tf, {
                    asChild: !0,
                    children: (0, p.jsx)(m.default, {
                        href: e.href,
                        className: "menu-row text-[40px] font-semibold capitalize leading-none tracking-[-1.6px] text-black transition-opacity duration-200 ease-out hover:opacity-60",
                        style: tx(t + 1),
                        children: e.label
                    })
                }, e.href))
            }), (0, p.jsxs)("div", {
                className: "flex flex-col gap-3 px-5 pb-12",
                children: [(0, p.jsx)(tf, {
                    asChild: !0,
                    children: (0, p.jsx)("a", {
                        href: "mailto:hello@supapaint.com",
                        className: "menu-row flex items-center justify-center rounded-full bg-black p-4 text-body capitalize text-cream transition-opacity duration-200 ease-out hover:opacity-80",
                        style: tx(tw.length + 1),
                        children: "Work With Us"
                    })
                }), (0, p.jsx)(tf, {
                    asChild: !0,
                    children: (0, p.jsx)(m.default, {
                        href: "/careers",
                        className: "menu-row flex items-center justify-center rounded-full bg-black/20 p-4 text-body capitalize text-black transition-opacity duration-200 ease-out hover:opacity-80",
                        style: tx(tw.length + 2),
                        children: "Explore Careers"
                    })
                })]
            })]
        })]
    })], 91282)
}, 38646, (e, t, n) => {
    "use strict";
    let r, o, i;
    var a = Object.create,
        l = Object.defineProperty,
        u = Object.getOwnPropertyDescriptor,
        c = Object.getOwnPropertyNames,
        s = Object.getPrototypeOf,
        d = Object.prototype.hasOwnProperty,
        f = (e, t, n, r) => {
            if (t && "object" == typeof t || "function" == typeof t)
                for (let o of c(t)) d.call(e, o) || o === n || l(e, o, {
                    get: () => t[o],
                    enumerable: !(r = u(t, o)) || r.enumerable
                });
            return e
        },
        p = {},
        m = {
            default: () => g
        };
    for (var v in m) l(p, v, {
        get: m[v],
        enumerable: !0
    });
    t.exports = f(l({}, "__esModule", {
        value: !0
    }), p);
    var h = (i = null != (r = e.r(71645)) ? a(s(r)) : {}, f(!o && r && r.__esModule ? i : l(i, "default", {
            value: r,
            enumerable: !0
        }), r)),
        y = {
            onPin: () => null,
            onUnpin: () => null,
            onFix: () => null,
            onUnfix: () => null,
            fixAt: 0
        },
        g = (e = y) => {
            let {
                onPin: t,
                onUnpin: n,
                fixAt: r = 0,
                onFix: o,
                onUnfix: i
            } = e, [a, l] = h.default.useState(0);
            (0, h.useEffect)(() => {
                let e = () => l(window.scrollY);
                return window.addEventListener("scroll", e), () => window.removeEventListener("scroll", e)
            }, []);
            let u = h.default.useRef({
                scroll: a
            });
            return (0, h.useEffect)(() => {
                var e;
                e = u.current.scroll, t && e > a && a > r && t()
            }, [a < r || u.current.scroll <= a]), (0, h.useEffect)(() => {
                var e;
                e = u.current.scroll, n && e <= a && a > r && n()
            }, [a < r ? a < r : u.current.scroll >= a]), (0, h.useEffect)(() => {
                o && a <= r && o(r)
            }, [a <= r]), (0, h.useEffect)(() => {
                var e;
                e = u.current.scroll, i && e === r && a > e && i(r)
            }, [a > r]), (0, h.useEffect)(() => {
                u.current.scroll = a
            }, [a]), u.current.scroll >= a || a <= r
        }
}, 30376, e => {
    "use strict";
    var t = e.i(43476),
        n = e.i(71645),
        r = e.i(38646),
        o = e.i(45060);
    e.s(["default", 0, ({
        children: e,
        className: i
    }) => {
        let a = (0, r.default)({
                fixAt: 200
            }),
            [l, u] = (0, n.useState)(0),
            c = (0, n.useCallback)(e => {
                if (!e) return;
                let t = new ResizeObserver(([e]) => {
                    u(e.contentRect.height)
                });
                return t.observe(e), () => t.disconnect()
            }, []);
        return (0, t.jsx)("div", {
            className: i,
            style: l ? {
                height: l
            } : void 0,
            children: (0, t.jsx)("div", {
                ref: c,
                className: (0, o.cn)("fixed inset-x-0 top-0 z-40 bg-sand-1 transition-transform duration-300", !a && "-translate-y-full"),
                children: e
            })
        })
    }])
}, 90526, e => {
    "use strict";
    var t = e.i(43476),
        n = e.i(71645);
    e.s(["default", 0, ({
        children: e,
        footer: r
    }) => {
        let o = (0, n.useRef)(null),
            i = (0, n.useRef)(null);
        return (0, n.useEffect)(() => {
            let e = o.current,
                t = i.current;
            if (!e || !t) return;
            let n = () => {
                e.style.marginBottom = `${t.offsetHeight}px`
            };
            n();
            let r = new ResizeObserver(n);
            return r.observe(t), () => r.disconnect()
        }, []), (0, t.jsxs)(t.Fragment, {
            children: [(0, t.jsx)("div", {
                ref: o,
                className: "relative z-10 flex min-h-screen flex-col overflow-x-clip bg-sand-1",
                children: e
            }), (0, t.jsx)("div", {
                ref: i,
                className: "fixed inset-x-0 bottom-0 z-0",
                children: r
            })]
        })
    }])
}]);