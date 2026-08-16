import type { NextFunction, Request, Response } from "express";
import type { ZodSchema } from "zod";
import { ValidationError } from "../utils/errors";

interface Schemas {
  body?: ZodSchema;
  query?: ZodSchema;
  params?: ZodSchema;
}

/** Validate req.body / req.query / req.params against Zod schemas. */
export function validate(schemas: Schemas) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    try {
      if (schemas.body) req.body = schemas.body.parse(req.body);
      if (schemas.query) req.query = schemas.query.parse(req.query) as Request["query"];
      if (schemas.params) req.params = schemas.params.parse(req.params) as Request["params"];
      next();
    } catch (err) {
      const issues = (err as { issues?: Array<{ path: (string | number)[]; message: string }> }).issues;
      next(
        new ValidationError(
          "Invalid request",
          issues?.map((i) => ({ path: i.path.join("."), message: i.message })),
        ),
      );
    }
  };
}
