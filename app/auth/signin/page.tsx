import { getProviders } from "next-auth/react"
import { SignInButton } from "@/components/signin-button"

export default async function SignIn() {
  const providers = await getProviders()

  return (
    <div className="flex min-h-screen flex-col items-center justify-center">
      <div className="w-full max-w-sm space-y-4 rounded-lg bg-white p-6 shadow-md">
        <h2 className="text-center text-2xl font-bold text-gray-900">Sign in to your account</h2>
        {providers &&
          Object.values(providers).map((provider) => (
            <SignInButton
              key={provider.id}
              providerId={provider.id}
              providerName={provider.name}
            />
          ))}
      </div>
    </div>
  )
}