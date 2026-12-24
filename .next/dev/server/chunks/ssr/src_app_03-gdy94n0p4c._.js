module.exports=["[project]/src/app/apple-icon--metadata.js [app-rsc] (ecmascript)",((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$apple$2d$icon$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/apple-icon.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$3_$40$babel$2b$core$40$7$2e$29$2e$21_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$22$2e$20$2e$8_babel$2d$plug_1213251e1ca4f4b5fe802dd543800a8c$2f$node_modules$2f$next$2f$dist$2f$lib$2f$metadata$2f$get$2d$metadata$2d$route$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.5.3_@babel+core@7.29.21_@opentelemetry+api@1.9.1_@types+node@22.20.8_babel-plug_1213251e1ca4f4b5fe802dd543800a8c/node_modules/next/dist/lib/metadata/get-metadata-route.js [app-rsc] (ecmascript)");
;
;
const imageModule = {
    contentType: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$apple$2d$icon$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["contentType"],
    dynamic: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$apple$2d$icon$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["dynamic"],
    size: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$apple$2d$icon$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["size"]
};
async function __TURBOPACK__default__export__(props) {
    const { __metadata_id__: _, ...params } = await props.params;
    const imageUrl = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$5$2e$3_$40$babel$2b$core$40$7$2e$29$2e$21_$40$opentelemetry$2b$api$40$1$2e$9$2e$1_$40$types$2b$node$40$22$2e$20$2e$8_babel$2d$plug_1213251e1ca4f4b5fe802dd543800a8c$2f$node_modules$2f$next$2f$dist$2f$lib$2f$metadata$2f$get$2d$metadata$2d$route$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["fillMetadataSegment"])("/", params, "apple-icon", false);
    function getImageMetadata(imageMetadata, idParam) {
        const data = {
            alt: imageMetadata.alt,
            type: imageMetadata.contentType || 'image/png',
            url: imageUrl + (idParam ? '/' + idParam : '') + '?' + "f176f0f79d9d2c97"
        };
        const { size } = imageMetadata;
        if (size) {
            data.sizes = `${size.width}x${size.height}`;
        }
        return data;
    }
    return [
        getImageMetadata(imageModule, '')
    ];
}
}),"[project]/src/app/apple-icon.tsx [app-rsc] (ecmascript)",((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "contentType",
    ()=>contentType,
    "default",
    ()=>AppleIcon,
    "dynamic",
    ()=>dynamic,
    "size",
    ()=>size
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$app$2d$icon$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/app-icon.tsx [app-rsc] (ecmascript)");
;
const dynamic = "force-static";
const size = {
    width: 180,
    height: 180
};
const contentType = "image/png";
function AppleIcon() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$app$2d$icon$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["createAppIcon"])(size.width);
}
}),"[project]/src/app/apple-icon--metadata.js [app-rsc] (ecmascript, Next.js Server Component)",(function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/apple-icon--metadata.js [app-rsc] (ecmascript)"));
})];

//# sourceMappingURL=src_app_03-gdy94n0p4c._.js.map