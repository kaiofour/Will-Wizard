"use client"

import { useForm, useFieldArray } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"

const beneficiarySchema = z.object({
  name: z.string().min(1, { message: "Name is required" }),
  relationship: z.string().min(1, { message: "Relationship is required" }),
})

const schema = z.object({
  beneficiaries: z.array(beneficiarySchema).min(1, { message: "Add at least one beneficiary" }),
})

export type Step2Data = z.infer<typeof schema>

type Props = {
  onNext: (data: Step2Data) => void
  onBack: () => void
}

export default function Step2Beneficiaries({ onNext, onBack }: Props) {
  const { control, register, handleSubmit, formState: { errors } } = useForm<Step2Data>({
    resolver: zodResolver(schema),
    defaultValues: { beneficiaries: [{ name: "", relationship: "" }] },
  })

  const { fields, append, remove } = useFieldArray({
    control,
    name: "beneficiaries",
  })

  const onSubmit = (data: Step2Data) => {
    onNext(data)
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-md mx-auto bg-white p-6 rounded-2xl shadow-md space-y-4"
    >
      <h2 className="text-2xl font-semibold text-center mb-4">Step 2: Beneficiaries</h2>

      {fields.map((field, index) => (
        <div key={field.id} className="border p-4 rounded-lg space-y-2 relative">
          <div>
            <label className="block text-sm font-medium mb-1">Name</label>
            <input
              type="text"
              {...register(`beneficiaries.${index}.name` as const)}
              className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.beneficiaries?.[index]?.name && (
              <p className="text-red-500 text-sm mt-1">{errors.beneficiaries[index]?.name?.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Relationship</label>
            <input
              type="text"
              {...register(`beneficiaries.${index}.relationship` as const)}
              className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {errors.beneficiaries?.[index]?.relationship && (
              <p className="text-red-500 text-sm mt-1">{errors.beneficiaries[index]?.relationship?.message}</p>
            )}
          </div>

          {fields.length > 1 && (
            <button
              type="button"
              onClick={() => remove(index)}
              className="absolute top-2 right-2 text-red-500 text-sm"
            >
              ✕ Remove
            </button>
          )}
        </div>
      ))}

      {errors.beneficiaries && (
        <p className="text-red-500 text-sm">{errors.beneficiaries.message}</p>
      )}

      <button
        type="button"
        onClick={() => append({ name: "", relationship: "" })}
        className="w-full bg-gray-200 py-2 rounded-lg hover:bg-gray-300 transition"
      >
        + Add Another Beneficiary
      </button>

      <div className="flex gap-2 mt-4">
        <button
          type="button"
          onClick={onBack}
          className="w-1/2 bg-gray-400 text-white py-2 rounded-lg hover:bg-gray-500 transition"
        >
          Back
        </button>

        <button
          type="submit"
          className="w-1/2 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Next
        </button>
      </div>
    </form>
  )
}
