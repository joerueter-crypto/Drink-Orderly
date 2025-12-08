// /api/orders.js  (Vercel serverless function)

let orders = {}; // simple in-memory store: { seatId: [items...] }

export default function handler(req, res) {
  // Basic CORS headers
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,DELETE,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method === "GET") {
    return res.status(200).json(orders);
  }

  if (req.method === "POST") {
    try {
      const { seatId, items } = req.body || {};
      if (!seatId || !Array.isArray(items)) {
        return res.status(400).json({ error: "seatId and items are required" });
      }
      orders[seatId] = items;
      return res.status(200).json({ ok: true });
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Server error" });
    }
  }

  if (req.method === "DELETE") {
    orders = {};
    return res.status(200).json({ ok: true });
  }

  res.status(405).json({ error: "Method not allowed" });
}
