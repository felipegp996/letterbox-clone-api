// src/routes/user.ts
import { Elysia } from 'elysia'
import { authMiddleware } from '../middleware/auth.middleware'
import {promoverAdmin, excluirConta} from "../controllers/auth.controller"

// Ao usar o middleware como uma função ou plugin direto, 
// o Elysia consegue "ler" o que o derive adicionou.
export const userRoutes = new Elysia({ prefix: '/admin' })
  .use(authMiddleware)
  .post('/delete', excluirConta)
  .post('/promote', promoverAdmin)