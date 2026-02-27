import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { productSchema, type ProductFormValues } from "@/lib/schema";
import { Button } from "@/components/ui/button";
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useState } from "react";
import { Loader2, Wand2 } from "lucide-react";

export function ProductForm() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isAiGenerating, setIsAiGenerating] = useState(false);

    const form = useForm<ProductFormValues>({
        resolver: zodResolver(productSchema) as any,
        defaultValues: {
            name: "",
            type: "product",
            description_short: "",
            description_long: "",
            code: "",
            unit: 116,
            category: 2477,
            cashback_type: "lcard_cashback",
            seo_title: "",
            seo_description: "",
            seo_keywords: "",
            global_category_id: 127,
            marketplace_price: 0,
            chatting_percent: 4,
            address: "",
            latitude: 0,
            longitude: 0,
        },
    });

    const onSubmit = async (data: ProductFormValues) => {
        setIsSubmitting(true);
        try {
            // Split keywords
            const formattedData = {
                ...data,
                seo_keywords: data.seo_keywords
                    ? data.seo_keywords.split(",").map((k) => k.trim()).filter(k => k)
                    : [],
            };

            const response = await fetch(
                "/api/v1/nomenclature/?token=af1874616430e04cfd4bce30035789907e899fc7c3a1a4bb27254828ff304a77",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify([formattedData]),
                }
            );

            if (response.ok) {
                toast.success("Товар успешно создан!");
                form.reset();
            } else {
                const errText = await response.text();
                toast.error(`Ошибка сервера (${response.status})`, {
                    description: "Бэкенд завис или вернул ошибку. Подробности в консоли."
                });
                console.error("Server API Error:", errText);
            }
        } catch (error) {
            console.error(error);
            toast.error("Ошибка при отправке запроса.");
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleAiGeneration = () => {
        const name = form.getValues("name");
        if (!name) {
            toast.warning("Введите название для генерации AI-данных");
            return;
        }

        setIsAiGenerating(true);

        // Simulate AI Generation
        setTimeout(() => {
            form.setValue("seo_title", `${name} купить по выгодной цене | Лучший выбор`);
            form.setValue("seo_description", `Заказывайте ${name} прямо сейчас! Высокое качество, быстрая доставка и лучшие отзывы.`);
            form.setValue("seo_keywords", `${name}, купить ${name}, ${name} отзывы, ${name} цена`);
            form.setValue("category", 2477); // Extrapolated from title
            form.setValue("description_short", `Отличный товар: ${name}, подходит для каждого.`);
            form.setValue("description_long", `${name} - это прекрасный выбор для всех, кто ценит качество и надежность. Наша продукция проходит строгий контроль и гарантирует долговечность.`);

            setIsAiGenerating(false);
        }, 1500);
    };

    return (
        <div className="container max-w-4xl py-10 mx-auto">
            <Card className="shadow-lg border-primary/10">
                <CardHeader className="space-y-1 bg-gradient-to-r from-primary/10 to-transparent pb-8">
                    <CardTitle className="text-3xl font-bold tracking-tight">Создание карточки товара</CardTitle>
                    <CardDescription className="text-base text-muted-foreground">
                        Заполните необходимую информацию о товаре. Воспользуйтесь AI-помощником для генерации SEO и описаний.
                    </CardDescription>
                </CardHeader>
                <CardContent className="pt-6">
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">

                            {/* Basic Info */}
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <h3 className="text-lg flex items-center gap-2 font-semibold">Базовая информация</h3>
                                    <Button
                                        type="button"
                                        variant="secondary"
                                        size="sm"
                                        onClick={handleAiGeneration}
                                        disabled={isAiGenerating}
                                        className="bg-purple-100 text-purple-700 hover:bg-purple-200 dark:bg-purple-900/30 dark:text-purple-300 gap-2 transition-all duration-300 hover:shadow-md"
                                    >
                                        {isAiGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Wand2 className="w-4 h-4" />}
                                        Сгенерировать AI-данные (по названию)
                                    </Button>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <FormField
                                        control={form.control}
                                        name="name"
                                        render={({ field }) => (
                                            <FormItem className="md:col-span-2">
                                                <FormLabel>Название товара *</FormLabel>
                                                <FormControl>
                                                    <Input placeholder="Например: Умные часы Apple Watch Series 9" className="text-lg py-6" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    <FormField
                                        control={form.control}
                                        name="type"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Тип *</FormLabel>
                                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                    <FormControl>
                                                        <SelectTrigger>
                                                            <SelectValue placeholder="Выберите тип" />
                                                        </SelectTrigger>
                                                    </FormControl>
                                                    <SelectContent>
                                                        <SelectItem value="product">Товар</SelectItem>
                                                        <SelectItem value="service">Услуга</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    <FormField
                                        control={form.control}
                                        name="code"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Артикул</FormLabel>
                                                <FormControl>
                                                    <Input placeholder="SKU-123456" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    <FormField
                                        control={form.control}
                                        name="description_short"
                                        render={({ field }) => (
                                            <FormItem className="md:col-span-2">
                                                <FormLabel>Краткое описание</FormLabel>
                                                <FormControl>
                                                    <Input placeholder="Коротко о главном..." {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    <FormField
                                        control={form.control}
                                        name="description_long"
                                        render={({ field }) => (
                                            <FormItem className="md:col-span-2">
                                                <FormLabel>Подробное описание</FormLabel>
                                                <FormControl>
                                                    <Textarea
                                                        placeholder="Опишите все преимущества и характеристики вашего товара..."
                                                        className="min-h-[120px] resize-y"
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>
                            </div>

                            <hr className="border-border" />

                            {/* Classification & Pricing */}
                            <div className="space-y-4">
                                <h3 className="text-lg font-semibold">Классификация и Цена</h3>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <FormField
                                        control={form.control}
                                        name="category"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>ID Категории *</FormLabel>
                                                <FormControl>
                                                    <Input type="number" {...field} />
                                                </FormControl>
                                                <FormDescription>Внутренняя категория</FormDescription>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    <FormField
                                        control={form.control}
                                        name="global_category_id"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>ID Глобальной Категории</FormLabel>
                                                <FormControl>
                                                    <Input type="number" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    <FormField
                                        control={form.control}
                                        name="marketplace_price"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Цена маркетплейса</FormLabel>
                                                <FormControl>
                                                    <div className="relative">
                                                        <span className="absolute left-3 top-2.5 text-muted-foreground">₽</span>
                                                        <Input type="number" className="pl-7" {...field} />
                                                    </div>
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    <FormField
                                        control={form.control}
                                        name="unit"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Единица измерения (ID) *</FormLabel>
                                                <FormControl>
                                                    <Input type="number" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    <FormField
                                        control={form.control}
                                        name="cashback_type"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Тип кэшбека</FormLabel>
                                                <FormControl>
                                                    <Input placeholder="lcard_cashback" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    <FormField
                                        control={form.control}
                                        name="chatting_percent"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Процент чаевых (%)</FormLabel>
                                                <FormControl>
                                                    <Input type="number" min="0" max="100" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>
                            </div>

                            <hr className="border-border" />

                            {/* SEO block */}
                            <div className="space-y-4">
                                <h3 className="text-lg font-semibold text-purple-700 dark:text-purple-400">SEO (Поисковая оптимизация)</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-purple-50 dark:bg-purple-950/20 p-6 rounded-xl border border-purple-100 dark:border-purple-900/50">
                                    <FormField
                                        control={form.control}
                                        name="seo_title"
                                        render={({ field }) => (
                                            <FormItem className="md:col-span-2">
                                                <FormLabel>SEO Название</FormLabel>
                                                <FormControl>
                                                    <Input placeholder="Купить классный товар недорого..." {...field} />
                                                </FormControl>
                                                <FormDescription>Оптимальная длина 50-60 символов</FormDescription>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    <FormField
                                        control={form.control}
                                        name="seo_description"
                                        render={({ field }) => (
                                            <FormItem className="md:col-span-2">
                                                <FormLabel>SEO Описание</FormLabel>
                                                <FormControl>
                                                    <Textarea placeholder="Привлекательное описание для поисковиков..." {...field} />
                                                </FormControl>
                                                <FormDescription>Оптимальная длина 150-160 символов</FormDescription>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    <FormField
                                        control={form.control}
                                        name="seo_keywords"
                                        render={({ field }) => (
                                            <FormItem className="md:col-span-2">
                                                <FormLabel>Ключевые слова</FormLabel>
                                                <FormControl>
                                                    <Input placeholder="товар, купить, цена, отзывы (через запятую)" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>
                            </div>

                            <hr className="border-border" />

                            {/* Address */}
                            <div className="space-y-4">
                                <h3 className="text-lg font-semibold">Адрес и Координаты</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <FormField
                                        control={form.control}
                                        name="address"
                                        render={({ field }) => (
                                            <FormItem className="md:col-span-2">
                                                <FormLabel>Текстовый адрес</FormLabel>
                                                <FormControl>
                                                    <Input placeholder="Москва, Пушкина, Колотушкина 1" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    <FormField
                                        control={form.control}
                                        name="latitude"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Широта</FormLabel>
                                                <FormControl>
                                                    <Input type="number" step="any" placeholder="55.7558" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    <FormField
                                        control={form.control}
                                        name="longitude"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Долгота</FormLabel>
                                                <FormControl>
                                                    <Input type="number" step="any" placeholder="37.6173" {...field} />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>
                            </div>

                            <Button type="submit" className="w-full text-lg py-6 mt-8" disabled={isSubmitting}>
                                {isSubmitting ? (
                                    <>
                                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                        Сохранение...
                                    </>
                                ) : (
                                    "Создать карточку товара"
                                )}
                            </Button>
                        </form>
                    </Form>
                </CardContent>
            </Card>
        </div>
    );
}
