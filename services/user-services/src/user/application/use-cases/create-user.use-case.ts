import { User } from '../../domain/entities/user.entity.js';
import { UserRepository } from '../../domain/port/repositories/user.repository.js';
import { InstitutionalEmail } from '../../domain/value-objects/institutional-email.js';
import { InvalidUserError } from '../../domain/errors/invalid-user.error.js';

export interface CreateUserInput { name: string; email: string; password: string; }

// Caso de uso independiente de NestJS, HTTP y MongoDB.
export class CreateUserUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(input: CreateUserInput): Promise<User> {
    if (!input || typeof input.name !== 'string' || typeof input.password !== 'string') {
      throw new InvalidUserError('Nombre y contraseña son obligatorios');
    }
    const name = input.name.trim();
    if (name.length < 2 || name.length > 100) {
      throw new InvalidUserError('El nombre debe tener entre 2 y 100 caracteres');
    }
    if (input.password.length < 8 || input.password.length > 128) {
      throw new InvalidUserError('La contraseña debe tener entre 8 y 128 caracteres');
    }
    let email: string;
    try { email = new InstitutionalEmail(input.email).value; }
    catch (error) { throw new InvalidUserError((error as Error).message); }
    return this.userRepository.SaveUser(new User(name, email, input.password));
  }
}
