import { AnyZodObject, ZodError } from "zod";
import { Request, Response, NextFunction } from "express";

export function validate(schema: {
  body?: AnyZodObject;
  params?: AnyZodObject;
  query?: AnyZodObject;
}) {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      if (schema.body) {
        const parsed = schema.body.parse(req.body);
        Object.assign(req.body, parsed); // mutate fields safely
      }
      if (schema.params) {
        const parsed = schema.params.parse(req.params);
        Object.assign(req.params, parsed);
      }
      if (schema.query) {
        const parsed = schema.query.parse(req.query);
        Object.assign(req.query, parsed);
      }
      next();
    } catch (err) {
      if (err instanceof ZodError) {
        const details = err.issues.map(i => `${i.path.join(".")}: ${i.message}`);
        return res.status(400).json({ error: "Validation failed", details });
      }
      next(err);
    }
  };
}
