import { Request, Response, NextFunction } from "express";
import { findItemById } from "../../data/items";

const ALLOWED_USERS = ["demo-user"];
if (process.env.NODE_ENV !== "production") {
  ALLOWED_USERS.push("demo-user","u1", "u2", "u3");
}

export function ensureDemoUser(req: Request, res: Response, next: NextFunction) {
  const userId =
    (req.body && (req.body.userId as string)) ||
    (req.params && (req.params.userId as string)) ||
    (req.query && (req.query.userId as string));
  if (!userId || !ALLOWED_USERS.includes(userId)) {
    return res.status(403).json({ error: "Forbidden: only certain users can place orders" });
  }
  return next();
}

export function validateItemAgainstStore(req: Request, res: Response, next: NextFunction) {
  const item = req.body?.item;
  if (!item || typeof item.id !== "number") {
    return res.status(400).json({ error: "Invalid item payload" });
  }

  const ref = findItemById(item.id);
  if (!ref) {
    return res.status(400).json({ error: `Item id ${item.id} does not exist` });
  }
  if (item.price !== ref.price) {
    return res.status(400).json({
      error: `Price mismatch for item id ${item.id}. Expected ${ref.price}`
    });
  }

  // normalize name/price from trusted source before continuing
  req.body.item.name = ref.name;
  req.body.item.price = ref.price;
  next();
}
