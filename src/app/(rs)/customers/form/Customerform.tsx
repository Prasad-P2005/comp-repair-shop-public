"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Form } from "@/components/ui/form"
import { Button } from "@/components/ui/button"

import { insertCustomerSchema, type insertCustomerSchemaType, type selectCustomerSchemaType } from "@/zod-schemas/customer"

import { useAction } from "next-safe-action/hooks"
import { saveCustomerAction } from "@/lib/actions/saveCustomerAction"
import { toast } from 'sonner'
import { LoaderCircle } from "lucide-react"
import { DisplayServerActionResponse } from "@/components/DisplayServerActionResponse"

import { useSearchParams } from "next/navigation"
import { useEffect } from "react"

import { StateArray } from "@/constants/StateArray"
import { InputWithLabel } from "@/components/inputs/InputWithLabel"
import { TextAreaWithLabels } from "@/components/inputs/TextAreaWithLabel"
import { SelectWithLabels } from "@/components/inputs/SelectWithLabel"
import { CheckBoxWithLabel } from "@/components/inputs/CheckBoxWithLabel"
import { uuid } from "zod"

type Props = {
  customer?: selectCustomerSchemaType,
  isManager?: boolean | undefined
}

export default function CustomerForm({ customer, isManager }: Props) {

  const searchParams = useSearchParams()
  const hasCustomerId = searchParams.has("customerId")

  // do something about id later
  const emptyValues: insertCustomerSchemaType = {
    id: '',
    firstName: '',
    lastName: '',
    address1: '',
    address2: '',
    city: '',
    state: '',
    zip: '',
    phone: '',
    email: '',
    notes: '',
    active: true
  }

  const defaultValues: insertCustomerSchemaType = hasCustomerId ? {
    id: customer?.id ?? crypto.randomUUID(),
    firstName: customer?.firstName ?? '',
    lastName: customer?.lastName ?? '',
    address1: customer?.address1 ?? '',
    address2: customer?.address2 ?? '',
    city: customer?.city ?? '',
    state: customer?.state ?? '',
    zip: customer?.zip ?? '',
    phone: customer?.phone ?? '',
    email: customer?.email ?? '',
    notes: customer?.notes ?? '',
    active: customer?.active ?? true
  } : emptyValues

  const form = useForm<insertCustomerSchemaType>({
    mode: 'onBlur',
    resolver: zodResolver(insertCustomerSchema),
    defaultValues
  })

  useEffect(() => {
    form.reset(hasCustomerId ? defaultValues : emptyValues)
  }, [searchParams.get("customerId")]) // eslint-disable-line react-hooks/exhaustive-deps

  const {
    execute: executeSave,
    result: saveResult,
    isPending: isSaving,
    reset: resetSaveAction
  } = useAction(saveCustomerAction, {
    onSuccess({ data }) {
      if (data?.message) {
        toast.success("Success !", { description: data.message })
      }
    },
    onError({ error }) {
      toast.error("Error !", { description: "Save Failed" })
    }
  })

  async function submitForm(data: insertCustomerSchemaType) {
    executeSave(data)
  }

  return (
    <div className="flex flex-col gap-1 sm:px-8">
      <DisplayServerActionResponse result={saveResult} />
      <div>
        <h2 className="text-2xl font-bold">
          {customer?.id ? "Edit" : "New"} Customer {customer?.id ? `#${customer?.id}` : "Form"}
        </h2>
      </div>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(submitForm)}
          className="flex flex-col md:flex-row gap-4 md:gap-8"
        >
          <div className="flex flex-col gap-4 w-full max-w-xs">
            <InputWithLabel<insertCustomerSchemaType>
              fieldTitle="First Name"
              nameInSchema="firstName"
            />

            <InputWithLabel<insertCustomerSchemaType>
              fieldTitle="Last Name"
              nameInSchema="lastName"
            />

            <InputWithLabel<insertCustomerSchemaType>
              fieldTitle="Address1 Name"
              nameInSchema="address1"
            />

            <InputWithLabel<insertCustomerSchemaType>
              fieldTitle="Address2 Name"
              nameInSchema="address2"
            />

            <InputWithLabel<insertCustomerSchemaType>
              fieldTitle="City"
              nameInSchema="city"
            />

            <SelectWithLabels<insertCustomerSchemaType>
              fieldTitle="State"
              nameInSchema="state"
              data={StateArray}
            />

          </div>

          <div className="flex flex-col gap-4 w-full max-w-xs">

            <InputWithLabel<insertCustomerSchemaType>
              fieldTitle="Zip Code"
              nameInSchema="zip"
            />

            <InputWithLabel<insertCustomerSchemaType>
              fieldTitle="Email"
              nameInSchema="email"
            />

            <InputWithLabel<insertCustomerSchemaType>
              fieldTitle="Phone"
              nameInSchema="phone"
            />

            <TextAreaWithLabels<insertCustomerSchemaType>
              fieldTitle="Notes"
              nameInSchema="notes"
              className="h-40"
            />

            {isManager && customer?.id ? (

              <CheckBoxWithLabel<insertCustomerSchemaType>
                fieldTitle="Active"
                nameInSchema="active"
                message="Yes"
              />

            ) : null}

            <div className="flex gap-2">
              <Button
                type="submit"
                className="w-3/4"
                variant={"default"}
                title="Save"
                disabled={isSaving}
              >{isSaving ? (
                <>
                  <LoaderCircle className="animate-spin" />Saving
                </>
              ) : "Save"}</Button>
              <Button
                type="button"
                variant={"destructive"}
                title="Reset"
                onClick={() => {
                  form.reset(defaultValues)
                  resetSaveAction()
                }}
              >Reset</Button>
            </div>
          </div>
        </form>
      </Form>
    </div>
  )
}