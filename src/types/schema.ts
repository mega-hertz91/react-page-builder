import z from "zod"
import { Hero, Cta, Testimonial } from "@/components/blocks"

/**
 * Map components to their corresponding block types. This allows for dynamic rendering of blocks based on their type.
 */
export const BLOCK_COMPONENTS = {
  hero: Hero,
  cta: Cta,
  testimonial: Testimonial,
} as const

/*
 * ===================================================================================================================
 * Schema definitions for blocks using Zod. These schemas define the structure and validation rules for each block type.
 * The use of discriminated unions allows for type-safe handling of different block types.
 * ===================================================================================================================
 */
const BaseBlockSchema = z.object({
  id: z.string().min(1),
})

/**
 * Hero schema
 */
const HeroBlockSchema = BaseBlockSchema.extend({
  type: z.literal("hero"),
  props: z.object({
    title: z.string().min(10, "Title must be at least 10 characters long").meta({
      name: "title",
      type: "text",
      label: "Title",
      placeholder: "Enter title",
      description: "The main heading of the hero block",
      required: true,
    }),
    subtitle: z
      .string()
      .min(20, "Subtitle must be at least 20 characters long").meta({
        name: "subtitle",
        type: "textarea",
        label: "Subtitle",
        placeholder: "Enter subtitle",
        description: "The subheading of the hero block",
        required: true,
      }),
    buttonText: z
      .string()
      .min(1, "Button text must be at least 1 character long").meta({
        name: "buttonText",
        type: "text",
        label: "Button Text",
        placeholder: "Enter button text",
        description: "The text displayed on the hero block button",
        required: true,
      }),
  }),
})

/**
 * Cta schema
 */
const CtaBlockSchema = BaseBlockSchema.extend({
  type: z.literal("cta"),
  props: z.object({
    title: z.string().min(10).meta({
      name: "title",
      type: "text",
      label: "Title",
      placeholder: "Enter title",
      description: "The main heading of the CTA block",
      required: true,
    }),
    description: z.string().min(10).meta({
      name: "description",
      type: "textarea",
      label: "Description",
      placeholder: "Enter description",
    }),
  }),
})

export const TestimonoialBlockSchema = BaseBlockSchema.extend({
  type: z.literal("testimonial"),
  props: z.object({
    title: z.string().min(10).meta({
      name: "title",
      type: "text",
      label: "Title",
      placeholder: "Enter title",
      description: "The main heading of the testimonial block",
      required: true,
    }),
    description: z.string().min(10).meta({
      name: "description",
      type: "textarea",
      label: "Description",
      placeholder: "Enter description",
    }),
    avatar: z.url().meta({
      name: "avatar",
      type: "text",
      label: "Avatar URL",
      placeholder: "Enter avatar URL",
      description: "The URL of the avatar image for the testimonial block",
    }),
    name: z.string().min(1).meta({
      name: "name",
      type: "text",
      label: "Name",
      placeholder: "Enter name",
      description: "The name of the person giving the testimonial",
    }),
    position: z.string().min(1).meta({
      name: "position",
      type: "text",
      label: "Position",
      placeholder: "Enter position",
      description: "The position or title of the person giving the testimonial",
    }),
  }),
})

/**
 * Bage block schema
 */
export const PageBlockSchema = z.discriminatedUnion("type", [
  HeroBlockSchema,
  CtaBlockSchema,
  TestimonoialBlockSchema
])

export const BLOCK_PROPS_SCHEMAS = {
  hero: HeroBlockSchema.shape.props,
  cta: CtaBlockSchema.shape.props,
  testimonial: TestimonoialBlockSchema.shape.props,
} as const

/**
 * Map for a drop item schema
 */
export const DroppedBlockSchema = z.discriminatedUnion("type", [
  HeroBlockSchema.omit({ id: true }),
  CtaBlockSchema.omit({ id: true }),
  TestimonoialBlockSchema.omit({ id: true }),
])
