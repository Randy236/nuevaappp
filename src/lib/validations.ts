import { z } from "zod";

export const songRequestSchema = z.object({
  clientName: z.string().trim().max(80).optional().default(""),
  songTitle: z.string().trim().min(1, "Indica la canción").max(120),
  artist: z.string().trim().min(1, "Indica el artista").max(120),
});

export const reviewSchema = z.object({
  clientName: z.string().trim().max(80).optional().default(""),
  attention: z.coerce.number().int().min(1).max(5),
  cleanliness: z.coerce.number().int().min(1).max(5),
  games: z.coerce.number().int().min(1).max(5),
  organization: z.coerce.number().int().min(1).max(5),
  comment: z.string().trim().max(500).optional().default(""),
});

export const eventSchema = z.object({
  title: z.string().trim().min(1).max(120),
  description: z.string().trim().min(1).max(2000),
  imageUrl: z.string().trim().optional().default(""),
  eventDate: z.string().min(1),
  status: z.enum(["activo", "inactivo"]).default("activo"),
});

export const loginSchema = z.object({
  username: z.string().trim().min(1),
  password: z.string().min(1),
});

export const userRegisterSchema = z.object({
  firstName: z.string().trim().min(1, "Indica tu nombre").max(60),
  lastName: z.string().trim().min(1, "Indica tu apellido").max(60),
  phone: z.string().trim().min(6, "Indica tu WhatsApp").max(20),
  email: z.string().trim().email("Correo inválido").max(120),
  password: z.string().min(6, "Mínimo 6 caracteres").max(80),
  childName: z.string().trim().max(60).optional().default(""),
  childBirthday: z.string().optional().default(""),
});

export const userLoginSchema = z.object({
  email: z.string().trim().email("Correo inválido"),
  password: z.string().min(1, "Indica tu contraseña"),
});

export const childSchema = z.object({
  name: z.string().trim().min(1, "Indica el nombre").max(60),
  birthday: z.string().min(1, "Indica la fecha"),
});

export const visitSchema = z.object({
  userId: z.string().min(1),
  activity: z.string().trim().min(1, "Indica la actividad").max(120),
  points: z.coerce.number().int().min(0).max(1000).default(10),
  visitDate: z.string().optional(),
  notes: z.string().trim().max(300).optional().default(""),
});

export const promotionSchema = z.object({
  title: z.string().trim().min(1).max(120),
  description: z.string().trim().min(1).max(2000),
  startDate: z.string().min(1),
  endDate: z.string().min(1),
  target: z.enum(["todos", "registrados", "cumpleanos", "personal"]).default("registrados"),
  userId: z.string().optional().nullable(),
  status: z.enum(["activo", "inactivo"]).default("activo"),
});
