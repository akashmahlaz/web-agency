"use client"

import { signIn, signOut, useSession } from "next-auth/react"
import { Button } from "./ui/button"
import { Avatar, AvatarImage, AvatarFallback } from "./ui/avatar"

export function AuthStatus() {
  const { data: session, status } = useSession()

  if (status === "loading") {
    return <div>Loading...</div>
  }

  if (status === "unauthenticated") {
    return (
      <Button onClick={() => signIn("google")}>
        Sign in with Google
      </Button>
    )
  }

  return (
    <div className="flex items-center gap-4">
      <Avatar>
        <AvatarImage src={session?.user?.image ?? ""} alt={session?.user?.name ?? "User avatar"} />
        <AvatarFallback>{session?.user?.name?.[0] ?? "U"}</AvatarFallback>
      </Avatar>
      <div>
        <p className="text-sm font-medium">{session?.user?.name}</p>
        <p className="text-xs text-gray-500">{session?.user?.email}</p>
      </div>
      <Button variant="outline" onClick={() => signOut()}>
        Sign out
      </Button>
    </div>
  )
}