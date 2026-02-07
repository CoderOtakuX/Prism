import { withLingo } from "@lingo.dev/compiler/next";

const nextConfig = {
    eslint: {
        ignoreDuringBuilds: true,
    },
    typescript: {
        ignoreBuildErrors: true,
    },
};

export default withLingo(nextConfig, {
    sourceLocale: "en",
    targetLocales: ["hi", "es", "ja", "fr", "de", "zh", "pt", "ru", "ar", "ko", "it", "nl", "tr", "pl", "sv", "id"],
    sourceRoot: ".",
});
