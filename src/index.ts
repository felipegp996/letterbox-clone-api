import { Elysia } from 'elysia'
import { authRoutes } from './routes/auth'
import { userRoutes } from './routes/user'

const app = new Elysia()
  .use(authRoutes) // Rotas /auth/login e /auth/registro
  .use(userRoutes) // Rotas /user/boletim e /user/perfil (protegidas)
  .listen(3000)

console.log('✅ Sistema modular rodando com sucesso!')