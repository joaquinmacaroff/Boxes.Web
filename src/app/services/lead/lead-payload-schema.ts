import { z } from 'zod';

export const ContactSchema = z.object({
  name: z.string().min(1, 'Nombre requerido'),
  email: z.email('Email inválido'),
  phone: z.string().min(1, 'Teléfono requerido'),
});

export const VehicleSchema = z.object({
  maker: z.string().min(1, 'Maker requerido'),
  model: z.string().min(1, 'Model requerido'),
  year: z.number().min(1900).max(new Date().getFullYear()),
  license_plate: z.string().optional(),
});

export const LeadPayloadSchema = z.object({
  workshop_id: z.number(),
  start_at: z.string(),
  duration: z.string(),
  service_type: z.number(),
  contact: ContactSchema,
  vehicle: VehicleSchema.optional(),
});

export type LeadPayload = z.infer<typeof LeadPayloadSchema>;
export type Contact = z.infer<typeof ContactSchema>;
export type Vehicle = z.infer<typeof VehicleSchema>;
