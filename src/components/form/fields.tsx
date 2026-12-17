import type { InputProps } from '@/types'
import { useFormContext } from "react-hook-form"

import { Field, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'

export const InputText = ({ name, placeholder, label, type = "text" }: InputProps) => {
  const { register, formState } = useFormContext()

  return (
    <Field>
      <FieldLabel htmlFor={name}>{label}</FieldLabel>
      <Input
        {...register(name)}
        id={name}
        type={type}
        placeholder={placeholder}
        aria-invalid={formState.errors.text ? "true" : "false"}
      />
    </Field>
  )
}

export const InputCheckBox = ({ name, label }: InputProps) => {
  const { register, formState } = useFormContext()

  return (
    <Field orientation="horizontal">
      <Checkbox
        {...register(name)}
        id={name}
        aria-invalid={formState.errors.checkbox ? "true" : "false"}
      />
      <FieldLabel htmlFor={name}>{label}</FieldLabel>
    </Field>
  )
}

export const InputTextArea = ({ name, placeholder, label }: InputProps) => {
  const { register, formState } = useFormContext()

  return (
    <Field>
      <FieldLabel htmlFor={name}>{label}</FieldLabel>
      <Textarea
        {...register(name)}
        name={name}
        placeholder={placeholder}
        aria-invalid={formState.errors.textarea ? "true" : "false"}
      />
    </Field>
  )
}
