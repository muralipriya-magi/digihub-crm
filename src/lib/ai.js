import { hasCatalystFunction, invokeCatalystFunction } from "@/lib/catalyst";

function normalizeText(value, fallback = "") {
  return typeof value === "string" && value.trim() ? value.trim() : fallback;
}

function slugToWords(value) {
  return normalizeText(value)
    .replace(/^https?:\/\//, "")
    .replace(/www\./, "")
    .split(/[\/\-.?_=&]+/)
    .filter(Boolean)
    .slice(0, 4)
    .join(" ");
}

function localCaptionFallback(input) {
  const topic = normalizeText(input.topic, "your campaign");
  const platform = normalizeText(input.platform, "Instagram");
  const tone = normalizeText(input.tone, "professional");
  const audience = normalizeText(input.audience, "your audience");
  const goal = normalizeText(input.goal, "drive engagement");
  const keywords = Array.isArray(input.keywords)
    ? input.keywords.filter(Boolean)
    : normalizeText(input.keywords)
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);

  const tags = keywords.length
    ? keywords.map((item) => `#${item.replace(/\s+/g, "")}`).slice(0, 5)
    : ["#DigitalMarketing", "#AIGrowth", "#LeadGeneration"];

  return {
    provider: "local-fallback",
    platform,
    captions: [
      `${topic} is built for ${audience}. This ${tone} ${platform} caption helps you ${goal} with a sharper message and stronger CTA. ${tags.join(" ")}`,
      `Ready to make ${topic} work harder for ${audience}? Use a ${tone} angle, highlight the result, and invite action today. ${tags.join(" ")}`,
      `${topic} can help ${audience} ${goal}. Keep the message clear, benefits visible, and the CTA simple. ${tags.join(" ")}`,
    ],
  };
}

function localSeoFallback(input) {
  const url = normalizeText(input.url, "https://example.com");
  const focusKeyword = normalizeText(
    input.keyword || input.focusKeyword,
    slugToWords(url) || "digital marketing"
  );
  const title = normalizeText(input.title, "Untitled page");
  const metaDescription = normalizeText(input.metaDescription, "");

  let score = 78;
  const issues = [];
  const recommendations = [];

  if (title.length < 30 || title.length > 65) {
    score -= 8;
    issues.push("Title length is outside the recommended 30 to 65 character range.");
    recommendations.push("Adjust the page title length and place the focus keyword near the front.");
  }

  if (!metaDescription || metaDescription.length < 120) {
    score -= 7;
    issues.push("Meta description is missing or too short.");
    recommendations.push("Write a 120 to 160 character meta description with a stronger action phrase.");
  }

  if (!url.includes("-")) {
    score -= 4;
    issues.push("URL slug may be too generic for a focused search phrase.");
    recommendations.push("Use a readable URL slug that includes the main keyword.");
  }

  return {
    provider: "local-fallback",
    score: Math.max(score, 52),
    focusKeyword,
    summary: `The page is a reasonable starting point for "${focusKeyword}", but it still needs tighter metadata and keyword placement.`,
    issues,
    recommendations,
  };
}

export async function generateCaptions(input) {
  if (hasCatalystFunction("captions")) {
    return invokeCatalystFunction("captions", {
      type: "captions.generate",
      payload: input,
    });
  }

  return localCaptionFallback(input);
}

export async function analyzeSeo(input) {
  if (hasCatalystFunction("seo")) {
    return invokeCatalystFunction("seo", {
      type: "seo.analyze",
      payload: input,
    });
  }

  return localSeoFallback(input);
}
