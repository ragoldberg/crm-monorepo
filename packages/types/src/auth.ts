import { z } from 'zod';

// Schema de validação para o payload de login recebido e enviado
export const loginSchema = z.object({
  email: z.string().email({ message: "Insira um endereço de e-mail estruturalmente válido." }),
  password: z.string().min(6, { message: "A senha deve conter no mínimo 6 caracteres de extensão." })
});

// Tipo gerado a partir do schema Zod para uso em requisições
export type LoginInput = z.infer<typeof loginSchema>;

// Definição dos níveis hierárquicos de acesso (RBAC) do CRM
export type UserRole = 'ADMIN' | 'MANAGER' | 'ATTENDANT';

// Interface do payload decodificado do Token JWT de Sessão
export interface UserPayload {
  id: string;
  email: string;
  role: UserRole;
  tenantId: string;
}