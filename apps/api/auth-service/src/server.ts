import Fastify from 'fastify';
import cors from '@fastify/cors';
import { authRoutes } from './routes';

const server = Fastify({
  logger: true // Ativa os logs estruturados no terminal para auditoria de requisições
});

async function run() {
  // Configuração preventiva de liberação Cross-Origin (CORS)
  await server.register(cors, {
    origin: '*' // Permite chamadas de qualquer origem durante o ambiente de dev
  });

  // Registro da árvore de rotas estruturadas
  await server.register(authRoutes);

  try {
    // Escuta na porta 3001 dedicada ao serviço de autenticação
    await server.listen({ port: 3001, host: '0.0.0.0' });
    console.log('🚀 Microsserviço AUTH-SERVICE operando na porta 3001');
  } catch (err) {
    server.log.error(err);
    process.exit(1);
  }
}

run();