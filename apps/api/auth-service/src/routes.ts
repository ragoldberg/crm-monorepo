import { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import { loginSchema } from '@crm/types';

export async function authRoutes(fastify: FastifyInstance) {
  // Rota de teste operacional de integridade do servidor
  fastify.get('/auth/health', async (request, reply) => {
    return { service: 'auth-service', status: 'OK', timestamp: new Date().toISOString() };
  });

  // Rota de Autenticação utilizando o contrato compartilhado @crm/types
  fastify.post('/auth/login', async (request: FastifyRequest, reply: FastifyReply) => {
    // Validação em tempo de execução usando o schema Zod do monorepo
    const parseResult = loginSchema.safeParse(request.body);

    if (!parseResult.success) {
      // Retorna erro estruturado amigável mapeando as falhas capturadas
      return reply.status(400).send({
        error: 'Payload inválido enviado ao microsserviço de autenticação',
        details: parseResult.error.format()
      });
    }

    const { email, password } = parseResult.data;

    // Simulação temporária de verificação de credenciais antes do banco de dados estar conectado
    if (email === 'admin@estabelecimento.com' && password === '123456') {
      return reply.status(200).send({
        message: 'Autenticação executada com sucesso via Microserviço!',
        user: {
          id: 'usr_1010',
          email,
          role: 'ADMIN',
          tenantId: 'tenant_main_01'
        },
        token: 'mocked_jwt_token_from_auth_service'
      });
    }

    return reply.status(401).send({ message: 'Credenciais incorretas.' });
  });
}