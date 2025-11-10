import { Router } from 'express';
const router = Router();
import { items } from '../data/items';
import { validate } from '../middlewares/validate';
import { itemsListSchema } from '../validation/schemas';

router.get('/', validate(itemsListSchema), (_req, res) => {
  // sanitize outbound data as a defense in depth measure
  const safe = items.map((i) => ({
    ...i,
    name: i.name.replace(/[<>{}()]/g, '') // basic outbound encoding
  }));
  res.json({ items: safe });
});
export default router;
