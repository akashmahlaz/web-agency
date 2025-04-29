"use client"

import { useState } from "react"
import Script from "next/script"
import { useRouter } from "next/navigation"
import { CreditCard, Lock } from "lucide-react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { useToast } from "@/hooks/use-toast"
import { GooglePayButton } from "@/components/google-pay-button"

interface PaymentFormProps {
  projectId: string
  projectName: string
  amount: number
  discount?: number
  tax?: number
}

export function PaymentForm({ projectId, projectName, amount, discount = 0, tax = 0 }: PaymentFormProps) {
  const [paymentMethod, setPaymentMethod] = useState("gpay")
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const { toast } = useToast()

  const subtotal = amount
  const discountAmount = (subtotal * discount) / 100
  const taxAmount = ((subtotal - discountAmount) * tax) / 100
  const total = subtotal - discountAmount + taxAmount

  const handlePaymentSuccess = (data: any) => {
    router.push(`/dashboard/projects/${projectId}?payment=success`)
    router.refresh()
  }

  const handlePaymentError = (error: any) => {
    console.error("Payment error:", error)
  }

  return (
    <>
      <Script src="https://pay.google.com/gp/p/js/pay.js" strategy="lazyOnload" />

      <Card>
        <CardHeader>
          <CardTitle>Payment Method</CardTitle>
          <CardDescription>Select your preferred payment method.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <RadioGroup defaultValue={paymentMethod} onValueChange={setPaymentMethod}>
            <div className="flex items-center space-x-2 rounded-md border p-4">
              <RadioGroupItem value="gpay" id="gpay" />
              <Label htmlFor="gpay" className="flex flex-1 items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="rounded-md bg-primary/10 p-1">
                    <CreditCard className="h-4 w-4 text-primary" />
                  </div>
                  <span>Google Pay</span>
                </div>
                <img src="/placeholder.svg?height=30&width=80" alt="Google Pay" className="h-8" />
              </Label>
            </div>
          </RadioGroup>

          <div className="rounded-md bg-primary/10 p-3 text-sm">
            <div className="flex items-center gap-2">
              <Lock className="h-4 w-4 text-primary" />
              <span className="font-medium text-primary">Secure Payment</span>
            </div>
            <p className="mt-1 text-muted-foreground">Your payment information is encrypted and secure.</p>
          </div>
        </CardContent>
        <CardFooter className="flex justify-between">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal:</span>
              <span className="font-medium">₹{subtotal.toLocaleString()}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Discount ({discount}%):</span>
                <span className="font-medium text-green-600">-₹{discountAmount.toLocaleString()}</span>
              </div>
            )}
            {tax > 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">GST ({tax}%):</span>
                <span className="font-medium">₹{taxAmount.toLocaleString()}</span>
              </div>
            )}
            <Separator />
            <div className="flex justify-between">
              <span className="font-medium">Total:</span>
              <span className="text-xl font-bold">₹{total.toLocaleString()}</span>
            </div>
          </div>
          <GooglePayButton
            amount={total}
            projectId={projectId}
            description={`Payment for ${projectName}`}
            onSuccess={handlePaymentSuccess}
            onError={handlePaymentError}
          />
        </CardFooter>
      </Card>
    </>
  )
}
