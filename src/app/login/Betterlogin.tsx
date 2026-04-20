"use client"

import { useState } from "react"
import { signinAction } from "../../lib/actions/saveCustomerSigninAction"
import { signupAction } from "../../lib/actions/saveCustomerSignupAction"

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { LoaderCircle } from "lucide-react"

export default function CustomerSignupForm() {
  const [openDialog, setOpenDialog] = useState(false)
  const [message, setMessage] = useState("")
  const [singinmessage, setSigninMessage] = useState("")
  const [isSigningIn, setIsSigningIn] = useState(false)
  const [isSigningUp, setIsSigningUp] = useState(false)

  async function handelSignUp(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsSigningUp(true)
    setMessage("")
    try {
      const formData = new FormData(e.currentTarget)
      const result = await signupAction(formData)
      if (result) setMessage(result)
    } finally {
      setIsSigningUp(false)
    }
  }

  async function handelSignIn(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsSigningIn(true)
    setSigninMessage("")
    try {
      const formData = new FormData(e.currentTarget)
      const result = await signinAction(formData)
      if (result) setSigninMessage(result)
    } catch (error: any) {
      setSigninMessage(error.message)
    } finally {
      setIsSigningIn(false)
    }
  }

  return (
    <div className="flex flex-col min-h-[80vh] items-center justify-center px-4">

      {/* SIGNUP DIALOG */}

      <Dialog open={openDialog} onOpenChange={setOpenDialog}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Create Account</DialogTitle>
            <DialogDescription>
              Enter your details below to register.
              <br />
              {message}
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handelSignUp} className="space-y-4">

            {/* NAME */}

            <div className="grid grid-cols-2 gap-3">
              <Input placeholder="First Name" name="firstName" required disabled={isSigningUp} />
              <Input placeholder="Last Name" name="lastName" required disabled={isSigningUp} />
            </div>

            {/* CONTACT */}

            <Input
              placeholder="Email Address"
              name="email"
              type="email"
              required
              disabled={isSigningUp}
            />

            <Input
              placeholder="Password"
              name="password"
              type="password"
              required
              disabled={isSigningUp}
            />

            <Input
              placeholder="Phone Number"
              name="phone"
              required
              disabled={isSigningUp}
            />

            {/* ADDRESS */}

            <Input placeholder="Address Line 1" name="address1" required disabled={isSigningUp} />

            <Input
              placeholder="Address Line 2 (Optional)"
              name="address2"
              disabled={isSigningUp}
            />

            {/* LOCATION */}

            <div className="grid grid-cols-3 gap-3">
              <Input placeholder="City" name="city" required disabled={isSigningUp} />
              <Input placeholder="State" name="state" required disabled={isSigningUp} />
              <Input placeholder="Zip Code" name="zip" required disabled={isSigningUp} />
            </div>

            <DialogFooter className="mt-4">
              <DialogClose asChild>
                <Button variant="outline" disabled={isSigningUp}>
                  Cancel
                </Button>
              </DialogClose>

              <Button type="submit" disabled={isSigningUp}>
                {isSigningUp ? (
                  <>
                    <LoaderCircle className="animate-spin" />
                    Creating...
                  </>
                ) : "Create Account"}
              </Button>
            </DialogFooter>

          </form>
        </DialogContent>
      </Dialog>

      {/* SIGNIN CARD */}

      <form
        onSubmit={handelSignIn}
        className="w-full max-w-md space-y-5 rounded-2xl border p-6 shadow-sm"
      >
        <div className="space-y-1 text-center">
          <h2 className="text-2xl font-semibold">
            Sign In
          </h2>

          <p className="text-muted-foreground text-sm">
            Enter your credentials to continue
          </p>
          {singinmessage ? <p className="text-sm text-destructive">
            {singinmessage}
          </p> : <></>}
        </div>

        {/* EMAIL */}

        <div className="space-y-2">
          <Label>Email</Label>

          <Input
            type="email"
            placeholder="Enter your email"
            name="email"
            required
            disabled={isSigningIn}
          />
        </div>

        {/* PASSWORD */}

        <div className="space-y-2">
          <Label>Password</Label>

          <Input
            type="password"
            placeholder="Enter your password"
            name="password"
            required
            disabled={isSigningIn}
          />
        </div>

        <Button className="w-full" type="submit" disabled={isSigningIn}>
          {isSigningIn ? (
            <>
              <LoaderCircle className="animate-spin" />
              Signing In...
            </>
          ) : "Sign In"}
        </Button>
      </form>

      {/* SIGNUP LINK */}

      <p className="text-center text-sm text-muted-foreground mt-5">
        Don't have an account?{" "}
        <span
          className="cursor-pointer font-medium text-primary hover:underline"
          onClick={() => setOpenDialog(true)}
        >
          Sign Up
        </span>
      </p>

    </div>
  )
}
