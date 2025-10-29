"use client"

import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"

const schema = z.object({
  fullName: z.string().min(2, { message: "Full name is required" }),
  age: z
    .number()
    .min(18, { message: "You must be at least 18" })
    .refine((val) => !isNaN(val), { message: "Age must be a number" }),
  maritalStatus: z.string().nonempty({ message: "Please select your marital status" }),
})

export type Step1Data = z.infer<typeof schema>

type Props = {
  onNext: (data: Step1Data) => void
}

export default function Step1BasicInfo({ onNext }: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Step1Data>({
    resolver: zodResolver(schema),
  })

  const onSubmit = (data: Step1Data) => {
    onNext(data) // send data to parent wizard
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-md mx-auto bg-white p-6 rounded-2xl shadow-md space-y-4 text-gray-500"
    >
      <h2 className="text-2xl font-semibold text-center mb-4">Step 1: Basic Information</h2>

      <div>
        <label className="block text-sm font-medium mb-1">Full Name</label>
        <input
          type="text"
          {...register("fullName")}
          className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {errors.fullName && (
          <p className="text-red-500 text-sm mt-1">{errors.fullName.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Age</label>
        <input
          type="number"
          {...register("age", { valueAsNumber: true })}
          className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {errors.age && <p className="text-red-500 text-sm mt-1">{errors.age.message}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Marital Status</label>
        <select
          {...register("maritalStatus")}
          className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Select...</option>
          <option value="single">Single</option>
          <option value="married">Married</option>
          <option value="widowed">Widowed</option>
          <option value="divorced">Divorced</option>
        </select>
        {errors.maritalStatus && (
          <p className="text-red-500 text-sm mt-1">{errors.maritalStatus.message}</p>
        )}
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
      >
        Next
      </button>
    </form>
  )
}
