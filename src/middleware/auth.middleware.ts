// src/middlewares/auth.middleware.ts
import { Elysia } from 'elysia'
import { jwt } from '@elysiajs/jwt'

export const authMiddleware = (app: Elysia) => 
  app
    .use(
      jwt({
        name: 'jwt',
        secret: process.env.JWT_SECRET!
      })
    )
    .derive({ as: 'global' }, async ({ jwt, headers, set }) => {
      const authHeader = headers['authorization']
      const token = authHeader?.split(' ')[1]

      if (!token) {
        set.status = 401
        return { user: null }
      }

      const payload = await jwt.verify(token)

      if (!payload) {
        set.status = 401
        return { user: null }
      }

      // Tipamos o retorno para que o TS saiba o que é o 'user'
      return {
        user: payload as { userId: number, role: string }
      }
    })