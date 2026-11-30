const { PrismaClient } = require('@prisma/client');
const { registerUser, authenticateUser } = require('./auth');

const prisma = new PrismaClient();

async function runSecurityAudit() {
  await prisma.user.deleteMany({
    where: { email: 'mariana@sec.org' }
  });

  const registered = await registerUser(
    'Mariana Oliveira',
    'mariana@sec.org',
    'MarianaSenha123!'
  );
  console.log('Usuário cadastrado:', registered);

  const rawRecords = await prisma.$queryRaw`
    SELECT email, password FROM User WHERE email = 'mariana@sec.org'
  `;
  const hash = rawRecords[0].password;

  console.log('\nHash no banco:', rawRecords[0]);
  console.log('Prefixo bcrypt:', hash.startsWith('$2b$'));
  console.log('Tamanho do hash:', hash.length);

  const authSuccess = await authenticateUser('mariana@sec.org', 'MarianaSenha123!');
  console.log('\nLogin realizado:', authSuccess.email);

  try {
    await authenticateUser('mariana@sec.org', 'SenhaErrada999');
  } catch (error) {
    console.log('Senha incorreta:', error.message);
  }

  try {
    await authenticateUser('naoexiste@sec.org', 'MarianaSenha123!');
  } catch (error) {
    console.log('Usuário inexistente:', error.message);
  }
}

runSecurityAudit()
  .catch((err) => console.error('Erro:', err))
  .finally(async () => await prisma.$disconnect());