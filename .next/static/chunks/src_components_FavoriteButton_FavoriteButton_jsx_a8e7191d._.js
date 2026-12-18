(globalThis.TURBOPACK = globalThis.TURBOPACK || []).push(["static/chunks/src_components_FavoriteButton_FavoriteButton_jsx_a8e7191d._.js", {

"[project]/src/components/FavoriteButton/FavoriteButton.jsx [app-client] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { g: global, __dirname, k: __turbopack_refresh__, m: module } = __turbopack_context__;
{
__turbopack_context__.s({
    "default": (()=>FavoriteButton)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
const favoriteEvent = 'ohmyfood:favorite-change';
const favoriteStorageKey = (restaurantId)=>`ohmyfood:favorite:${restaurantId}`;
function FavoriteButton({ restaurantId, className = '', likedClassName = '', heartClassName = '' }) {
    _s();
    const [isLiked, setIsLiked] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const gradientId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"])().replace(/:/g, '');
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "FavoriteButton.useEffect": ()=>{
            const storageKey = favoriteStorageKey(restaurantId);
            const syncFavorite = {
                "FavoriteButton.useEffect.syncFavorite": ()=>{
                    setIsLiked(window.localStorage.getItem(storageKey) === 'true');
                }
            }["FavoriteButton.useEffect.syncFavorite"];
            const handleFavoriteChange = {
                "FavoriteButton.useEffect.handleFavoriteChange": (event)=>{
                    if (event.detail.restaurantId === restaurantId) {
                        setIsLiked(event.detail.isLiked);
                    }
                }
            }["FavoriteButton.useEffect.handleFavoriteChange"];
            const handleStorageChange = {
                "FavoriteButton.useEffect.handleStorageChange": (event)=>{
                    if (event.key === storageKey) {
                        syncFavorite();
                    }
                }
            }["FavoriteButton.useEffect.handleStorageChange"];
            syncFavorite();
            window.addEventListener(favoriteEvent, handleFavoriteChange);
            window.addEventListener('storage', handleStorageChange);
            return ({
                "FavoriteButton.useEffect": ()=>{
                    window.removeEventListener(favoriteEvent, handleFavoriteChange);
                    window.removeEventListener('storage', handleStorageChange);
                }
            })["FavoriteButton.useEffect"];
        }
    }["FavoriteButton.useEffect"], [
        restaurantId
    ]);
    const toggleFavorite = ()=>{
        const nextIsLiked = !isLiked;
        window.localStorage.setItem(favoriteStorageKey(restaurantId), String(nextIsLiked));
        setIsLiked(nextIsLiked);
        window.dispatchEvent(new CustomEvent(favoriteEvent, {
            detail: {
                restaurantId,
                isLiked: nextIsLiked
            }
        }));
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: "button",
        className: `${className} ${isLiked ? `liked ${likedClassName}` : ''}`.trim(),
        onClick: toggleFavorite,
        "aria-label": isLiked ? 'Retirer des favoris' : 'Ajouter aux favoris',
        "aria-pressed": isLiked,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
            viewBox: "0 0 24 24",
            width: "24",
            height: "24",
            fill: isLiked ? `url(#${gradientId})` : 'none',
            stroke: "currentColor",
            strokeWidth: "2",
            "aria-hidden": "true",
            className: heartClassName,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("defs", {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("linearGradient", {
                        id: gradientId,
                        x1: "0%",
                        y1: "0%",
                        x2: "100%",
                        y2: "100%",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                offset: "0%",
                                stopColor: "#FF79DA"
                            }, void 0, false, {
                                fileName: "[project]/src/components/FavoriteButton/FavoriteButton.jsx",
                                lineNumber: 77,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                offset: "100%",
                                stopColor: "#9356DC"
                            }, void 0, false, {
                                fileName: "[project]/src/components/FavoriteButton/FavoriteButton.jsx",
                                lineNumber: 78,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/FavoriteButton/FavoriteButton.jsx",
                        lineNumber: 76,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/FavoriteButton/FavoriteButton.jsx",
                    lineNumber: 75,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                }, void 0, false, {
                    fileName: "[project]/src/components/FavoriteButton/FavoriteButton.jsx",
                    lineNumber: 81,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/FavoriteButton/FavoriteButton.jsx",
            lineNumber: 65,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/FavoriteButton/FavoriteButton.jsx",
        lineNumber: 58,
        columnNumber: 5
    }, this);
}
_s(FavoriteButton, "VZcIJ6JZQoNtILVP/BXh1ADOQZs=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"]
    ];
});
_c = FavoriteButton;
var _c;
__turbopack_context__.k.register(_c, "FavoriteButton");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(module, globalThis.$RefreshHelpers$);
}
}}),
}]);

//# sourceMappingURL=src_components_FavoriteButton_FavoriteButton_jsx_a8e7191d._.js.map