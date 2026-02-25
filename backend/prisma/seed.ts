import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

// LISTA DE PESSOAS AUTORIZADAS
const admins = [
  { email: 'admin@ufc.br', nome: 'Admin Geral' },
  { email: 'coordenador@ufc.br', nome: 'Prof. Coordenador' },
  { email: 'bolsista.lider@ufc.br', nome: 'Bolsista Líder' },
]

// Senha padrão para o primeiro acesso (todos usam essa, depois podem mudar se criarmos rota de trocar senha)
const SENHA_PADRAO = 'pet2025seguro' 

async function main() {
  const hashedPassword = await bcrypt.hash(SENHA_PADRAO, 8)

  console.log('🔒 Iniciando autorização de e-mails...')

  for (const admin of admins) {
    await prisma.user.upsert({
      where: { email: admin.email },
      update: {}, // Se já existe, não faz nada
      create: {
        email: admin.email,
        name: admin.nome,
        password: hashedPassword,
        role: 'ADMIN',
      },
    })
    console.log(`Acesso liberado para: ${admin.email}`)
  }

  console.log(`Senha padrão inicial: ${SENHA_PADRAO}`)
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })