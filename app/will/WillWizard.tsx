"use client"

import { useState, useEffect } from "react"
import Step1BasicInfo from "./components/Step1BasicInfo"
import Step2Beneficiaries from "./components/Step2Beneficiaries"
import Step3Review from "./components/Step3Review"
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

type WizardData = {
  basicInfo: BasicInfo
  beneficiaries: Beneficiary[]
}

export default function WillWizard() {
  const [step, setStep] = useState<number>(1)
  const [data, setData] = useState<WizardData>({
    basicInfo: { fullName: "", age: 0, maritalStatus: "" },
    beneficiaries: [{ name: "", relationship: "" }],
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const goNext = () => setStep((s) => s + 1)
  const goBack = () => setStep((s) => Math.max(1, s - 1))

  // Auto-save progress (optional)
  useEffect(() => {
    const saveProgress = async () => {
      setLoading(true)
      const { error: insertError } = await supabase
        .from("wills_progress")
        .upsert([{ temp_id: 1, data }], { onConflict: "temp_id" })
      if (insertError) console.error("Error saving progress:", insertError.message)
      setLoading(false)
    }

    saveProgress()
  }, [data])

  // Step 1
  const handleStep1Next = (basicInfo: BasicInfo) => {
    setData((prev) => ({ ...prev, basicInfo }))
    goNext()
  }

  // Step 2
  const handleStep2Next = (step2: { beneficiaries: Beneficiary[] }) => {
    setData((prev) => ({ ...prev, beneficiaries: step2.beneficiaries }))
    goNext()
  }

  return (
    <div className="max-w-xl mx-auto bg-white p-8 rounded-2xl shadow-md text-gray-500">
      <h1 className="text-2xl font-semibold text-center mb-6">Will Creation Wizard</h1>

      {step === 1 && <Step1BasicInfo onNext={handleStep1Next} />}
      {step === 2 && <Step2Beneficiaries onNext={handleStep2Next} onBack={goBack} />}
      {step === 3 && (
        <Step3Review
          basicInfo={data.basicInfo}
          beneficiaries={data.beneficiaries}
          onBack={goBack}
        />
      )}

      <div className="text-center text-gray-500 mt-4">Step {step} of 3</div>

      {loading && <p className="text-blue-600 text-center mt-2">Saving progress...</p>}
      {error && <p className="text-red-500 text-center mt-2">{error}</p>}
    </div>
  )
}
