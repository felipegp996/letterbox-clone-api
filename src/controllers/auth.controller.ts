import {db} from "../lib/db"

// Função para buscar nossos dados (ajudante interno)
const getDb = async () => {
  const file = Bun.file("db.json")
  return await file.json()
}

// 1. Lógica de Registro
export const registro = async ({ body, set }: any) => {
  try {
    const query = db.query(`
      INSERT INTO users (email, password, role) 
      VALUES (?, ?, ?)
    `);

    const senhaHash = await Bun.password.hash(body.password)

    query.run(body.email, senhaHash, body.role ? 'admin' : 'student');

    return { message: 'Usuário criado no banco real!' };
  } catch (e) {
    set.status = 400;
    return { error: 'Talvez esse email já exista.' };
  }
}

// 2. Lógica de Login
export const login = async ({ jwt, body, set }: any) => {
  // Buscamos apenas o usuário que precisamos
  const user = db.query("SELECT * FROM users WHERE email = ?")
                 .get(body.email) as any

  if (!user) {
    set.status = 401;
    return { error: 'E-mail ou senha incorretos' }
  }

  const senhaValida = await Bun.password.verify(body.password, user.password)

  if (!senhaValida) {
    set.status = 401;
    return { error: 'E-mail ou senha incorretos' }
  }

  const token = await jwt.sign({
    userId: user.id,
    role: user.role
  });

  return { token };
}

// 3. Lógica de Exclusão de Conta
// No controller, agora recebemos o 'user' que veio do Token
export const excluirConta = async ({ user, set }: any) => {
  if(user.role !== 'admin') {
    set.status = 403
    return { error: 'Apenas administradores podem excluir contas!' }
  }
  
  const db = await getDb()

  try{
    const deleted = db.run("DELETE FROM users WHERE id = ?", user.userId)
    if (deleted === 0) {
      set.status = 404
      return { error: 'Usuário não encontrado no sistema!' }
    }
    return {message: `O usuário com ID ${user.userId} foi excluído com sucesso!`}
  } catch(e){
    set.status = 500
    return { error: 'Erro ao excluir o usuário.' }
  }
}

// 4. Promover usuários a Admin
export const promoverAdmin = async ({ user, body, set }: any) => {
  if (user.role !== 'admin') {
    set.status = 403;
    return { error: 'Acesso negado.' };
  }

  try {
    // 2. Executamos a atualização diretamente no banco
    // UPDATE [tabela] SET [coluna] = [valor] WHERE [condição]
    const resultado = db.run(
      "UPDATE users SET role = 'admin' WHERE id = ? AND role != 'admin'",
      [body.id]
    );

    // O 'changes' indica quantas linhas foram afetadas
    if (resultado.changes === 0) {
      set.status = 404;
      return { error: 'Usuário não encontrado ou já é administrador.' };
    }

    return { success: true, message: 'Usuário promovido com sucesso!' };

  } catch (e) {
    set.status = 500;
    return { error: 'Erro ao atualizar banco de dados.' };
  }
}