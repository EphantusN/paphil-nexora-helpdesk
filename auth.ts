import NextAuth from "next-auth"
import { PrismaAdapter } from "@auth/prisma-adapter"
import { PrismaClient } from "@prisma/client"
import Credentials from "next-auth/providers/credentials"
import bcrypt from "bcryptjs"

const prisma = new PrismaClient()

export const { handlers, signIn, signOut, auth } = NextAuth({
  adapter: PrismaAdapter(prisma),
  session: { strategy: "jwt" },
  
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null
        
        // 1. Find the user in the database
        const user = await prisma.user.findUnique({
          where: { email: credentials.email as string }
        })

        // 2. Check if user exists AND if the scrambled password matches!
        if (user && user.passwordHash) {
          const isPasswordCorrect = await bcrypt.compare(
            credentials.password as string, 
            user.passwordHash // 👈 FIXED THIS LINE
          )
          
          if (isPasswordCorrect) {
            return user
          }
        }
        
        return null
      }
    })
  ],
})