module.exports=[(()=>{"use strict";return["[project]/src/app/icon--route-entry.js [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "GET",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$icon$2d2d$route$2d$entry$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["GET"],
    "dynamic",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$icon$2e$tsx__$5b$app$2d$route$5d$__$28$ecmascript$29$__["dynamic"],
    "generateImageMetadata",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$icon$2e$tsx__$5b$app$2d$route$5d$__$28$ecmascript$29$__["generateImageMetadata"],
    "generateStaticParams",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$icon$2d2d$route$2d$entry$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["generateStaticParams"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$icon$2d2d$route$2d$entry$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/app/icon--route-entry.js [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$icon$2e$tsx__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/icon.tsx [app-route] (ecmascript)");
}),"[project]/src/app/icon--route-entry.js [app-route] (ecmascript) <locals>",((__turbopack_context__) => {


__turbopack_context__.s([
    "GET",
    ()=>GET,
    "generateStaticParams",
    ()=>generateStaticParams
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$3_$40$babel$2b$core$40$7$2e$29$2e$21_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$22$2e$20$2e$8_babel$2d$plug_1213251e1ca4f4b5fe802dd543800a8c$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.3_@babel+core@7.29.21_@opentelemetry+api@1.9.1_@types+node@22.20.8_babel-plug_1213251e1ca4f4b5fe802dd543800a8c/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$icon$2e$tsx__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/icon.tsx [app-route] (ecmascript)");
;
;
if (typeof __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$icon$2e$tsx__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"] !== 'function') {
    throw new Error('Default export is missing in "./icon.tsx"');
}
async function GET(_, ctx) {
    const paramsPromise = ctx.params;
    const idPromise = paramsPromise.then((params)=>params?.__metadata_id__);
    const restParamsPromise = paramsPromise.then((params)=>{
        if (!params) return undefined;
        const { __metadata_id__, ...rest } = params;
        return rest;
    });
    const restParams = await restParamsPromise;
    const __metadata_id__ = await idPromise;
    const imageMetadata = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$icon$2e$tsx__$5b$app$2d$route$5d$__$28$ecmascript$29$__["generateImageMetadata"])({
        params: restParams
    });
    const id = imageMetadata.find((item)=>{
        if (item?.id == null) {
            throw new Error('id property is required for every item returned from generateImageMetadata');
        }
        return item.id.toString() === __metadata_id__;
    })?.id;
    if (id == null) {
        return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$3_$40$babel$2b$core$40$7$2e$29$2e$21_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$22$2e$20$2e$8_babel$2d$plug_1213251e1ca4f4b5fe802dd543800a8c$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"]('Not Found', {
            status: 404
        });
    }
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$icon$2e$tsx__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"])({
        params: restParamsPromise,
        id: idPromise
    });
}
;
async function generateStaticParams({ params }) {
    const imageMetadata = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$icon$2e$tsx__$5b$app$2d$route$5d$__$28$ecmascript$29$__["generateImageMetadata"])({
        params
    });
    const staticParams = [];
    for (const item of imageMetadata){
        if (item?.id == null) {
            throw new Error('id property is required for every item returned from generateImageMetadata');
        }
        staticParams.push({
            __metadata_id__: item.id.toString()
        });
    }
    return staticParams;
}
}),"[project]/src/app/icon.tsx [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Icon,
    "dynamic",
    ()=>dynamic,
    "generateImageMetadata",
    ()=>generateImageMetadata
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$app$2d$icon$2e$tsx__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/app-icon.tsx [app-route] (ecmascript)");
;
const dynamic = "force-static";
const iconSizes = [
    16,
    32,
    48,
    128,
    192,
    512
];
function generateImageMetadata() {
    return iconSizes.map((size)=>({
            id: String(size),
            size: {
                width: size,
                height: size
            },
            contentType: "image/png"
        }));
}
async function Icon({ id }) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$app$2d$icon$2e$tsx__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createAppIcon"])(Number(await id));
}
}),"[project]/src/components/app-logo.tsx [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "AppLogo",
    ()=>AppLogo
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$3_$40$babel$2b$core$40$7$2e$29$2e$21_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$22$2e$20$2e$8_babel$2d$plug_1213251e1ca4f4b5fe802dd543800a8c$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.3_@babel+core@7.29.21_@opentelemetry+api@1.9.1_@types+node@22.20.8_babel-plug_1213251e1ca4f4b5fe802dd543800a8c/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-route] (ecmascript)");
;
function AppLogo(props) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$3_$40$babel$2b$core$40$7$2e$29$2e$21_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$22$2e$20$2e$8_babel$2d$plug_1213251e1ca4f4b5fe802dd543800a8c$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: "96 96 308 308",
        width: 500,
        height: 500,
        fill: "currentColor",
        fillRule: "evenodd",
        "aria-hidden": "true",
        ...props,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$3_$40$babel$2b$core$40$7$2e$29$2e$21_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$22$2e$20$2e$8_babel$2d$plug_1213251e1ca4f4b5fe802dd543800a8c$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            transform: "rotate(45 250 250)",
            d: "M200.26 97.87L208.55 90.27L216.84 84.05L225.13 79.22L233.42 75.76L241.71 73.69L250.00 73.00L258.29 73.69L266.58 75.76L274.87 79.22L283.16 84.05L291.45 90.27L299.74 97.87L402.13 200.26L409.73 208.55L415.95 216.84L420.78 225.13L424.24 233.42L426.31 241.71L427.00 250.00L426.31 258.29L424.24 266.58L420.78 274.87L415.95 283.16L409.73 291.45L402.13 299.74L299.74 402.13L291.45 409.73L283.16 415.95L274.87 420.78L266.58 424.24L258.29 426.31L250.00 427.00L241.71 426.31L233.42 424.24L225.13 420.78L216.84 415.95L208.55 409.73L200.26 402.13L97.87 299.74L90.27 291.45L84.05 283.16L79.22 274.87L75.76 266.58L73.69 258.29L73.00 250.00L73.69 241.71L75.76 233.42L79.22 225.13L84.05 216.84L90.27 208.55L97.87 200.26ZM345.634 250a95.634 95.634 0 1 0 -191.268 0a95.634 95.634 0 1 0 191.268 0Z"
        }, void 0, false, {
            fileName: "[project]/src/components/app-logo.tsx",
            lineNumber: 15,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/app-logo.tsx",
        lineNumber: 5,
        columnNumber: 5
    }, this);
}
}),"[project]/src/lib/app-icon.tsx [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "createAppIcon",
    ()=>createAppIcon
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$3_$40$babel$2b$core$40$7$2e$29$2e$21_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$22$2e$20$2e$8_babel$2d$plug_1213251e1ca4f4b5fe802dd543800a8c$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.3_@babel+core@7.29.21_@opentelemetry+api@1.9.1_@types+node@22.20.8_babel-plug_1213251e1ca4f4b5fe802dd543800a8c/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$3_$40$babel$2b$core$40$7$2e$29$2e$21_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$22$2e$20$2e$8_babel$2d$plug_1213251e1ca4f4b5fe802dd543800a8c$2f$node_modules$2f$next$2f$og$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.3_@babel+core@7.29.21_@opentelemetry+api@1.9.1_@types+node@22.20.8_babel-plug_1213251e1ca4f4b5fe802dd543800a8c/node_modules/next/og.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$app$2d$logo$2e$tsx__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/app-logo.tsx [app-route] (ecmascript)");
;
;
;
function createAppIcon(size) {
    const logoSize = size * 0.72;
    return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$3_$40$babel$2b$core$40$7$2e$29$2e$21_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$22$2e$20$2e$8_babel$2d$plug_1213251e1ca4f4b5fe802dd543800a8c$2f$node_modules$2f$next$2f$og$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ImageResponse"](/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$3_$40$babel$2b$core$40$7$2e$29$2e$21_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$22$2e$20$2e$8_babel$2d$plug_1213251e1ca4f4b5fe802dd543800a8c$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: {
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "100%",
            height: "100%",
            background: "black",
            color: "white"
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$3_$40$babel$2b$core$40$7$2e$29$2e$21_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$22$2e$20$2e$8_babel$2d$plug_1213251e1ca4f4b5fe802dd543800a8c$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$app$2d$logo$2e$tsx__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AppLogo"], {
            width: logoSize,
            height: logoSize
        }, void 0, false, {
            fileName: "[project]/src/lib/app-icon.tsx",
            lineNumber: 20,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/lib/app-icon.tsx",
        lineNumber: 9,
        columnNumber: 5
    }, this), {
        width: size,
        height: size
    });
}
})]})(),"[externals]/crypto [external] (crypto, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
}),"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),"[externals]/node:stream [external] (node:stream, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:stream", () => require("node:stream"));

module.exports = mod;
}),"[externals]/path [external] (path, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__0zskhnb4_bau0._.js.map