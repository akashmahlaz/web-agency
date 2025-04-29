"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"

interface GooglePayButtonProps {
  amount: number
  projectId: string
  description: string
  onSuccess?: (data: any) => void
  onError?: (error: any) => void
}

export function GooglePayButton({ amount, projectId, description, onSuccess, onError }: GooglePayButtonProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [isGooglePayAvailable, setIsGooglePayAvailable] = useState(false)
  const [paymentSession, setPaymentSession] = useState<any>(null)
  const { toast } = useToast()

  // Initialize Google Pay
  useEffect(() => {
    const checkGooglePayAvailability = async () => {
      try {
        if (window.google && window.google.payments && window.google.payments.api) {
          const client = new window.google.payments.api.PaymentsClient({
            environment: process.env.NODE_ENV === "production" ? "PRODUCTION" : "TEST",
          })

          const isReadyToPay = await client.isReadyToPay({
            apiVersion: 2,
            apiVersionMinor: 0,
            allowedPaymentMethods: [
              {
                type: "CARD",
                parameters: {
                  allowedAuthMethods: ["PAN_ONLY", "CRYPTOGRAM_3DS"],
                  allowedCardNetworks: ["AMEX", "DISCOVER", "JCB", "MASTERCARD", "VISA"],
                },
              },
            ],
          })

          setIsGooglePayAvailable(isReadyToPay.result)
        } else {
          setIsGooglePayAvailable(false)
        }
      } catch (error) {
        console.error("Google Pay availability check error:", error)
        setIsGooglePayAvailable(false)
      }
    }

    checkGooglePayAvailability()
  }, [])

  // Create payment session
  const createPaymentSession = async () => {
    try {
      setIsLoading(true)

      const response = await fetch("/api/payments/create-session", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          projectId,
          amount,
          description,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to create payment session")
      }

      const data = await response.json()
      setPaymentSession(data.data)
      return data.data
    } catch (error) {
      console.error("Create payment session error:", error)
      toast({
        title: "Error",
        description: "Failed to create payment session. Please try again.",
        variant: "destructive",
      })
      if (onError) onError(error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  // Process payment
  const processPayment = async (paymentToken: string, session: any) => {
    try {
      setIsLoading(true)

      const response = await fetch("/api/payments/process", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          paymentToken,
          transactionId: session.transactionId,
          amount: session.amount,
          projectId,
          metadata: session.metadata,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to process payment")
      }

      const data = await response.json()

      toast({
        title: "Payment Successful",
        description: `Your payment of ₹${amount.toLocaleString("en-IN")} has been processed successfully.`,
      })

      if (onSuccess) onSuccess(data.data)
      return data.data
    } catch (error) {
      console.error("Process payment error:", error)
      toast({
        title: "Payment Failed",
        description: "Failed to process payment. Please try again.",
        variant: "destructive",
      })
      if (onError) onError(error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  // Handle Google Pay button click
  const handleGooglePayClick = async () => {
    try {
      if (!isGooglePayAvailable) {
        toast({
          title: "Google Pay Not Available",
          description: "Google Pay is not available on this device or browser.",
          variant: "destructive",
        })
        return
      }

      // Create payment session
      const session = paymentSession || (await createPaymentSession())

      // Initialize Google Pay client
      const client = new window.google.payments.api.PaymentsClient({
        environment: session.environment,
      })

      // Create payment data request
      const paymentDataRequest = {
        apiVersion: 2,
        apiVersionMinor: 0,
        merchantInfo: {
          merchantId: session.merchantId,
          merchantName: session.merchantName,
        },
        allowedPaymentMethods: [
          {
            type: "CARD",
            parameters: {
              allowedAuthMethods: ["PAN_ONLY", "CRYPTOGRAM_3DS"],
              allowedCardNetworks: ["AMEX", "DISCOVER", "JCB", "MASTERCARD", "VISA"],
              billingAddressRequired: true,
              billingAddressParameters: {
                format: "FULL",
                phoneNumberRequired: true,
              },
            },
            tokenizationSpecification: {
              type: "PAYMENT_GATEWAY",
              parameters: {
                gateway: "example",
                gatewayMerchantId: session.merchantId,
              },
            },
          },
        ],
        transactionInfo: {
          totalPriceStatus: "FINAL",
          totalPrice: session.amount.toString(),
          currencyCode: "INR",
          countryCode: "IN",
        },
      }

      // Load payment data
      const paymentData = await client.loadPaymentData(paymentDataRequest)

      // Process payment
      await processPayment(paymentData.paymentMethodData.tokenizationData.token, session)
    } catch (error) {
      console.error("Google Pay error:", error)

      // Check if error is user cancellation
      if (error.statusCode === "CANCELED") {
        toast({
          title: "Payment Cancelled",
          description: "You cancelled the payment process.",
        })
      } else {
        toast({
          title: "Payment Error",
          description: "An error occurred during payment. Please try again.",
          variant: "destructive",
        })
      }

      if (onError) onError(error)
    }
  }

  return (
    <Button
      onClick={handleGooglePayClick}
      disabled={isLoading || !isGooglePayAvailable}
      className="w-full bg-black text-white hover:bg-gray-800"
    >
      {isLoading ? (
        "Processing..."
      ) : (
        <div className="flex items-center justify-center">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="mr-2"
          >
            <path
              d="M22.5 12C22.5 7.52 18.98 4 14.5 4H9.5C5.02 4 1.5 7.52 1.5 12C1.5 16.48 5.02 20 9.5 20H14.5C18.98 20 22.5 16.48 22.5 12Z"
              fill="white"
            />
            <path
              d="M14.5 9.5L16.5 12L14.5 14.5"
              stroke="black"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M9.5 9.5L7.5 12L9.5 14.5"
              stroke="black"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path d="M12 8L12 16" stroke="black" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Pay with Google Pay
        </div>
      )}
    </Button>
  )
}
