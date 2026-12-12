import { z } from "zod"
import { defineCollection, defineConfig, fields } from "v0-cms/config"

const projects = defineCollection({
  label: "Проекты",
  body: false,
  schema: z.object({
    number: z.string(),
    title: z.string().min(1),
    type: z.string(),
    year: z.string(),
    summary: z.string(),
    role: z.string(),
    image: fields.image(),
    imageAlt: z.string(),
    status: z.enum(["draft", "published"]).default("published"),
  }),
})

export default defineConfig({ collections: { projects } })
