(()=>{"use strict";module.exports=["[project]/src/app/(external)/_components/github-star-button.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "GitHubStarButton",
    ()=>GitHubStarButton
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$3_$40$babel$2b$core$40$7$2e$29$2e$21_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$22$2e$20$2e$8_babel$2d$plug_1213251e1ca4f4b5fe802dd543800a8c$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.3_@babel+core@7.29.21_@opentelemetry+api@1.9.1_@types+node@22.20.8_babel-plug_1213251e1ca4f4b5fe802dd543800a8c/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$96$2e$0_$40$types$2b$react$40$19$2e$3$2e$4_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__StarIcon$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@1.96.0_@types+react@19.3.4_react@19.3.1/node_modules/lucide-react/dist/esm/icons/star.mjs [app-ssr] (ecmascript) <export default as StarIcon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/button.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$external$292f$_hooks$2f$use$2d$github$2d$star$2d$count$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/(external)/_hooks/use-github-star-count.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
;
function GitHubStarButton({ initialCount, repositoryUrl }) {
    const starCount = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$external$292f$_hooks$2f$use$2d$github$2d$star$2d$count$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useGitHubStarCount"])(initialCount);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$3_$40$babel$2b$core$40$7$2e$29$2e$21_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$22$2e$20$2e$8_babel$2d$plug_1213251e1ca4f4b5fe802dd543800a8c$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
        asChild: true,
        className: "pe-0",
        variant: "outline",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$3_$40$babel$2b$core$40$7$2e$29$2e$21_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$22$2e$20$2e$8_babel$2d$plug_1213251e1ca4f4b5fe802dd543800a8c$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
            href: repositoryUrl,
            target: "_blank",
            rel: "noreferrer",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$3_$40$babel$2b$core$40$7$2e$29$2e$21_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$22$2e$20$2e$8_babel$2d$plug_1213251e1ca4f4b5fe802dd543800a8c$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$96$2e$0_$40$types$2b$react$40$19$2e$3$2e$4_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__StarIcon$3e$__["StarIcon"], {
                    "aria-hidden": "true",
                    "data-icon": "inline-start"
                }, void 0, false, {
                    fileName: "[project]/src/app/(external)/_components/github-star-button.tsx",
                    lineNumber: 20,
                    columnNumber: 9
                }, this),
                "Star",
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$3_$40$babel$2b$core$40$7$2e$29$2e$21_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$22$2e$20$2e$8_babel$2d$plug_1213251e1ca4f4b5fe802dd543800a8c$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "text-muted-foreground before:bg-border relative ms-1 px-2 text-xs font-medium before:absolute before:inset-y-0 before:left-0 before:w-px",
                    "aria-live": "polite",
                    children: starCount === null ? "—" : new Intl.NumberFormat("en-US").format(starCount)
                }, void 0, false, {
                    fileName: "[project]/src/app/(external)/_components/github-star-button.tsx",
                    lineNumber: 22,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/(external)/_components/github-star-button.tsx",
            lineNumber: 19,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/app/(external)/_components/github-star-button.tsx",
        lineNumber: 18,
        columnNumber: 5
    }, this);
}
}),"[project]/src/app/(external)/_components/kobbe-live-visitors.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "KobbeLiveVisitors",
    ()=>KobbeLiveVisitors
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$3_$40$babel$2b$core$40$7$2e$29$2e$21_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$22$2e$20$2e$8_babel$2d$plug_1213251e1ca4f4b5fe802dd543800a8c$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.3_@babel+core@7.29.21_@opentelemetry+api@1.9.1_@types+node@22.20.8_babel-plug_1213251e1ca4f4b5fe802dd543800a8c/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$3_$40$babel$2b$core$40$7$2e$29$2e$21_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$22$2e$20$2e$8_babel$2d$plug_1213251e1ca4f4b5fe802dd543800a8c$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.3_@babel+core@7.29.21_@opentelemetry+api@1.9.1_@types+node@22.20.8_babel-plug_1213251e1ca4f4b5fe802dd543800a8c/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
;
const KOBBE_ORIGIN = "https://app.kobbe.io";
const KOBBE_EMBED_URL = "https://app.kobbe.io/embed/embed_bf59bcc68031ad1a15eb9c675b9fc771/live?primaryColor=00c950&theme=light";
function KobbeLiveVisitors() {
    const iframeRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$3_$40$babel$2b$core$40$7$2e$29$2e$21_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$22$2e$20$2e$8_babel$2d$plug_1213251e1ca4f4b5fe802dd543800a8c$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [height, setHeight] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$3_$40$babel$2b$core$40$7$2e$29$2e$21_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$22$2e$20$2e$8_babel$2d$plug_1213251e1ca4f4b5fe802dd543800a8c$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(52);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$3_$40$babel$2b$core$40$7$2e$29$2e$21_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$22$2e$20$2e$8_babel$2d$plug_1213251e1ca4f4b5fe802dd543800a8c$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        function handleMessage(event) {
            const iframe = iframeRef.current;
            if (!iframe || event.origin !== KOBBE_ORIGIN || event.source !== iframe.contentWindow) return;
            const data = event.data;
            if (!data || typeof data !== "object" || !("type" in data) || data.type !== "kobbe:embed-widget-height" || !("kind" in data) || data.kind !== "live" || !("height" in data) || typeof data.height !== "number" || !Number.isFinite(data.height) || data.height <= 0) {
                return;
            }
            setHeight(data.height);
        }
        window.addEventListener("message", handleMessage);
        return ()=>window.removeEventListener("message", handleMessage);
    }, []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$3_$40$babel$2b$core$40$7$2e$29$2e$21_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$22$2e$20$2e$8_babel$2d$plug_1213251e1ca4f4b5fe802dd543800a8c$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("iframe", {
        ref: iframeRef,
        id: "kobbe-embed-live",
        src: KOBBE_EMBED_URL,
        width: 288,
        height: height,
        className: "block w-full max-w-72 overflow-hidden border-0 bg-transparent!",
        style: {
            height
        },
        loading: "lazy",
        title: "Kobbe live visitors",
        scrolling: "no"
    }, void 0, false, {
        fileName: "[project]/src/app/(external)/_components/kobbe-live-visitors.tsx",
        lineNumber: 42,
        columnNumber: 5
    }, this);
}
}),"[project]/src/app/(external)/_components/landing-theme-switcher.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "LandingThemeSwitcher",
    ()=>LandingThemeSwitcher
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$3_$40$babel$2b$core$40$7$2e$29$2e$21_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$22$2e$20$2e$8_babel$2d$plug_1213251e1ca4f4b5fe802dd543800a8c$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.3_@babel+core@7.29.21_@opentelemetry+api@1.9.1_@types+node@22.20.8_babel-plug_1213251e1ca4f4b5fe802dd543800a8c/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$96$2e$0_$40$types$2b$react$40$19$2e$3$2e$4_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$monitor$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Monitor$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@1.96.0_@types+react@19.3.4_react@19.3.1/node_modules/lucide-react/dist/esm/icons/monitor.mjs [app-ssr] (ecmascript) <export default as Monitor>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$96$2e$0_$40$types$2b$react$40$19$2e$3$2e$4_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$moon$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Moon$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@1.96.0_@types+react@19.3.4_react@19.3.1/node_modules/lucide-react/dist/esm/icons/moon.mjs [app-ssr] (ecmascript) <export default as Moon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$96$2e$0_$40$types$2b$react$40$19$2e$3$2e$4_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sun$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sun$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/lucide-react@1.96.0_@types+react@19.3.4_react@19.3.1/node_modules/lucide-react/dist/esm/icons/sun.mjs [app-ssr] (ecmascript) <export default as Sun>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$zustand$40$5$2e$1$2e$1_$40$types$2b$react$40$19$2e$3$2e$4_immer$40$11$2e$2$2e$26_react$40$19$2e$3$2e$1_use$2d$sync$2d$external$2d$store$40$1$2e$7$2e$0_react$40$19$2e$3$2e$1_$2f$node_modules$2f$zustand$2f$esm$2f$react$2f$shallow$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/zustand@5.1.1_@types+react@19.3.4_immer@11.2.26_react@19.3.1_use-sync-external-store@1.7.0_react@19.3.1_/node_modules/zustand/esm/react/shallow.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/button.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$stores$2f$preferences$2f$preferences$2d$provider$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/stores/preferences/preferences-provider.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
const THEME_CYCLE = [
    "light",
    "dark",
    "system"
];
function LandingThemeSwitcher() {
    const { themeMode, setPreference } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$stores$2f$preferences$2f$preferences$2d$provider$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["usePreferencesStore"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$zustand$40$5$2e$1$2e$1_$40$types$2b$react$40$19$2e$3$2e$4_immer$40$11$2e$2$2e$26_react$40$19$2e$3$2e$1_use$2d$sync$2d$external$2d$store$40$1$2e$7$2e$0_react$40$19$2e$3$2e$1_$2f$node_modules$2f$zustand$2f$esm$2f$react$2f$shallow$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useShallow"])((state)=>({
            themeMode: state.values.theme_mode,
            setPreference: state.setPreference
        })));
    const cycleTheme = ()=>{
        const currentIndex = THEME_CYCLE.indexOf(themeMode);
        const nextTheme = THEME_CYCLE[(currentIndex + 1) % THEME_CYCLE.length];
        const updateTheme = ()=>setPreference("theme_mode", nextTheme);
        if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            updateTheme();
            return;
        }
        document.startViewTransition(updateTheme);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$3_$40$babel$2b$core$40$7$2e$29$2e$21_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$22$2e$20$2e$8_babel$2d$plug_1213251e1ca4f4b5fe802dd543800a8c$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
        size: "icon",
        variant: "ghost",
        onClick: cycleTheme,
        "aria-label": `Current theme: ${themeMode}. Click to cycle themes`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$3_$40$babel$2b$core$40$7$2e$29$2e$21_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$22$2e$20$2e$8_babel$2d$plug_1213251e1ca4f4b5fe802dd543800a8c$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$96$2e$0_$40$types$2b$react$40$19$2e$3$2e$4_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$monitor$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Monitor$3e$__["Monitor"], {
                className: "hidden [html[data-theme-mode=system]_&]:block"
            }, void 0, false, {
                fileName: "[project]/src/app/(external)/_components/landing-theme-switcher.tsx",
                lineNumber: 39,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$3_$40$babel$2b$core$40$7$2e$29$2e$21_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$22$2e$20$2e$8_babel$2d$plug_1213251e1ca4f4b5fe802dd543800a8c$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$96$2e$0_$40$types$2b$react$40$19$2e$3$2e$4_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sun$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sun$3e$__["Sun"], {
                className: "hidden dark:block [html[data-theme-mode=system]_&]:hidden"
            }, void 0, false, {
                fileName: "[project]/src/app/(external)/_components/landing-theme-switcher.tsx",
                lineNumber: 40,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$3_$40$babel$2b$core$40$7$2e$29$2e$21_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$22$2e$20$2e$8_babel$2d$plug_1213251e1ca4f4b5fe802dd543800a8c$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$lucide$2d$react$40$1$2e$96$2e$0_$40$types$2b$react$40$19$2e$3$2e$4_react$40$19$2e$3$2e$1$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$moon$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Moon$3e$__["Moon"], {
                className: "block dark:hidden [html[data-theme-mode=system]_&]:hidden"
            }, void 0, false, {
                fileName: "[project]/src/app/(external)/_components/landing-theme-switcher.tsx",
                lineNumber: 41,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/(external)/_components/landing-theme-switcher.tsx",
        lineNumber: 33,
        columnNumber: 5
    }, this);
}
}),"[project]/src/app/(external)/_hooks/use-github-star-count.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useGitHubStarCount",
    ()=>useGitHubStarCount
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$3_$40$babel$2b$core$40$7$2e$29$2e$21_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$22$2e$20$2e$8_babel$2d$plug_1213251e1ca4f4b5fe802dd543800a8c$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.3_@babel+core@7.29.21_@opentelemetry+api@1.9.1_@types+node@22.20.8_babel-plug_1213251e1ca4f4b5fe802dd543800a8c/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
const repositoryStarsUrl = "https://api.github.com/repos/arhamkhnz/next-shadcn-admin-dashboard/stargazers/count";
function useGitHubStarCount(initialCount) {
    const [starCount, setStarCount] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$3_$40$babel$2b$core$40$7$2e$29$2e$21_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$22$2e$20$2e$8_babel$2d$plug_1213251e1ca4f4b5fe802dd543800a8c$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(initialCount);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$3_$40$babel$2b$core$40$7$2e$29$2e$21_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$22$2e$20$2e$8_babel$2d$plug_1213251e1ca4f4b5fe802dd543800a8c$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (initialCount !== null) return;
        const controller = new AbortController();
        async function loadStarCount() {
            try {
                const response = await fetch(repositoryStarsUrl, {
                    headers: {
                        Accept: "application/vnd.github+json",
                        "X-GitHub-Api-Version": "2026-03-10"
                    },
                    signal: controller.signal
                });
                if (!response.ok) return;
                const data = await response.json();
                if (Number.isFinite(data.count)) {
                    setStarCount(data.count);
                }
            } catch  {
                return;
            }
        }
        void loadStarCount();
        return ()=>controller.abort();
    }, [
        initialCount
    ]);
    return starCount;
}
}),"[project]/src/components/simple-icon.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "SimpleIcon",
    ()=>SimpleIcon
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$3_$40$babel$2b$core$40$7$2e$29$2e$21_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$22$2e$20$2e$8_babel$2d$plug_1213251e1ca4f4b5fe802dd543800a8c$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.3_@babel+core@7.29.21_@opentelemetry+api@1.9.1_@types+node@22.20.8_babel-plug_1213251e1ca4f4b5fe802dd543800a8c/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$cn$40$0$2e$5$2e$2$2f$node_modules$2f$cn$2f$dist$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/cn@0.5.2/node_modules/cn/dist/index.js [app-ssr] (ecmascript) <locals>");
"use client";
;
;
function SimpleIcon({ icon, className, ...props }) {
    const { title, path } = icon;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$3_$40$babel$2b$core$40$7$2e$29$2e$21_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$22$2e$20$2e$8_babel$2d$plug_1213251e1ca4f4b5fe802dd543800a8c$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 24 24",
        "aria-label": title,
        "aria-hidden": "false",
        focusable: "false",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$cn$40$0$2e$5$2e$2$2f$node_modules$2f$cn$2f$dist$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("fill-foreground size-5", className),
        ...props,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$3_$40$babel$2b$core$40$7$2e$29$2e$21_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$22$2e$20$2e$8_babel$2d$plug_1213251e1ca4f4b5fe802dd543800a8c$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("title", {
                children: title
            }, void 0, false, {
                fileName: "[project]/src/components/simple-icon.tsx",
                lineNumber: 25,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$3_$40$babel$2b$core$40$7$2e$29$2e$21_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$22$2e$20$2e$8_babel$2d$plug_1213251e1ca4f4b5fe802dd543800a8c$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: path
            }, void 0, false, {
                fileName: "[project]/src/components/simple-icon.tsx",
                lineNumber: 26,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/simple-icon.tsx",
        lineNumber: 17,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/ui/button.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Button",
    ()=>Button,
    "buttonVariants",
    ()=>buttonVariants
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$3_$40$babel$2b$core$40$7$2e$29$2e$21_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$22$2e$20$2e$8_babel$2d$plug_1213251e1ca4f4b5fe802dd543800a8c$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.3_@babel+core@7.29.21_@opentelemetry+api@1.9.1_@types+node@22.20.8_babel-plug_1213251e1ca4f4b5fe802dd543800a8c/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$class$2d$variance$2d$authority$40$0$2e$7$2e$1$2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/class-variance-authority@0.7.1/node_modules/class-variance-authority/dist/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$cn$40$0$2e$5$2e$2$2f$node_modules$2f$cn$2f$dist$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/cn@0.5.2/node_modules/cn/dist/index.js [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$slot$40$1$2e$5$2e$4_$40$types$2b$react$2d$dom$40$19$2e$3$2e$0_$40$types$2b$react$40$19$2e$3$2e$4_$5f40$types$2b$react$40$19_30c664df52377db59c6d9f8db99dd067$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$slot$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Slot__$2e$Root$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@radix-ui+react-slot@1.5.4_@types+react-dom@19.3.0_@types+react@19.3.4__@types+react@19_30c664df52377db59c6d9f8db99dd067/node_modules/@radix-ui/react-slot/dist/index.mjs [app-ssr] (ecmascript) <export * as Slot .Root>");
;
;
;
;
const buttonVariants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$class$2d$variance$2d$authority$40$0$2e$7$2e$1$2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cva"])("group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", {
    variants: {
        variant: {
            default: "bg-primary text-primary-foreground hover:bg-primary/80",
            outline: "border-border bg-background hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
            secondary: "bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] aria-expanded:bg-secondary aria-expanded:text-secondary-foreground",
            ghost: "hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50",
            destructive: "bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30 dark:focus-visible:ring-destructive/40",
            link: "text-primary underline-offset-4 hover:underline"
        },
        size: {
            default: "h-8 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
            xs: "h-6 gap-1 rounded-[min(var(--radius-md),10px)] px-2 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
            sm: "h-7 gap-1 rounded-[min(var(--radius-md),12px)] px-2.5 text-[0.8rem] in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
            lg: "h-9 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
            icon: "size-8",
            "icon-xs": "size-6 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3",
            "icon-sm": "size-7 rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg",
            "icon-lg": "size-9"
        }
    },
    defaultVariants: {
        variant: "default",
        size: "default"
    }
});
function Button({ className, variant = "default", size = "default", asChild = false, ...props }) {
    const Comp = asChild ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$slot$40$1$2e$5$2e$4_$40$types$2b$react$2d$dom$40$19$2e$3$2e$0_$40$types$2b$react$40$19$2e$3$2e$4_$5f40$types$2b$react$40$19_30c664df52377db59c6d9f8db99dd067$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$slot$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Slot__$2e$Root$3e$__["Slot"].Root : "button";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$3_$40$babel$2b$core$40$7$2e$29$2e$21_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$22$2e$20$2e$8_babel$2d$plug_1213251e1ca4f4b5fe802dd543800a8c$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Comp, {
        "data-slot": "button",
        "data-variant": variant,
        "data-size": size,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$cn$40$0$2e$5$2e$2$2f$node_modules$2f$cn$2f$dist$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])(buttonVariants({
            variant,
            size,
            className
        })),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/button.tsx",
        lineNumber: 56,
        columnNumber: 5
    }, this);
}
;
}),"[project]/src/components/ui/separator.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Separator",
    ()=>Separator
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$3_$40$babel$2b$core$40$7$2e$29$2e$21_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$22$2e$20$2e$8_babel$2d$plug_1213251e1ca4f4b5fe802dd543800a8c$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.3_@babel+core@7.29.21_@opentelemetry+api@1.9.1_@types+node@22.20.8_babel-plug_1213251e1ca4f4b5fe802dd543800a8c/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$cn$40$0$2e$5$2e$2$2f$node_modules$2f$cn$2f$dist$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/cn@0.5.2/node_modules/cn/dist/index.js [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$separator$40$1$2e$2$2e$4_$40$types$2b$react$2d$dom$40$19$2e$3$2e$0_$40$types$2b$react$40$19$2e$3$2e$4_$5f40$types$2b$rea_7ec98a6c7f4ad94b3f4befee3db274dc$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$separator$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Separator__$2e$Root$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@radix-ui+react-separator@1.2.4_@types+react-dom@19.3.0_@types+react@19.3.4__@types+rea_7ec98a6c7f4ad94b3f4befee3db274dc/node_modules/@radix-ui/react-separator/dist/index.mjs [app-ssr] (ecmascript) <export * as Separator .Root>");
"use client";
;
;
;
function Separator({ className, orientation = "horizontal", decorative = true, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$3_$40$babel$2b$core$40$7$2e$29$2e$21_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$22$2e$20$2e$8_babel$2d$plug_1213251e1ca4f4b5fe802dd543800a8c$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$radix$2d$ui$2b$react$2d$separator$40$1$2e$2$2e$4_$40$types$2b$react$2d$dom$40$19$2e$3$2e$0_$40$types$2b$react$40$19$2e$3$2e$4_$5f40$types$2b$rea_7ec98a6c7f4ad94b3f4befee3db274dc$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$separator$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__Separator__$2e$Root$3e$__["Separator"].Root, {
        "data-slot": "separator",
        decorative: decorative,
        orientation: orientation,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$cn$40$0$2e$5$2e$2$2f$node_modules$2f$cn$2f$dist$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["cn"])("shrink-0 bg-border data-horizontal:h-px data-horizontal:w-full data-vertical:w-px data-vertical:self-stretch", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/separator.tsx",
        lineNumber: 14,
        columnNumber: 5
    }, this);
}
;
})];})()

//# sourceMappingURL=src_12sjbpo-qg7cj._.js.map