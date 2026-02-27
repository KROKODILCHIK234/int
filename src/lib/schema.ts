import { z } from "zod";

export const productSchema = z.object({
    name: z.string().min(1, "Название обязательно").max(255),
    type: z.enum(["product", "service"], {
        errorBuild: "Выберите тип (товар или услуга)",
    } as any),
    description_short: z.string().optional(),
    description_long: z.string().optional(),
    code: z.string().optional(),
    unit: z.coerce.number().min(1, "Единица измерения обязательна"),
    category: z.coerce.number().min(1, "Категория обязательна"),
    cashback_type: z.string().optional(),
    seo_title: z.string().max(255).optional(),
    seo_description: z.string().optional(),
    seo_keywords: z.string().optional(), // Will be parsed to array
    global_category_id: z.coerce.number().optional(),
    marketplace_price: z.coerce.number().min(0).optional(),
    chatting_percent: z.coerce.number().min(0).max(100).optional(),
    address: z.string().optional(),
    latitude: z.coerce.number().optional(),
    longitude: z.coerce.number().optional(),
});

export type ProductFormValues = z.infer<typeof productSchema>;
