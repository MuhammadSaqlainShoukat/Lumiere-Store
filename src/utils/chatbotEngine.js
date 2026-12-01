import { storeKnowledge } from "../data/storeKnowledge";

export function generateStoreReply(rawInput, products, orders) {
  const text = rawInput.trim().toLowerCase();

  if (/^(hi|hello|hey|salam|assalam|good\s(morning|evening|afternoon))\b/.test(text)) {
    return {
      text: `Hello! Welcome to ${storeKnowledge.storeName}. I can help you find products, check prices, compare items by budget, or track an order. What are you looking for today?`,
      products: [],
    };
  }

  if (/(who are you|what can you do|help|your name)/.test(text)) {
    return {
      text: `I'm the ${storeKnowledge.storeName} Assistant. Ask me about our products, prices, best-sellers, budget recommendations (e.g., "under $100"), shipping, returns, or order tracking (e.g., "track ORD-1001").`,
      products: [],
    };
  }

  const orderMatch = rawInput.match(/ORD-\d+/i);
  if (orderMatch) {
    const orderId = orderMatch[0].toUpperCase();
    const found = orders.find((o) => o.id.toUpperCase() === orderId);
    if (found) {
      return {
        text: `Order **${found.id}** for ${found.customer} (Total: $${found.total.toFixed(
          2
        )}) is currently **${found.status}**. Placed on ${found.date}.`,
        products: [],
      };
    }
    return {
      text: `I couldn't find order **${orderId}** in our system. Please double-check your order ID (example: ORD-1001).`,
      products: [],
    };
  }

  if (/(track|my order|order status)/.test(text)) {
    const latest = orders[0];
    return {
      text: latest
        ? `To track a specific order, type its ID (for example: **${latest.id}**). We currently have ${orders.length} order(s) on record.`
        : "No orders have been placed yet. Once you checkout, you'll receive an Order ID to track here!",
      products: [],
    };
  }

  if (/(ship|delivery|deliver|free shipping)/.test(text)) {
    return { text: storeKnowledge.shipping, products: [] };
  }
  if (/(return|refund|exchange|warranty)/.test(text)) {
    return { text: storeKnowledge.returns, products: [] };
  }
  if (/(pay|payment|card|cod|cash)/.test(text)) {
    return { text: storeKnowledge.payment, products: [] };
  }
  if (/(contact|support|email|phone|hours)/.test(text)) {
    return { text: storeKnowledge.support, products: [] };
  }

  const budgetMatch = text.match(/(?:under|below|less than|max|budget)\s*\$?(\d+)/);
  if (budgetMatch) {
    const maxPrice = parseFloat(budgetMatch[1]);
    const matches = products
      .filter((p) => p.price <= maxPrice)
      .sort((a, b) => b.rating - a.rating);

    if (matches.length > 0) {
      return {
        text: `Here are ${matches.length} item(s) at ${storeKnowledge.storeName} priced at $${maxPrice} or less:`,
        products: matches.slice(0, 3),
      };
    }
    return {
      text: `We don't currently have items under $${maxPrice}. Our most affordable product starts at $${Math.min(
        ...products.map((p) => p.price)
      ).toFixed(2)}.`,
      products: [],
    };
  }

  if (/(cheap|cheapest|lowest|affordable|budget)/.test(text)) {
    const sorted = [...products].sort((a, b) => a.price - b.price);
    return {
      text: `Our most budget-friendly picks right now start at $${sorted[0]?.price.toFixed(2)}:`,
      products: sorted.slice(0, 3),
    };
  }

  if (/(expensive|premium|luxury|highest price)/.test(text)) {
    const sorted = [...products].sort((a, b) => b.price - a.price);
    return {
      text: `Here are our flagship premium pieces:`,
      products: sorted.slice(0, 2),
    };
  }

  if (/(recommend|best|top|popular|featured|suggest)/.test(text)) {
    const topRated = [...products].sort((a, b) => b.rating - a.rating).slice(0, 3);
    return {
      text: `Customers love these top-rated picks from ${storeKnowledge.storeName}:`,
      products: topRated,
    };
  }

  const categories = [...new Set(products.map((p) => p.category))];
  const matchedCategory = categories.find((cat) =>
    text.includes(cat.toLowerCase().split(" ")[0])
  );
  if (matchedCategory) {
    const catItems = products.filter((p) => p.category === matchedCategory);
    return {
      text: `We have ${catItems.length} product(s) in **${matchedCategory}**:`,
      products: catItems.slice(0, 3),
    };
  }

  if (/(categor|all product|what do you sell|catalog|items|menu)/.test(text)) {
    return {
      text: `We currently stock ${products.length} products across **${categories.join(
        ", "
      )}**. Here are a few highlights:`,
      products: products.slice(0, 3),
    };
  }

  const stopWords = new Set([
    "what", "is", "the", "price", "of", "how", "much", "do", "you", "have",
    "any", "show", "me", "tell", "about", "a", "an", "for", "in", "stock",
    "buy", "want", "need", "looking", "cost", "does",
  ]);
  const keywords = text
    .replace(/[^a-z0-9\s]/g, "")
    .split(/\s+/)
    .filter((w) => w.length > 2 && !stopWords.has(w));

  if (keywords.length > 0) {
    const scored = products
      .map((p) => {
        const hay = `${p.name} ${p.category} ${p.description}`.toLowerCase();
        const score = keywords.reduce((acc, kw) => acc + (hay.includes(kw) ? 1 : 0), 0);
        return { product: p, score };
      })
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score);

    if (scored.length > 0) {
      const top = scored[0].product;
      if (scored.length === 1 || /(price|cost|stock|available)/.test(text)) {
        return {
          text: `**${top.name}** is priced at **$${top.price.toFixed(
            2
          )}** (★ ${top.rating}) with **${top.stock} left in stock**. ${top.description}`,
          products: [top],
        };
      }
      return {
        text: `I found ${scored.length} matching item(s) in our store:`,
        products: scored.slice(0, 3).map((s) => s.product),
      };
    }
  }

  return {
    text: `I'm the ${storeKnowledge.storeName} Assistant, so I can only answer questions about our store, products, prices, policies, and orders. Try asking "Recommend top products", "Items under $100", or "Shipping policy"!`,
    products: [],
  };
}
