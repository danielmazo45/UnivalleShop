import { describe, expect, it, vi } from 'vitest';
import { CreateUserUseCase } from './create-user.use-case.js';
import { User } from '../../domain/entities/user.entity.js';
import { UserRepository } from '../../domain/port/repositories/user.repository.js';
import { InvalidUserError } from '../../domain/errors/invalid-user.error.js';
import { InstitutionalEmail } from '../../domain/value-objects/institutional-email.js';

describe('CreateUserUseCase (sin NestJS)', () => {
  const save = vi.fn(async (user: User) => user);
  const repository: UserRepository = { SaveUser: save, AuthenticateUser: vi.fn(async () => null) };
  it('guarda correo institucional normalizado', async () => {
    const result = await new CreateUserUseCase(repository).execute({
      name: '  Ana  ', email: '  ANA@univalle.edu.co ', password: 'claveSegura123',
    });
    expect(result.name).toBe('Ana');
    expect(result.email).toBe('ana@univalle.edu.co');
    expect(save).toHaveBeenCalled();
  });
  it('rechaza correos externos', async () => {
    await expect(new CreateUserUseCase(repository).execute({
      name:'Ana', email:'ana@gmail.com', password:'claveSegura123',
    })).rejects.toBeInstanceOf(InvalidUserError);
  });
  it('el objeto de valor compara por su valor', () => {
    expect(new InstitutionalEmail('Ana@univalle.edu.co').equals(
      new InstitutionalEmail('ana@univalle.edu.co'))).toBe(true);
  });
});
