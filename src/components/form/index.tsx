import {
  type BlockType,
  type BlockInstance,
  type BlockProps,
} from "@/types";
import { BLOCK_PROPS_SCHEMAS } from "@/types/schema";

import { useMemo } from "react"
import { useForm, FormProvider } from "react-hook-form"
import { zodResolver } from '@hookform/resolvers/zod'
import { FieldGroup } from "@/components/ui/field"
import { InputText, InputCheckBox, InputTextArea } from "./fields"
import { getFormFields } from "@/lib/utils";


type FormProps<T extends BlockType> = {
  id: BlockInstance<T>["id"]
  block: BlockInstance<T>,
  onSubmitForm?: (data: BlockProps<T>) => void
}

export const Form = <T extends BlockType>({ block, id, onSubmitForm }: FormProps<T>) => {
  const schema = BLOCK_PROPS_SCHEMAS[block.type]

  const formMethods = useForm<BlockProps<T>>({
    mode: "onChange",
    resolver: zodResolver(schema as any),
    defaultValues: block.props as any,
  })

  const formFileds = useMemo(() => {
    return getFormFields(schema)
  }, [schema])

  const onSubmit = (data: BlockProps<T>) => {
    onSubmitForm?.(data)
  }

  return (
    <FormProvider {...formMethods}>
      <form onSubmit={formMethods.handleSubmit(onSubmit)} className="space-y-4" id={id}>
        <FieldGroup>
          {formFileds.map((field) => {
            switch (field.type) {
              case "text":
                return <InputText key={field.name} field={field} />
              case "checkbox":
                return <InputCheckBox key={field.name} field={field} />
              case "textarea":
                return <InputTextArea key={field.name} field={field} />
              default:
                return null
            }
          })}
        </FieldGroup>
      </form>
    </FormProvider>
  )
}
