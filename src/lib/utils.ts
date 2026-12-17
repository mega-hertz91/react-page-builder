import z from "zod"
import type { FormFieldType } from "@/types"

export { cn } from "cn"

export const getFormFields = (schema: z.ZodObject): FormFieldType[] => {
  const fields: FormFieldType[] = []

  Object.entries(schema.shape).forEach(([name, fieldSchema]) => {
    const zodField = fieldSchema as z.ZodTypeAny;
    // Извлекаем метаданные, которые мы передали в .meta()
    const meta = (zodField.meta?.() || {}) as Partial<FormFieldType>;

    fields.push({
      ...meta,
      name,
      label: meta.label || name,
      type: meta.type || "text",
    })
  });

  return fields;
}
