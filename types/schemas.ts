import { z } from "zod";

export const offerStatusEnum = z.enum(["accepted", "rejected", "countered", "pending"]);

export const offerCreateSchema = z.object({
  address: z.string().optional().nullable(),
  zip_code: z.string().min(3).max(10).optional().nullable(),
  list_price: z.number().nonnegative(),
  offer_price: z.number().nonnegative(),
  offer_date: z.string().refine((s) => !Number.isNaN(Date.parse(s)), "Invalid date"),
  status: offerStatusEnum,
  notes: z.string().max(2000).optional().nullable(),
  proof_file_url: z.string().url().optional().nullable(),
});

export const offerUpdateSchema = offerCreateSchema.partial();

export type OfferCreateInput = z.infer<typeof offerCreateSchema>;
export type OfferUpdateInput = z.infer<typeof offerUpdateSchema>;
