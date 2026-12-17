import z from "zod"
// import { useMemo } from "react"
import { useForm, FormProvider } from "react-hook-form"
import { zodResolver } from '@hookform/resolvers/zod'
import { FieldGroup } from "@/components/ui/field"
import { InputText, InputCheckBox, InputTextArea } from "./fields"
import { type BlockType, BlockPropsSchema } from "@/types"

type FormValues = z.infer<typeof BlockPropsSchema>

export const Form = ({ type }: { type: BlockType }) => {
  const formMethods = useForm({
    mode: "onSubmit",
    resolver: zodResolver(BlockPropsSchema),
  })

  // const activeSchema = useMemo(() => {
  //     return BlockPropsSchema.options.find(
  //       (option) => option.shape.type.value === type
  //     )
  // }, [type])

  const onSubmit = (data: FormValues) => {
    console.log(data)
  }

  return (
    <FormProvider {...formMethods}>
      <form onSubmit={formMethods.handleSubmit(onSubmit)} className="space-y-4">
        <FieldGroup>
          <InputText name="title" placeholder="Enter text" label="Title" />
          <InputCheckBox name="checkbox" label="Checkbox" />
          <InputTextArea name="textarea" placeholder="Enter text" label="Textarea" />
        </FieldGroup>

        <button type="submit">Submit</button>
      </form>
    </FormProvider>
  )
}
