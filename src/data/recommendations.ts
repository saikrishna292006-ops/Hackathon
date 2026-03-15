import { MenuItem, menuItems } from "./menu";

// Pairing rules: item id -> recommended item ids with reason
const pairings: Record<string, { ids: string[]; reason: string }> = {
  "1": { ids: ["4", "3"], reason: "🍕 Great combo! Add a drink and fries with your pizza" },
  "2": { ids: ["3", "4"], reason: "🍔 Classic combo! Fries and a cola go perfectly with burgers" },
  "3": { ids: ["2", "4"], reason: "🍟 Make it a meal! Add a burger and drink" },
  "4": { ids: ["1", "2"], reason: "🥤 Grab some food with your drink!" },
  "5": { ids: ["7", "4"], reason: "🥗 Complete your healthy meal with pasta and a drink" },
  "6": { ids: ["4", "3"], reason: "🍗 Wings + fries + cola = perfect combo!" },
  "7": { ids: ["5", "8"], reason: "🍝 Add a salad starter and dessert to finish" },
  "8": { ids: ["4", "1"], reason: "🍫 Treat yourself! Add a drink or try our pizza" },
};

export interface Recommendation {
  item: MenuItem;
  reason: string;
}

export function getRecommendations(addedItemId: string, cartItemIds: string[]): Recommendation[] {
  const pairing = pairings[addedItemId];
  if (!pairing) return [];

  return pairing.ids
    .filter(id => !cartItemIds.includes(id))
    .map(id => {
      const item = menuItems.find(m => m.id === id);
      return item ? { item, reason: pairing.reason } : null;
    })
    .filter(Boolean) as Recommendation[];
}
