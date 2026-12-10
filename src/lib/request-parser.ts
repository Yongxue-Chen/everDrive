import type { output, ZodType } from 'zod';
import { ZodError } from 'zod';
import { AppError } from '../errors/app-error.js';

type ParseOptions = {
  message?: string;
  statusCode?: number;
};

export function parseOrBadRequest<TSchema extends ZodType>(
  schema: TSchema,
  input: unknown,
  options?: ParseOptions
): output<TSchema> {
  try {
    return schema.parse(input);
  } catch (error) {
    if (error instanceof ZodError) {
      throw new AppError({
        code: 'BAD_REQUEST',
        message: options?.message ?? 'Invalid request payload',
        statusCode: options?.statusCode ?? 400,
        details: error.issues
      });
    }
    throw error;
  }
}
