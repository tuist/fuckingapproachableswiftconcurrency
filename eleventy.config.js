import syntaxHighlight from "@11ty/eleventy-plugin-syntaxhighlight";

export default function(eleventyConfig) {
  eleventyConfig.addPlugin(syntaxHighlight);

  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/images");
  eleventyConfig.addPassthroughCopy("src/_redirects");
  eleventyConfig.addPassthroughCopy("src/SKILL.md");

  // Add language data globally
  eleventyConfig.addGlobalData("languages", {
    en: { name: "English", dir: "ltr", native: "English" },
    es: { name: "Spanish", dir: "ltr", native: "Español" },
    uk: { name: "Ukrainian", dir: "ltr", native: "Українська" },
    "pt-BR": { name: "Portuguese (Brazil)", dir: "ltr", native: "Português (Brasil)" },
    "pt-PT": { name: "Portuguese (Portugal)", dir: "ltr", native: "Português (Portugal)" },
    ko: { name: "Korean", dir: "ltr", native: "한국어" },
    ja: { name: "Japanese", dir: "ltr", native: "日本語" },
    "zh-CN": { name: "Chinese (Simplified)", dir: "ltr", native: "简体中文" },
    "zh-TW": { name: "Chinese (Traditional)", dir: "ltr", native: "繁體中文" },
    ar: { name: "Arabic", dir: "rtl", native: "العربية" },
    ru: { name: "Russian", dir: "ltr", native: "Русский" },
    tr: { name: "Turkish", dir: "ltr", native: "Türkçe" },
    fr: { name: "French", dir: "ltr", native: "Français" },
    pl: { name: "Polish", dir: "ltr", native: "Polski" },
  });

  eleventyConfig.addGlobalData("runnersBanner", {
    en: {
      text: "Need macOS runners for your Swift CI?",
      cta: "Explore Tuist Runners",
    },
    es: {
      text: "¿Necesitas runners de macOS para la CI de tu proyecto Swift?",
      cta: "Descubre Tuist Runners",
    },
    uk: {
      text: "Потрібні ранери macOS для CI вашого Swift-проєкту?",
      cta: "Дізнайтеся про Tuist Runners",
    },
    "pt-BR": {
      text: "Precisa de runners macOS para o CI do seu projeto Swift?",
      cta: "Conheça o Tuist Runners",
    },
    "pt-PT": {
      text: "Precisas de runners macOS para o CI do teu projeto Swift?",
      cta: "Descobre o Tuist Runners",
    },
    ko: {
      text: "Swift CI에 사용할 macOS 러너가 필요하신가요?",
      cta: "Tuist Runners 알아보기",
    },
    ja: {
      text: "SwiftのCIにmacOSランナーが必要ですか？",
      cta: "Tuist Runnersを詳しく見る",
    },
    "zh-CN": {
      text: "需要用于 Swift CI 的 macOS 运行器？",
      cta: "了解 Tuist Runners",
    },
    "zh-TW": {
      text: "需要用於 Swift CI 的 macOS 執行器嗎？",
      cta: "瞭解 Tuist Runners",
    },
    ar: {
      text: "هل تحتاج إلى مشغّلات macOS للتكامل المستمر لمشاريع Swift؟",
      cta: "تعرّف على Tuist Runners",
    },
    ru: {
      text: "Нужны раннеры macOS для CI вашего Swift-проекта?",
      cta: "Узнайте о Tuist Runners",
    },
    tr: {
      text: "Swift CI süreçleriniz için macOS çalıştırıcılarına mı ihtiyacınız var?",
      cta: "Tuist Runners’ı keşfedin",
    },
    fr: {
      text: "Besoin de runners macOS pour la CI de votre projet Swift ?",
      cta: "Découvrez Tuist Runners",
    },
    pl: {
      text: "Potrzebujesz runnerów macOS do CI swojego projektu Swift?",
      cta: "Poznaj Tuist Runners",
    },
  });

  // Dev server configuration: redirect root to /en/
  eleventyConfig.setServerOptions({
    onRequest: {
      "/": function({ url }) {
        const redirectUrl = new URL("/en/", url);
        return Response.redirect(redirectUrl, 302);
      }
    }
  });

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      layouts: "_layouts"
    },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk"
  };
}
