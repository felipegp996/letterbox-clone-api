// src/routes/user.ts
import { Elysia } from 'elysia'
import { authMiddleware } from '../middleware/auth.middleware'

// Ao usar o middleware como uma função ou plugin direto, 
// o Elysia consegue "ler" o que o derive adicionou.
export const userRoutes = new Elysia({ prefix: '/user' })
  .use(authMiddleware) 
  .get('/perfil', ({ user }) => {
    // Agora o TS deve parar de reclamar porque o .use() trouxe o tipo do 'user'
    return {
      message: "Acesso autorizado!",
      dados_do_token: user
    }
  })