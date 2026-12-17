import type { FormFieldType } from '@/types'
import { useFormContext } from "react-hook-form"

import { Field, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'

type InputProps = {
  field: FormFieldType
}

export const InputText = ({ field }: InputProps) => {
  const { name, placeholder, label, type } = field
  const { register, formState } = useFormContext()

  return (
    <Field>
      <FieldLabel htmlFor={name}>{label}</FieldLabel>
      <Input
        {...register(name)}
        id={name}
        type={type}
        placeholder={placeholder}
        aria-invalid={formState.errors[name] ? "true" : "false"}
      />
    </Field>
  )
}

export const InputCheckBox = ({ field }: InputProps) => {
  const { name, label } = field
  const { register, formState } = useFormContext()

  return (
    <Field orientation="horizontal">
      <Checkbox
        {...register(name)}
        id={name}
        aria-invalid={formState.errors[name] ? "true" : "false"}
      />
      <FieldLabel htmlFor={name}>{label}</FieldLabel>
    </Field>
  )
}

export const InputTextArea = ({ field }: InputProps) => {
  const { name, placeholder, label } = field
  const { register, formState } = useFormContext()

  return (
    <Field>
      <FieldLabel htmlFor={name}>{label}</FieldLabel>
      <Textarea
        {...register(name)}
        name={name}
        placeholder={placeholder}
        aria-invalid={formState.errors[name] ? "true" : "false"}
      />
    </Field>
  )
}
