export const BRIDGE_TOOLS = [
  {
    name: "scrape_shopify_reviews",
    actorSlug: "jvon~shopify-reviews-scraper",
    standbyToolName: "extract_shopify_reviews",
    profile: "reviews",
    description: "Extract Shopify product reviews, verified buyer flags, media URLs, and VOC intelligence across Judge.me, Loox, Yotpo, Okendo, and Stamped.io.",
    inputSchema: {
      "type": "object",
      "properties": {
        "storeUrl": {
          "type": "string",
          "description": "Shopify storefront URL"
        },
        "maxReviews": {
          "type": "integer",
          "default": 40,
          "description": "Maximum reviews to return"
        },
        "verifiedOnly": {
          "type": "boolean",
          "default": false,
          "description": "Only return verified buyer reviews"
        }
      },
      "required": [
        "storeUrl"
      ]
    },
    mapArguments: (args) => ({
            storeUrl: String(args.storeUrl),
            maxReviews: Number(args.maxReviews || 40),
            verifiedOnly: Boolean(args.verifiedOnly),
        }),
    canUseStandby: (args) => Number(args.maxReviews || 40) <= 100
  }
];

export function filterToolsByProfile() {
  return BRIDGE_TOOLS;
}
