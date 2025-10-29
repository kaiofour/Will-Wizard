"use client"

import { useState } from "react"
import { supabase } from "@/lib/supabaseClient"

type BasicInfo = {
  fullName: string
  age: number
  maritalStatus: string
}

type Beneficiary = {
  name: string
  relationship: string
}

export default function Step3Review({
  basicInfo,
  beneficiaries,
  onBack,
}: {
  basicInfo: BasicInfo
  beneficiaries: Beneficiary[]
  onBack: () => void
}) {
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async () => {
    setLoading(true)
    setError(null)

    // Insert into main 'wills' table (no user ID)
    const { error: insertError } = await supabase
      .from("wills")
      .insert([{ ...basicInfo, beneficiaries }])

    if (insertError) {
      setError(insertError.message)
      setLoading(false)
      return
    }

    // Optional: clear progress
    await supabase.from("wills_progress").delete().eq("temp_id", 1)

    setSuccess(true)
    setLoading(false)
  }

  if (success) {
    return (
      <div className="p-4 text-center">
        <h2 className="text-lg font-semibold mb-2">Will Submitted Successfully!</h2>
        <p className="text-green-600">Your will has been saved.</p>
      </div>
    )
  }

  return (
    <div className="p-4">
      <h2 className="text-lg font-medium mb-2">Review & Submit</h2>

      <div className="mb-4">
        <h3 className="font-semibold">Basic Information</h3>
        <p>Full Name: {basicInfo.fullName}</p>
        <p>Age: {basicInfo.age}</p>
        <p>Marital Status: {basicInfo.maritalStatus}</p>
      </div>

      <div className="mb-4">
        <h3 className="font-semibold">Beneficiaries</h3>
        {beneficiaries.map((b, i) => (
          <p key={i}>
            {b.name} ({b.relationship})
          </p>
        ))}
      </div>

      {error && <p className="text-red-500 mb-2">{error}</p>}
      {loading && <p className="text-blue-600 mb-2">Submitting...</p>}

      <div className="flex gap-2 mt-4">
        <button onClick={onBack} className="px-4 py-2 bg-gray-400 text-white rounded">
          Back
        </button>
        <button
          onClick={handleSubmit}
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
        >
          Submit
        </button>
      </div>
    </div>
  )
}
