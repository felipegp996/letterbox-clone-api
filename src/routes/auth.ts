import { Elysia, t } from 'elysia'
import { login, registro } from '../controllers/auth.controller'

export const authRoutes = new Elysia({ prefix: '/auth' })
  .post('/login', login, {
    body: t.Object({ email: t.String(), password: t.String() })
  })
  .post('/registro', registro, {
    body: t.Object({ email: t.String(), senha: t.String(), isAdmin: t.String() })
  })