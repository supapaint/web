(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 10144, e => {
    e.q("/_next/static/media/dark-bg.1wq0vbqyhh7zj.png")
}, 86505, e => {
    e.q("/_next/static/media/inner1.0xroptd_g97u9.png")
}, 55261, e => {
    e.q("/_next/static/media/inner2.1995wchr2e8oj.png")
}, 31581, e => {
    e.q("/_next/static/media/inner3.2k0eujwx99d4t.png")
}, 47983, e => {
    e.q("/_next/static/media/inner-chime.2oaa--quqfy7r.png")
}, 47388, e => {
    e.q("/_next/static/media/chime-logo.0u5jajqlkfs6m.svg")
}, 95375, e => {
    e.q("/_next/static/media/accent.3dqia-oy37pkx.png")
}, 36754, e => {
    e.q("/_next/static/media/avatar-aig.2fknrx0jq8uj5.png")
}, 93640, e => {
    e.q("/_next/static/media/avatar-sofi.0hs-5zfekdlmt.png")
}, 37476, e => {
    e.q("/_next/static/media/avatar-chime.1jj9umcbbepva.png")
}, 88143, (e, t, i) => {
    "use strict";

    function a({
        widthInt: e,
        heightInt: t,
        blurWidth: i,
        blurHeight: r,
        blurDataURL: n,
        objectFit: s
    }) {
        let l = i ? 40 * i : e,
            o = r ? 40 * r : t,
            d = l && o ? `viewBox='0 0 ${l} ${o}'` : "";
        return `%3Csvg xmlns='http://www.w3.org/2000/svg' ${d}%3E%3Cfilter id='b' color-interpolation-filters='sRGB'%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3CfeColorMatrix values='1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 100 -1' result='s'/%3E%3CfeFlood x='0' y='0' width='100%25' height='100%25'/%3E%3CfeComposite operator='out' in='s'/%3E%3CfeComposite in2='SourceGraphic'/%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3C/filter%3E%3Cimage width='100%25' height='100%25' x='0' y='0' preserveAspectRatio='${d?"none":"contain"===s?"xMidYMid":"cover"===s?"xMidYMid slice":"none"}' style='filter: url(%23b);' href='${n}'/%3E%3C/svg%3E`
    }
    Object.defineProperty(i, "__esModule", {
        value: !0
    }), Object.defineProperty(i, "getImageBlurSvg", {
        enumerable: !0,
        get: function() {
            return a
        }
    })
}, 87690, (e, t, i) => {
    "use strict";
    Object.defineProperty(i, "__esModule", {
        value: !0
    });
    var a = {
        VALID_LOADERS: function() {
            return n
        },
        imageConfigDefault: function() {
            return s
        }
    };
    for (var r in a) Object.defineProperty(i, r, {
        enumerable: !0,
        get: a[r]
    });
    let n = ["default", "imgix", "cloudinary", "akamai", "custom"],
        s = {
            deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
            imageSizes: [32, 48, 64, 96, 128, 256, 384],
            path: "/_next/image",
            loader: "default",
            loaderFile: "",
            domains: [],
            disableStaticImages: !1,
            minimumCacheTTL: 14400,
            formats: ["image/webp"],
            maximumDiskCacheSize: void 0,
            maximumRedirects: 3,
            maximumResponseBody: 5e7,
            dangerouslyAllowLocalIP: !1,
            dangerouslyAllowSVG: !1,
            contentSecurityPolicy: "script-src 'none'; frame-src 'none'; sandbox;",
            contentDispositionType: "attachment",
            localPatterns: void 0,
            remotePatterns: [],
            qualities: [75],
            unoptimized: !1,
            customCacheHandler: !1
        }
}, 8927, (e, t, i) => {
    "use strict";
    Object.defineProperty(i, "__esModule", {
        value: !0
    }), Object.defineProperty(i, "getImgProps", {
        enumerable: !0,
        get: function() {
            return d
        }
    }), e.r(33525);
    let a = e.r(43369),
        r = e.r(88143),
        n = e.r(87690),
        s = ["-moz-initial", "fill", "none", "scale-down", void 0];

    function l(e) {
        return void 0 !== e.default
    }

    function o(e) {
        return void 0 === e ? e : "number" == typeof e ? Number.isFinite(e) ? e : NaN : "string" == typeof e && /^[0-9]+$/.test(e) ? parseInt(e, 10) : NaN
    }

    function d({
        src: e,
        sizes: t,
        unoptimized: i = !1,
        priority: c = !1,
        preload: u = !1,
        loading: p,
        className: f,
        quality: m,
        width: h,
        height: g,
        fill: x = !1,
        style: A,
        overrideSrc: b,
        onLoad: v,
        onLoadingComplete: w,
        placeholder: y = "empty",
        blurDataURL: j,
        fetchPriority: C,
        decoding: E = "async",
        layout: k,
        objectFit: R,
        objectPosition: S,
        lazyBoundary: P,
        lazyRoot: N,
        ...I
    }, O) {
        var _;
        let U, q, D, {
                imgConf: B,
                showAltText: z,
                blurComplete: M,
                defaultLoader: H
            } = O,
            L = B || n.imageConfigDefault;
        if ("allSizes" in L) U = L;
        else {
            let e = [...L.deviceSizes, ...L.imageSizes].sort((e, t) => e - t),
                t = L.deviceSizes.sort((e, t) => e - t),
                i = L.qualities?.sort((e, t) => e - t);
            U = {
                ...L,
                allSizes: e,
                deviceSizes: t,
                qualities: i
            }
        }
        if (void 0 === H) throw Object.defineProperty(Error("images.loaderFile detected but the file is missing default export.\nRead more: https://nextjs.org/docs/messages/invalid-images-config"), "__NEXT_ERROR_CODE", {
            value: "E163",
            enumerable: !1,
            configurable: !0
        });
        let Q = I.loader || H;
        delete I.loader, delete I.srcSet;
        let T = "__next_img_default" in Q;
        if (T) {
            if ("custom" === U.loader) throw Object.defineProperty(Error(`Image with src "${e}" is missing "loader" prop.
Read more: https://nextjs.org/docs/messages/next-image-missing-loader`), "__NEXT_ERROR_CODE", {
                value: "E252",
                enumerable: !1,
                configurable: !0
            })
        } else {
            let e = Q;
            Q = t => {
                let {
                    config: i,
                    ...a
                } = t;
                return e(a)
            }
        }
        if (k) {
            "fill" === k && (x = !0);
            let e = {
                intrinsic: {
                    maxWidth: "100%",
                    height: "auto"
                },
                responsive: {
                    width: "100%",
                    height: "auto"
                }
            } [k];
            e && (A = {
                ...A,
                ...e
            });
            let i = {
                responsive: "100vw",
                fill: "100vw"
            } [k];
            i && !t && (t = i)
        }
        let G = "",
            W = o(h),
            V = o(g);
        if ((_ = e) && "object" == typeof _ && (l(_) || void 0 !== _.src)) {
            let t = l(e) ? e.default : e;
            if (!t.src) throw Object.defineProperty(Error(`An object should only be passed to the image component src parameter if it comes from a static image import. It must include src. Received ${JSON.stringify(t)}`), "__NEXT_ERROR_CODE", {
                value: "E460",
                enumerable: !1,
                configurable: !0
            });
            if (!t.height || !t.width) throw Object.defineProperty(Error(`An object should only be passed to the image component src parameter if it comes from a static image import. It must include height and width. Received ${JSON.stringify(t)}`), "__NEXT_ERROR_CODE", {
                value: "E48",
                enumerable: !1,
                configurable: !0
            });
            if (q = t.blurWidth, D = t.blurHeight, j = j || t.blurDataURL, G = t.src, !x)
                if (W || V) {
                    if (W && !V) {
                        let e = W / t.width;
                        V = Math.round(t.height * e)
                    } else if (!W && V) {
                        let e = V / t.height;
                        W = Math.round(t.width * e)
                    }
                } else W = t.width, V = t.height
        }
        let F = !c && !u && ("lazy" === p || void 0 === p);
        (!(e = "string" == typeof e ? e : G) || e.startsWith("data:") || e.startsWith("blob:")) && (i = !0, F = !1), U.unoptimized && (i = !0), T && !U.dangerouslyAllowSVG && e.split("?", 1)[0].endsWith(".svg") && (i = !0);
        let K = o(m),
            J = Object.assign(x ? {
                position: "absolute",
                height: "100%",
                width: "100%",
                left: 0,
                top: 0,
                right: 0,
                bottom: 0,
                objectFit: R,
                objectPosition: S
            } : {}, z ? {} : {
                color: "transparent"
            }, A),
            Z = M || "empty" === y ? null : "blur" === y ? `url("data:image/svg+xml;charset=utf-8,${(0,r.getImageBlurSvg)({widthInt:W,heightInt:V,blurWidth:q,blurHeight:D,blurDataURL:j||"",objectFit:J.objectFit})}")` : `url("${y}")`,
            X = s.includes(J.objectFit) ? "fill" === J.objectFit ? "100% 100%" : "cover" : J.objectFit,
            Y = Z ? {
                backgroundSize: X,
                backgroundPosition: J.objectPosition || "50% 50%",
                backgroundRepeat: "no-repeat",
                backgroundImage: Z
            } : {},
            $ = function({
                config: e,
                src: t,
                unoptimized: i,
                width: r,
                quality: n,
                sizes: s,
                loader: l
            }) {
                if (i) {
                    if (t.startsWith("/") && !t.startsWith("//")) {
                        let e = (0, a.getDeploymentId)();
                        if (e) {
                            let i = t.indexOf("?");
                            if (-1 !== i) {
                                let a = new URLSearchParams(t.slice(i + 1));
                                a.get("dpl") || (a.append("dpl", e), t = t.slice(0, i) + "?" + a.toString())
                            } else t += `?dpl=${e}`
                        }
                    }
                    return {
                        src: t,
                        srcSet: void 0,
                        sizes: void 0
                    }
                }
                let {
                    widths: o,
                    kind: d
                } = function({
                    deviceSizes: e,
                    allSizes: t
                }, i, a) {
                    if (a) {
                        let i = /(^|\s)(1?\d?\d)vw/g,
                            r = [];
                        for (let e; e = i.exec(a);) r.push(parseInt(e[2]));
                        if (r.length) {
                            let i = .01 * Math.min(...r);
                            return {
                                widths: t.filter(t => t >= e[0] * i),
                                kind: "w"
                            }
                        }
                        return {
                            widths: t,
                            kind: "w"
                        }
                    }
                    return "number" != typeof i ? {
                        widths: e,
                        kind: "w"
                    } : {
                        widths: [...new Set([i, 2 * i].map(e => t.find(t => t >= e) || t[t.length - 1]))],
                        kind: "x"
                    }
                }(e, r, s), c = o.length - 1;
                return {
                    sizes: s || "w" !== d ? s : "100vw",
                    srcSet: o.map((i, a) => `${l({config:e,src:t,quality:n,width:i})} ${"w"===d?i:a+1}${d}`).join(", "),
                    src: l({
                        config: e,
                        src: t,
                        quality: n,
                        width: o[c]
                    })
                }
            }({
                config: U,
                src: e,
                unoptimized: i,
                width: W,
                quality: K,
                sizes: t,
                loader: Q
            }),
            ee = F ? "lazy" : p;
        return {
            props: {
                ...I,
                loading: ee,
                fetchPriority: C,
                width: W,
                height: V,
                decoding: E,
                className: f,
                style: {
                    ...J,
                    ...Y
                },
                sizes: $.sizes,
                srcSet: $.srcSet,
                src: b || $.src
            },
            meta: {
                unoptimized: i,
                preload: u || c,
                placeholder: y,
                fill: x
            }
        }
    }
}, 98879, (e, t, i) => {
    "use strict";
    Object.defineProperty(i, "__esModule", {
        value: !0
    }), Object.defineProperty(i, "default", {
        enumerable: !0,
        get: function() {
            return l
        }
    });
    let a = e.r(71645),
        r = "u" < typeof window,
        n = r ? () => {} : a.useLayoutEffect,
        s = r ? () => {} : a.useEffect;

    function l(e) {
        let {
            headManager: t,
            reduceComponentsToState: i
        } = e;

        function l() {
            if (t && t.mountedInstances) {
                let e = a.Children.toArray(Array.from(t.mountedInstances).filter(Boolean));
                t.updateHead(i(e))
            }
        }
        return r && (t?.mountedInstances?.add(e.children), l()), n(() => (t?.mountedInstances?.add(e.children), () => {
            t?.mountedInstances?.delete(e.children)
        })), n(() => (t && (t._pendingUpdate = l), () => {
            t && (t._pendingUpdate = l)
        })), s(() => (t && t._pendingUpdate && (t._pendingUpdate(), t._pendingUpdate = null), () => {
            t && t._pendingUpdate && (t._pendingUpdate(), t._pendingUpdate = null)
        })), null
    }
}, 25633, (e, t, i) => {
    "use strict";
    Object.defineProperty(i, "__esModule", {
        value: !0
    });
    var a = {
        default: function() {
            return h
        },
        defaultHead: function() {
            return u
        }
    };
    for (var r in a) Object.defineProperty(i, r, {
        enumerable: !0,
        get: a[r]
    });
    let n = e.r(55682),
        s = e.r(90809),
        l = e.r(43476),
        o = s._(e.r(71645)),
        d = n._(e.r(98879)),
        c = e.r(42732);

    function u() {
        return [(0, l.jsx)("meta", {
            charSet: "utf-8"
        }, "charset"), (0, l.jsx)("meta", {
            name: "viewport",
            content: "width=device-width"
        }, "viewport")]
    }

    function p(e, t) {
        return "string" == typeof t || "number" == typeof t ? e : t.type === o.default.Fragment ? e.concat(o.default.Children.toArray(t.props.children).reduce((e, t) => "string" == typeof t || "number" == typeof t ? e : e.concat(t), [])) : e.concat(t)
    }
    e.r(33525);
    let f = ["name", "httpEquiv", "charSet", "itemProp"];

    function m(e) {
        let t, i, a, r;
        return e.reduce(p, []).reverse().concat(u().reverse()).filter((t = new Set, i = new Set, a = new Set, r = {}, e => {
            let n = !0,
                s = !1;
            if (e.key && "number" != typeof e.key && e.key.indexOf("$") > 0) {
                s = !0;
                let i = e.key.slice(e.key.indexOf("$") + 1);
                t.has(i) ? n = !1 : t.add(i)
            }
            switch (e.type) {
                case "title":
                case "base":
                    i.has(e.type) ? n = !1 : i.add(e.type);
                    break;
                case "meta":
                    for (let t = 0, i = f.length; t < i; t++) {
                        let i = f[t];
                        if (e.props.hasOwnProperty(i))
                            if ("charSet" === i) a.has(i) ? n = !1 : a.add(i);
                            else {
                                let t = e.props[i],
                                    a = r[i] || new Set;
                                ("name" !== i || !s) && a.has(t) ? n = !1 : (a.add(t), r[i] = a)
                            }
                    }
            }
            return n
        })).reverse().map((e, t) => {
            let i = e.key || t;
            return o.default.cloneElement(e, {
                key: i
            })
        })
    }
    let h = function({
        children: e
    }) {
        let t = (0, o.useContext)(c.HeadManagerContext);
        return (0, l.jsx)(d.default, {
            reduceComponentsToState: m,
            headManager: t,
            children: e
        })
    };
    ("function" == typeof i.default || "object" == typeof i.default && null !== i.default) && void 0 === i.default.__esModule && (Object.defineProperty(i.default, "__esModule", {
        value: !0
    }), Object.assign(i.default, i), t.exports = i.default)
}, 18556, (e, t, i) => {
    "use strict";
    Object.defineProperty(i, "__esModule", {
        value: !0
    }), Object.defineProperty(i, "ImageConfigContext", {
        enumerable: !0,
        get: function() {
            return n
        }
    });
    let a = e.r(55682)._(e.r(71645)),
        r = e.r(87690),
        n = a.default.createContext(r.imageConfigDefault)
}, 65856, (e, t, i) => {
    "use strict";
    Object.defineProperty(i, "__esModule", {
        value: !0
    }), Object.defineProperty(i, "RouterContext", {
        enumerable: !0,
        get: function() {
            return a
        }
    });
    let a = e.r(55682)._(e.r(71645)).default.createContext(null)
}, 70965, (e, t, i) => {
    "use strict";

    function a(e, t) {
        let i = e || 75;
        return t?.qualities?.length ? t.qualities.reduce((e, t) => Math.abs(t - i) < Math.abs(e - i) ? t : e, t.qualities[0]) : i
    }
    Object.defineProperty(i, "__esModule", {
        value: !0
    }), Object.defineProperty(i, "findClosestQuality", {
        enumerable: !0,
        get: function() {
            return a
        }
    })
}, 1948, (e, t, i) => {
    "use strict";
    Object.defineProperty(i, "__esModule", {
        value: !0
    }), Object.defineProperty(i, "default", {
        enumerable: !0,
        get: function() {
            return s
        }
    });
    let a = e.r(70965),
        r = e.r(43369);

    function n({
        config: e,
        src: t,
        width: i,
        quality: s
    }) {
        let l = (0, r.getDeploymentId)();
        if (t.startsWith("/") && !t.startsWith("//")) {
            let e = t.indexOf("?");
            if (-1 !== e) {
                let i = new URLSearchParams(t.slice(e + 1)),
                    a = i.get("dpl");
                if (a) {
                    l = a, i.delete("dpl");
                    let r = i.toString();
                    t = t.slice(0, e) + (r ? "?" + r : "")
                }
            }
        }
        if (t.startsWith("/") && t.includes("?") && e.localPatterns?.length === 1 && "**" === e.localPatterns[0].pathname && "" === e.localPatterns[0].search) throw Object.defineProperty(Error(`Image with src "${t}" is using a query string which is not configured in images.localPatterns.
Read more: https://nextjs.org/docs/messages/next-image-unconfigured-localpatterns`), "__NEXT_ERROR_CODE", {
            value: "E871",
            enumerable: !1,
            configurable: !0
        });
        let o = (0, a.findClosestQuality)(s, e);
        return `${e.path}?url=${encodeURIComponent(t)}&w=${i}&q=${o}${t.startsWith("/")&&l?`&dpl=${l}`:""}`
    }
    n.__next_img_default = !0;
    let s = n
}, 85437, (e, t, i) => {
    "use strict";
    Object.defineProperty(i, "__esModule", {
        value: !0
    }), Object.defineProperty(i, "Image", {
        enumerable: !0,
        get: function() {
            return v
        }
    });
    let a = e.r(55682),
        r = e.r(90809),
        n = e.r(43476),
        s = r._(e.r(71645)),
        l = a._(e.r(74080)),
        o = a._(e.r(25633)),
        d = e.r(8927),
        c = e.r(87690),
        u = e.r(18556);
    e.r(33525);
    let p = e.r(65856),
        f = a._(e.r(1948)),
        m = e.r(18581),
        h = {
            deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
            imageSizes: [32, 48, 64, 96, 128, 256, 384],
            qualities: [75],
            path: "/_next/image",
            loader: "default",
            dangerouslyAllowSVG: !1,
            unoptimized: !0
        };

    function g(e, t, i, a, r, n, s) {
        let l = e?.src;
        e && e["data-loaded-src"] !== l && (e["data-loaded-src"] = l, ("decode" in e ? e.decode() : Promise.resolve()).catch(() => {}).then(() => {
            if (e.parentElement && e.isConnected) {
                if ("empty" !== t && r(!0), i?.current) {
                    let t = new Event("load");
                    Object.defineProperty(t, "target", {
                        writable: !1,
                        value: e
                    });
                    let a = !1,
                        r = !1;
                    i.current({
                        ...t,
                        nativeEvent: t,
                        currentTarget: e,
                        target: e,
                        isDefaultPrevented: () => a,
                        isPropagationStopped: () => r,
                        persist: () => {},
                        preventDefault: () => {
                            a = !0, t.preventDefault()
                        },
                        stopPropagation: () => {
                            r = !0, t.stopPropagation()
                        }
                    })
                }
                a?.current && a.current(e)
            }
        }))
    }

    function x(e) {
        return s.use ? {
            fetchPriority: e
        } : {
            fetchpriority: e
        }
    }
    "u" < typeof window && (globalThis.__NEXT_IMAGE_IMPORTED = !0);
    let A = (0, s.forwardRef)(({
        src: e,
        srcSet: t,
        sizes: i,
        height: a,
        width: r,
        decoding: l,
        className: o,
        style: d,
        fetchPriority: c,
        placeholder: u,
        loading: p,
        unoptimized: f,
        fill: h,
        onLoadRef: A,
        onLoadingCompleteRef: b,
        setBlurComplete: v,
        setShowAltText: w,
        sizesInput: y,
        onLoad: j,
        onError: C,
        ...E
    }, k) => {
        let R = (0, s.useCallback)(e => {
                e && (C && (e.src = e.src), e.complete && g(e, u, A, b, v, f, y))
            }, [e, u, A, b, v, C, f, y]),
            S = (0, m.useMergedRef)(k, R);
        return (0, n.jsx)("img", {
            ...E,
            ...x(c),
            loading: p,
            width: r,
            height: a,
            decoding: l,
            "data-nimg": h ? "fill" : "1",
            className: o,
            style: d,
            sizes: i,
            srcSet: t,
            src: e,
            ref: S,
            onLoad: e => {
                g(e.currentTarget, u, A, b, v, f, y)
            },
            onError: e => {
                w(!0), "empty" !== u && v(!0), C && C(e)
            }
        })
    });

    function b({
        isAppRouter: e,
        imgAttributes: t
    }) {
        let i = {
            as: "image",
            imageSrcSet: t.srcSet,
            imageSizes: t.sizes,
            crossOrigin: t.crossOrigin,
            referrerPolicy: t.referrerPolicy,
            ...x(t.fetchPriority)
        };
        return e && l.default.preload ? (l.default.preload(t.src, i), null) : (0, n.jsx)(o.default, {
            children: (0, n.jsx)("link", {
                rel: "preload",
                href: t.srcSet ? void 0 : t.src,
                ...i
            }, "__nimg-" + t.src + t.srcSet + t.sizes)
        })
    }
    let v = (0, s.forwardRef)((e, t) => {
        let i = (0, s.useContext)(p.RouterContext),
            a = (0, s.useContext)(u.ImageConfigContext),
            r = (0, s.useMemo)(() => {
                let e = h || a || c.imageConfigDefault,
                    t = [...e.deviceSizes, ...e.imageSizes].sort((e, t) => e - t),
                    i = e.deviceSizes.sort((e, t) => e - t),
                    r = e.qualities?.sort((e, t) => e - t);
                return {
                    ...e,
                    allSizes: t,
                    deviceSizes: i,
                    qualities: r,
                    localPatterns: "u" < typeof window ? a?.localPatterns : e.localPatterns
                }
            }, [a]),
            {
                onLoad: l,
                onLoadingComplete: o
            } = e,
            m = (0, s.useRef)(l);
        (0, s.useEffect)(() => {
            m.current = l
        }, [l]);
        let g = (0, s.useRef)(o);
        (0, s.useEffect)(() => {
            g.current = o
        }, [o]);
        let [x, v] = (0, s.useState)(!1), [w, y] = (0, s.useState)(!1), {
            props: j,
            meta: C
        } = (0, d.getImgProps)(e, {
            defaultLoader: f.default,
            imgConf: r,
            blurComplete: x,
            showAltText: w
        });
        return (0, n.jsxs)(n.Fragment, {
            children: [(0, n.jsx)(A, {
                ...j,
                unoptimized: C.unoptimized,
                placeholder: C.placeholder,
                fill: C.fill,
                onLoadRef: m,
                onLoadingCompleteRef: g,
                setBlurComplete: v,
                setShowAltText: y,
                sizesInput: e.sizes,
                ref: t
            }), C.preload ? (0, n.jsx)(b, {
                isAppRouter: !i,
                imgAttributes: j
            }) : null]
        })
    });
    ("function" == typeof i.default || "object" == typeof i.default && null !== i.default) && void 0 === i.default.__esModule && (Object.defineProperty(i.default, "__esModule", {
        value: !0
    }), Object.assign(i.default, i), t.exports = i.default)
}, 94909, (e, t, i) => {
    "use strict";
    Object.defineProperty(i, "__esModule", {
        value: !0
    });
    var a = {
        default: function() {
            return c
        },
        getImageProps: function() {
            return d
        }
    };
    for (var r in a) Object.defineProperty(i, r, {
        enumerable: !0,
        get: a[r]
    });
    let n = e.r(55682),
        s = e.r(8927),
        l = e.r(85437),
        o = n._(e.r(1948));

    function d(e) {
        let {
            props: t
        } = (0, s.getImgProps)(e, {
            defaultLoader: o.default,
            imgConf: {
                deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
                imageSizes: [32, 48, 64, 96, 128, 256, 384],
                qualities: [75],
                path: "/_next/image",
                loader: "default",
                dangerouslyAllowSVG: !1,
                unoptimized: !0
            }
        });
        for (let [e, i] of Object.entries(t)) void 0 === i && delete t[e];
        return {
            props: t
        }
    }
    let c = l.Image
}, 57688, (e, t, i) => {
    t.exports = e.r(94909)
}, 34374, e => {
    "use strict";
    var t = e.i(71645);
    e.s(["useAdoptedVideo", 0, (e, i) => {
        let a = (0, t.useRef)(null);
        return (0, t.useLayoutEffect)(() => {
            if (!e) return;
            let t = i(),
                r = a.current;
            if (!t || !r) return;
            let n = t.parentElement,
                s = t.nextSibling,
                l = {
                    muted: t.muted,
                    controls: t.controls,
                    loop: t.loop,
                    ariaHidden: t.getAttribute("aria-hidden")
                };
            return r.appendChild(t), t.removeAttribute("aria-hidden"), t.muted = !1, t.controls = !0, t.loop = !1, t.currentTime = 0, t.play().catch(() => {}), () => {
                t.muted = l.muted, t.controls = l.controls, t.loop = l.loop, null !== l.ariaHidden && t.setAttribute("aria-hidden", l.ariaHidden), n?.insertBefore(t, s), t.play().catch(() => {})
            }
        }, [e, i]), a
    }])
}, 72328, e => {
    "use strict";
    var t = e.i(71164),
        i = e.i(38544),
        a = e.i(71645);
    e.s(["useReducedMotion", 0, function() {
        t.hasReducedMotionListener.current || (0, i.initPrefersReducedMotion)();
        let [e] = (0, a.useState)(t.prefersReducedMotion.current);
        return e
    }])
}, 98867, e => {
    "use strict";
    var t = e.i(71645),
        i = e.i(70014),
        a = e.i(72328),
        r = e.i(62740);
    e.s(["introGroup", 0, (e = .14, t = 0) => ({
        hidden: {},
        visible: {
            transition: {
                staggerChildren: e,
                delayChildren: t
            }
        }
    }), "introItem", 0, {
        hidden: {
            opacity: 0,
            y: 26
        },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: .7,
                ease: [.16, 1, .3, 1]
            }
        }
    }, "useIntroReveal", 0, () => {
        let {
            generation: e,
            revealKey: n
        } = (0, r.useBurn)(), s = (0, a.useReducedMotion)(), l = (0, i.useAnimationControls)(), o = (0, t.useRef)(e), d = (0, t.useRef)(n), c = (0, t.useRef)(s || n > 0 ? "visible" : "hidden").current;
        return (0, t.useEffect)(() => {
            if (s) return void l.set("visible");
            if (e !== o.current) {
                o.current = e, l.set("hidden");
                return
            }
            if (n !== d.current) {
                d.current = n, l.set("hidden"), l.start("visible");
                return
            }
            l.set(n > 0 ? "visible" : "hidden")
        }, [e, n, s, l]), {
            controls: l,
            initial: c
        }
    }])
}, 31951, e => {
    "use strict";
    var t = e.i(43476),
        i = e.i(46932),
        a = e.i(98867);
    e.s(["default", 0, () => {
        let {
            controls: e,
            initial: r
        } = (0, a.useIntroReveal)();
        return (0, t.jsxs)(i.motion.section, {
            variants: (0, a.introGroup)(.08),
            initial: r,
            animate: e,
            className: "flex flex-col gap-[272px] px-[30px] max-xl:gap-[160px] max-md:gap-[80px] max-sm:px-5",
            children: [(0, t.jsx)(i.motion.h1, {
                variants: a.introItem,
                className: "max-w-[1205px] text-display text-black max-xl:text-[60px] max-md:text-[40px]",
                children: "Turn your business into software. AI that learns your rules and follows them every time."
            }), (0, t.jsxs)(i.motion.div, {
                variants: a.introItem,
                className: "flex flex-col gap-[30px]",
                children: [(0, t.jsx)("div", {
                    className: "flex w-[738px] items-center justify-between text-[22px] font-semibold leading-none text-black max-xl:w-full max-md:text-[20px] max-sm:flex-col max-sm:items-start max-sm:gap-4 max-sm:text-[18px]",
                    children: (0, t.jsxs)("p", {
                        className: "w-[490px] tracking-[-0.44px] max-md:w-[440px] max-md:tracking-[-0.4px] max-sm:w-full max-sm:tracking-[-0.36px]",
                        children: [(0, t.jsx)("span", {
                            className: "uppercase",
                            children: "Poetic"
                        }), " handles end-to-end processes, expanding the breadth and depth of what you can automate."]
                    })
                }), (0, t.jsx)("div", {
                    className: "h-px w-full bg-black"
                })]
            })]
        })
    }])
}, 82776, e => {
    "use strict";
    var t = e.i(43476),
        i = e.i(57688),
        a = e.i(46932),
        r = e.i(45060),
        n = e.i(98867),
        s = e.i(3203);
    let l = {
            src: e.i(10144).default,
            width: 400,
            height: 440,
            blurWidth: 7,
            blurHeight: 8,
            blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAICAYAAAA1BOUGAAAAMElEQVR42p2NKxYAQAgCjcD977v7NFj8BMMU5gEm6TkkC9aFAGaZzXX29OmEXJuT/K4TPcAhxUCrAAAAAElFTkSuQmCC"
        },
        o = [{
            inner: {
                src: e.i(86505).default,
                width: 1200,
                height: 1320,
                blurWidth: 7,
                blurHeight: 8,
                blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAICAYAAAA1BOUGAAAA80lEQVR42gHoABf/AHFxcAJwcHACc3NzAnZ2dgJvb28CcG9vAmtqagIAfHt6BoKBgAyFhYQGhIODBYWDggqIhoUNfHt6BgC4trUW8e7sL+/u7hXu7u4Q8e7rQPHs6Va5trQgAL++vR/++/ho+vn4H/f3+A739vYQ9fTzD7q5uAgAvb29Dfn4+B729vYP8/P0C/Py8g759vM/uri2GgCtrKwH3N3dCtvb2wnV1tUI2NfWDuTf3EuzsK0dAHZ1dAJ7enoDfHx7A3h3dgJ7enoCfn18A359fAIAdHR0AnNzcwJycnICdnZ2AnFxcQJwcG8CZ2d3EBD4c5akz96WAAAAAElFTkSuQmCC"
            },
            innerAlt: "SoFi world elite mastercard",
            heading: "99%",
            caption: "Quality for auto-decisioning fraud"
        }, {
            inner: {
                src: e.i(55261).default,
                width: 1200,
                height: 1320,
                blurWidth: 7,
                blurHeight: 8,
                blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAICAYAAAA1BOUGAAAAxElEQVR42k2PvwqCUBSHzXwAJ3ENeoga6gGkwTQUDP9kQ96rNjUIlm6BDc1t0Z0aGtKl3qChoaZoDaHHiLw3lIbDxzkfnPM7FISwhgsAQOi6bkXqJ13aMgNWUZKGWdBxII3nROp6zA/ttDdfXibW+CjoesQRCYDP9GXUXR1ewf3x3mSn50KUUQvCab2QHiMNUCfa5zN0+6y35zwUpV3bcTws8dqI1+xMCJOrr41SwTBirrpJAlkBq6pJExP3RJbRy1f+6wtdzFR1hJ9O4AAAAABJRU5ErkJggg=="
            },
            innerAlt: "Earth surrounded by a data grid",
            heading: "100%",
            caption: "Process adherence for KYC at a top bank"
        }, {
            inner: {
                src: e.i(31581).default,
                width: 1200,
                height: 1320,
                blurWidth: 7,
                blurHeight: 8,
                blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAICAYAAAA1BOUGAAAArklEQVR42k1PSwqDMBANs+rCRUF3PUG76S1K20V7D42fqIhJFF1aPEACkkBuWiciuBjm8d583iOMMSiKAqqqgqZpIM9zX3EcA0GQpilkWebJYye40fd9MI5jNAyDL875SQixidM03bTWT6XUwxjzWgcvdV0DwZ/zPN+dc19r7XtZzIfz3zVJ6CauRgIpZdh1XSiEjBgTZ+S9iKfxzO4acdu2QBAgUZalj7JHo5TCH3/ZUqKI60diAAAAAElFTkSuQmCC"
            },
            innerAlt: "AIG logo",
            heading: "99%+",
            caption: "Quality on multi-hour processes"
        }, {
            inner: {
                src: e.i(47983).default,
                width: 400,
                height: 440,
                blurWidth: 7,
                blurHeight: 8,
                blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAICAYAAAA1BOUGAAAAb0lEQVR42lWOywpAERRFTZG3MiAU//+L57ZPuTJArL22I7TWpJQiYwyfUsp/iQO99+ScewICFwRyztRaoxjjhdgAU0q01qLeOzf8EDYe5py096ZaKwtcewZC9RiD7RDChcdGoJTC3zwQVdZatjD9BzkaQb+CAgmoAAAAAElFTkSuQmCC"
            },
            innerAlt: "Curved building architecture",
            heading: "500,000",
            caption: "Disputes handled through Poetic-supported workflows",
            logo: {
                src: e.i(47388).default,
                width: 234,
                height: 68,
                blurWidth: 0,
                blurHeight: 0
            },
            logoAlt: "Chime"
        }];
    e.s(["default", 0, () => {
        let {
            controls: e,
            initial: d
        } = (0, n.useIntroReveal)();
        return (0, t.jsx)(a.motion.section, {
            variants: (0, n.introGroup)(.1, .4),
            initial: d,
            animate: e,
            className: "mt-[43px] grid grid-cols-4 items-start gap-5 px-[30px] max-xl:grid-cols-2 max-md:grid-cols-1 max-sm:px-5",
            children: o.map(e => (0, t.jsxs)(a.motion.div, {
                variants: n.introItem,
                className: "relative aspect-[400/440] w-full min-w-0 overflow-hidden [container-type:inline-size]",
                children: [(0, t.jsx)(i.default, {
                    src: l,
                    alt: "",
                    fill: !0,
                    "aria-hidden": !0,
                    sizes: "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw",
                    className: "object-cover",
                    draggable: !1
                }), (0, t.jsx)(i.default, {
                    src: e.inner,
                    alt: e.innerAlt,
                    fill: !0,
                    sizes: "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw",
                    className: "object-cover",
                    draggable: !1
                }), e.logo && (0, t.jsx)(i.default, {
                    src: e.logo,
                    alt: e.logoAlt ?? "",
                    className: "absolute left-1/2 top-1/2 w-[58.5cqw] -translate-x-1/2 -translate-y-1/2",
                    draggable: !1
                }), (0, t.jsx)("p", {
                    className: (0, r.cn)("absolute left-[2cqw] top-[2.75cqw] font-numeral font-bold text-white", "text-[16cqw] leading-none tracking-[-0.64cqw]"),
                    children: e.heading
                }), (0, t.jsx)("p", {
                    className: (0, r.cn)("absolute bottom-[2cqw] left-[2cqw] w-[68.5cqw] font-sans font-semibold text-white", "text-[5cqw] leading-[1.1] tracking-[-0.15cqw]"),
                    children: e.caption
                }), (0, t.jsx)(s.default, {})]
            }, e.innerAlt))
        })
    }], 82776)
}, 28622, e => {
    "use strict";
    var t = e.i(43476),
        i = e.i(71645),
        a = e.i(46932),
        r = e.i(70014),
        n = e.i(87652),
        s = e.i(72328),
        l = e.i(45060),
        o = e.i(75103);
    let d = {
        h1: a.motion.h1,
        h2: a.motion.h2,
        h3: a.motion.h3,
        p: a.motion.p,
        span: a.motion.span
    };
    e.s(["default", 0, ({
        text: e,
        as: c = "span",
        className: u,
        style: p,
        color: f = "#000000",
        amount: m = .3,
        margin: h = "0px 0px 200px 0px"
    }) => {
        let g = (0, s.useReducedMotion)(),
            x = (0, o.useRevealHeadline)(),
            A = x?.timing ?? o.DEFAULT_TIMING,
            b = x?.generation ?? 0,
            v = d[c],
            w = (0, i.useRef)(null),
            y = (0, r.useAnimationControls)(),
            j = (0, n.useInView)(w, {
                amount: m,
                once: !0,
                margin: h
            }),
            C = (0, i.useRef)(!1);
        if ((0, i.useEffect)(() => {
                g || !j || C.current || (C.current = !0, y.set("hidden"), y.start("visible"))
            }, [j, g, y]), (0, i.useEffect)(() => {
                g || 0 === b || (y.set("hidden"), y.start("visible"))
            }, [b, g, y]), g) return (0, t.jsx)(v, {
            ref: w,
            className: (0, l.cn)(u),
            style: p,
            children: e
        });
        let E = {
                hidden: {},
                visible: {
                    transition: {
                        staggerChildren: A.stagger,
                        delayChildren: A.delay
                    }
                }
            },
            k = Math.max(A.holdDelay + A.colorDuration, .001),
            R = {
                hidden: {
                    opacity: 0,
                    color: A.flashColor
                },
                visible: {
                    opacity: 1,
                    color: [A.flashColor, A.flashColor, f],
                    transition: {
                        opacity: {
                            duration: A.fadeDuration,
                            ease: "easeOut"
                        },
                        color: {
                            duration: k,
                            times: [0, A.holdDelay / k, 1],
                            ease: "easeOut"
                        }
                    }
                }
            },
            S = e.split(" ");
        return (0, t.jsx)(v, {
            ref: w,
            className: (0, l.cn)(u),
            style: p,
            variants: E,
            initial: "hidden",
            animate: y,
            "aria-label": e,
            children: S.map((e, r) => (0, t.jsxs)(i.Fragment, {
                children: [(0, t.jsx)(a.motion.span, {
                    variants: R,
                    "aria-hidden": !0,
                    children: e
                }), r < S.length - 1 ? " " : ""]
            }, r))
        })
    }])
}, 43557, e => {
    "use strict";
    var t = e.i(43476),
        i = e.i(57688),
        a = e.i(71645),
        r = e.i(45060),
        n = e.i(28622),
        s = e.i(3203);
    let l = {
            src: e.i(95375).default,
            width: 392,
            height: 310,
            blurWidth: 8,
            blurHeight: 6,
            blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAGCAYAAAD+Bd/7AAAAmklEQVR42iWOsQrCQBBE5+68qBEjRAOCtXZil9bSP7H1pxWjScTIqXjNuJcrHizs250B1JVQlXAjTEuMX8TCEcs3kXYEcGEv2ZrIn8RahI1QyHJQB6GKH3RDDEVIhURmLUc4C+G1vlMlLW3uOFk52plItomxQBBa6mnHfPfl/uh5OHkW5Y9qJFF9MfOIJB3N/MNs65mVnkaK/gFdnWCdlWZKAAAAAABJRU5ErkJggg=="
        },
        o = [{
            brand: "AIG",
            quote: "“Markie and the Poetic team have the potential to redefine how companies manage complex workflows. Using sophisticated technology and process reengineering, they have achieved 99%+ quality outcomes on multi-hour processes - delivering real enterprise value.”",
            name: "Peter Zaffino",
            company: "Executive Chairman, AIG",
            avatar: {
                src: e.i(36754).default,
                width: 364,
                height: 437,
                blurWidth: 7,
                blurHeight: 8,
                blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAICAIAAAC6ZnJRAAAAu0lEQVR42gGwAE//AGNjYmlpZoV5c452a2ZbVGFhX19fXQBtbWyDf3vhvK3rtaKUcWFoZWJnZ2UAenp5nY6H5Lel1aCLlGxab2VgcXFvAIeHhqeWj+awnsSHdZJkU35ybH19ewCUlZSgm5jQopG5gnCAY1eRj42KiogAfoCEdHd8rpaMk3Nmb2djbW5vioqKACcuPUxSX8err86/wGBlbh4jMTQ5RQAiKThYVmHIg5PAs7g6QE0iKDglLDzBTVAhSAkvmgAAAABJRU5ErkJggg=="
            }
        }, {
            brand: "SOFI",
            quote: "“In just weeks, Poetic was able to execute many of our fraud processes end-to-end, all while improving quality metrics and the member experience, which is our top priority. With auto-decisioning, members get access restored right away, instead of days. As we've scaled across the business, we've seen consistent adherence to our high standards, even in our most complex processes.”",
            name: "Anthony Noto",
            company: "Chief Executive Officer, SoFi",
            avatar: {
                src: e.i(93640).default,
                width: 450,
                height: 450,
                blurWidth: 8,
                blurHeight: 8,
                blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAyUlEQVR42kWLTQvBcADGt/9//02b5G0i8pKXWkmWaXHYxThYkVoODm4irZV9AMpFOygnOyjJAQcHFxd3H8DRtzFr8js9Pb/nwQAAEEKGpmMsSyJkZ7vAcRyDDjE2LIsCn03SFMIdvsIejlXlebIOC51LRFxBEISHIk1j8n5cL8tZg+f+wqYrS6/bcaMNC/HfAyGKZIKyrNy3K63X8nu9riADGSZeqkqd/dqcDvqhcBQQNIAU5ksJ/ozYVkfW7qwb80q9mSvW0vnyB32vISyk/8AdAAAAAElFTkSuQmCC"
            }
        }, {
            brand: "CHIME",
            quote: "Poetic equips investigators with streamlined workflows and investigative support tools — while agents remain responsible for all dispute decisions. More than 500,000 disputes have been handled using Poetic-supported workflows, contributing to faster and more consistent member experiences.”",
            name: "Janelle Sallenave",
            company: "Chief Operations Officer, Chime",
            avatar: {
                src: e.i(37476).default,
                width: 800,
                height: 800,
                blurWidth: 8,
                blurHeight: 8,
                blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAA/UlEQVR42hWPQUvCYABAv3tgFmmWMNNNUlNT52ZzrAXaNHOTBVkKnjq0DoHRQQoiPHQLutQhgi7hv+gQ/bHXuj148OCJmr+PemKjuyZ6q0bDLmN0dcyzNs1xB/EvNdfA1BRuT1vML3x6ITuHVeyRg9B8C8PKY2wn+bgL+P185rKrMthLczwwEA3PoLazgVfP8fVwzffbEzeuxrmZZuiUwkJPI5taoV2SWdxP+Xmdc9WpMLZkRke7iKpnsqWsU5DivM8CFo8BfTWN35QZehqiEl4oep7NxBqzSZ+X6YRiKkG9kOIgPBPJYpalSJTocoxCRkGWMkQicVZjElKuzB9nGnHbRPgp2gAAAABJRU5ErkJggg=="
            }
        }];
    e.s(["default", 0, () => {
        let [e, d] = (0, a.useState)(0), c = o[e], [u, p] = (0, a.useState)(0), [f, m] = (0, a.useState)(!1), h = (0, a.useRef)(null), [g, x] = (0, a.useState)(!1);
        (0, a.useEffect)(() => {
            let e = h.current;
            if (!e) return;
            let t = new IntersectionObserver(([e]) => x(e.isIntersecting), {
                threshold: .4
            });
            return t.observe(e), () => t.disconnect()
        }, []);
        let A = (0, a.useCallback)(e => {
                d(t => (e(t) + o.length) % o.length)
            }, []),
            b = (0, a.useCallback)(() => {
                A(e => e - 1), p(e => e + 1)
            }, [A]),
            v = (0, a.useCallback)(() => {
                A(e => e + 1), p(e => e + 1)
            }, [A]),
            w = (0, a.useCallback)(e => {
                d(e), p(e => e + 1)
            }, []);
        return (0, a.useEffect)(() => {
            if (f || !g || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
            let e = setInterval(() => {
                d(e => (e + 1) % o.length)
            }, 1e4);
            return () => clearInterval(e)
        }, [u, f, g]), (0, t.jsx)("section", {
            ref: h,
            "aria-label": "How companies use Poetic",
            onFocusCapture: () => m(!0),
            onBlurCapture: e => {
                e.currentTarget.contains(e.relatedTarget) || m(!1)
            },
            className: "mt-[157px] w-full bg-black text-white max-xl:mt-[120px] max-md:mt-[96px]",
            children: (0, t.jsxs)("div", {
                className: "relative h-[800px] w-full max-xl:h-auto max-xl:px-[30px] max-xl:py-16 max-sm:px-5",
                children: [(0, t.jsx)("div", {
                    className: "absolute left-[15px] top-[10px] font-numeral text-[50px] font-bold leading-none tracking-[-1.5px] uppercase max-xl:static max-xl:text-[32px]",
                    children: e + 1
                }), (0, t.jsx)(n.default, {
                    as: "p",
                    color: "#ffffff",
                    className: "absolute left-[15px] top-[74px] w-[146px] text-[23px] font-semibold leading-[0.95] tracking-[-0.92px] max-xl:static max-xl:mt-2 max-xl:w-auto max-xl:text-[18px]",
                    text: "How companies use Poetic"
                }), (0, t.jsx)("div", {
                    className: "absolute right-[3px] top-[5px] max-xl:hidden",
                    children: (0, t.jsx)(i.default, {
                        src: l,
                        alt: "",
                        "aria-hidden": !0,
                        width: 196,
                        height: 155,
                        className: "h-[155px] w-[196px] object-cover",
                        draggable: !1
                    })
                }), (0, t.jsxs)("div", {
                    className: "absolute left-1/2 top-1/2 flex w-[800px] -translate-x-1/2 -translate-y-1/2 flex-col items-start gap-10 max-xl:static max-xl:mt-10 max-xl:w-full max-xl:translate-x-0 max-xl:translate-y-0",
                    children: [(0, t.jsx)("div", {
                        className: "grid w-full",
                        children: o.map((i, a) => (0, t.jsx)("p", {
                            "aria-hidden": a !== e,
                            className: (0, r.cn)("col-start-1 row-start-1 text-[32px] font-semibold leading-9 tracking-[-0.04em] transition-opacity duration-300 max-md:text-[24px]", a === e ? "opacity-100" : "pointer-events-none invisible opacity-0"),
                            children: i.quote
                        }, i.brand))
                    }), (0, t.jsxs)("div", {
                        className: "flex items-center gap-5",
                        children: [(0, t.jsx)("div", {
                            className: "grid size-[100px]",
                            children: o.map((a, n) => (0, t.jsx)(i.default, {
                                src: a.avatar,
                                alt: a.name,
                                "aria-hidden": n !== e,
                                width: 100,
                                height: 100,
                                className: (0, r.cn)("col-start-1 row-start-1 size-[100px] object-cover transition-opacity duration-300", n === e ? "opacity-100" : "invisible opacity-0"),
                                draggable: !1
                            }, a.brand))
                        }), (0, t.jsxs)("div", {
                            className: "flex flex-col gap-1",
                            children: [(0, t.jsx)("span", {
                                className: "text-[20px] font-semibold leading-[1.1] tracking-[-0.6px]",
                                children: c.name
                            }), (0, t.jsx)("span", {
                                className: "text-[14px] font-semibold leading-none tracking-[-0.42px] opacity-50",
                                children: c.company
                            })]
                        })]
                    }), (0, t.jsxs)("div", {
                        className: "flex w-full items-center justify-between gap-4",
                        children: [(0, t.jsxs)("div", {
                            className: "flex items-center gap-[10px]",
                            children: [(0, t.jsx)("button", {
                                type: "button",
                                "aria-label": "Previous story",
                                onClick: b,
                                className: "flex size-[30px] cursor-pointer items-center justify-center rounded-full bg-white/10 transition-colors duration-200 hover:bg-white/20",
                                children: (0, t.jsx)("svg", {
                                    width: "8",
                                    height: "14",
                                    viewBox: "0 0 8 14",
                                    fill: "none",
                                    "aria-hidden": !0,
                                    className: "text-white",
                                    children: (0, t.jsx)("path", {
                                        d: "M7 1L1 7L7 13",
                                        stroke: "currentColor",
                                        strokeWidth: "1.5",
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round"
                                    })
                                })
                            }), (0, t.jsx)("button", {
                                type: "button",
                                "aria-label": "Next story",
                                onClick: v,
                                className: "flex size-[30px] cursor-pointer items-center justify-center rounded-full bg-white/10 transition-colors duration-200 hover:bg-white/20",
                                children: (0, t.jsx)("svg", {
                                    width: "8",
                                    height: "14",
                                    viewBox: "0 0 8 14",
                                    fill: "none",
                                    "aria-hidden": !0,
                                    className: "text-white",
                                    children: (0, t.jsx)("path", {
                                        d: "M1 1L7 7L1 13",
                                        stroke: "currentColor",
                                        strokeWidth: "1.5",
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round"
                                    })
                                })
                            })]
                        }), (0, t.jsx)("div", {
                            className: "flex items-center gap-6 max-sm:gap-4",
                            children: o.map((i, a) => (0, t.jsx)("button", {
                                type: "button",
                                "aria-label": `Show ${i.brand} story`,
                                "aria-current": a === e,
                                onClick: () => w(a),
                                className: (0, r.cn)("cursor-pointer text-[20px] font-semibold leading-[16.8px] tracking-[-0.02em] transition-opacity duration-200", a === e ? "opacity-100" : "opacity-30 hover:opacity-60"),
                                children: i.brand
                            }, i.brand))
                        })]
                    })]
                }), (0, t.jsx)("p", {
                    className: "absolute left-[10px] top-[721px] text-[80px] font-semibold leading-[1.1] tracking-[-2.4px] uppercase max-xl:static max-xl:mt-12 max-xl:text-[48px]",
                    children: c.brand
                }), (0, t.jsx)(s.default, {})]
            })
        })
    }], 43557)
}, 55954, e => {
    "use strict";
    var t = e.i(43476),
        i = e.i(71645),
        a = e.i(74080),
        r = e.i(45060),
        n = e.i(41063),
        s = e.i(34374);
    e.s(["default", 0, ({
        src: e,
        poster: l,
        label: o,
        className: d
    }) => {
        let [c, u] = (0, i.useState)(!1), [p, f] = (0, i.useState)(!1), m = (0, i.useRef)(null), h = (0, i.useRef)(null), g = (0, i.useCallback)(() => h.current, []), x = (0, s.useAdoptedVideo)(c, g);
        return (0, i.useEffect)(() => f(!0), []), (0, i.useEffect)(() => {
            if (!c) return;
            let e = document.activeElement instanceof HTMLElement ? document.activeElement : null;
            m.current?.querySelector("button")?.focus();
            let t = e => {
                if ("Escape" === e.key) return void u(!1);
                if ("Tab" !== e.key) return;
                let t = m.current;
                if (!t) return;
                let i = t.querySelectorAll('button, [href], video[controls], [tabindex]:not([tabindex="-1"])');
                if (0 === i.length) return;
                let a = i[0],
                    r = i[i.length - 1],
                    n = document.activeElement;
                e.shiftKey && (n === a || !t.contains(n)) ? (e.preventDefault(), r.focus()) : e.shiftKey || n !== r && t.contains(n) || (e.preventDefault(), a.focus())
            };
            return document.addEventListener("keydown", t), () => {
                document.removeEventListener("keydown", t), e?.focus()
            }
        }, [c]), (0, t.jsxs)(t.Fragment, {
            children: [(0, t.jsxs)("button", {
                type: "button",
                onClick: () => u(!0),
                "aria-label": o ? `Play video: ${o}` : "Play video",
                className: (0, r.cn)("group relative block w-full cursor-pointer overflow-hidden", d),
                children: [(0, t.jsx)("video", {
                    ref: h,
                    src: e,
                    poster: l,
                    "aria-hidden": !0,
                    autoPlay: !0,
                    muted: !0,
                    loop: !0,
                    playsInline: !0,
                    preload: "auto",
                    className: "absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                }), (0, t.jsx)("span", {
                    className: "absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-300 group-hover:bg-black/20",
                    children: (0, t.jsx)("span", {
                        className: "flex h-[64px] w-[64px] items-center justify-center rounded-full bg-white/90 opacity-0 transition-opacity duration-300 group-hover:opacity-100",
                        children: (0, t.jsx)("span", {
                            className: "ml-[4px] h-0 w-0 border-y-[10px] border-l-[16px] border-y-transparent border-l-black"
                        })
                    })
                })]
            }), p && c && (0, a.createPortal)((0, t.jsx)("div", {
                ref: m,
                role: "dialog",
                "aria-modal": "true",
                "aria-label": o ? `${o} video` : "Video",
                onClick: () => u(!1),
                className: "fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-6 backdrop-blur-sm",
                children: (0, t.jsxs)("div", {
                    onClick: e => e.stopPropagation(),
                    className: "relative flex w-full max-w-[1000px] flex-col gap-[12px]",
                    children: [(0, t.jsx)("button", {
                        type: "button",
                        onClick: () => u(!1),
                        "aria-label": "Close video",
                        className: "absolute -top-[44px] right-0 flex h-[36px] w-[36px] cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20",
                        children: (0, t.jsx)(n.default, {
                            className: "h-[20px] w-[20px]"
                        })
                    }), (0, t.jsx)("div", {
                        ref: x,
                        className: "relative aspect-video w-full overflow-hidden bg-black"
                    }), o ? (0, t.jsx)("p", {
                        className: "text-body uppercase tracking-[-0.02em] text-white",
                        children: o
                    }) : null]
                })
            }), document.body)]
        })
    }])
}]);