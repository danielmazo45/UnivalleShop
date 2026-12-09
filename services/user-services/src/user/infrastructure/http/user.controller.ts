import { BadRequestException, Body, ConflictException, Controller, Post, UnauthorizedException } from '@nestjs/common';
import { CreateUserUseCase } from '../../application/use-cases/create-user.use-case.js';
import { LoginUserUseCase } from '../../application/use-cases/login-user.use-case.js';
import { InvalidUserError } from '../../domain/errors/invalid-user.error.js';

interface PublicUser { id?: string; name: string; email: string; createdAt?: Date; }
@Controller('users')
export class UserController {
  constructor(private readonly createUserUseCase: CreateUserUseCase,
              private readonly loginUserUseCase: LoginUserUseCase) {}

  @Post('login')
  async login(@Body() body: unknown): Promise<PublicUser> {
    if (!body || typeof body !== 'object' || Array.isArray(body)) throw new BadRequestException('JSON invalido');
    const payload = body as Record<string, unknown>;
    const email = typeof payload.email === 'string' ? payload.email.trim().toLowerCase() : '';
    const password = typeof payload.password === 'string' ? payload.password : '';
    if (!email || !password) throw new BadRequestException('Correo y contraseña son obligatorios');
    const user = await this.loginUserUseCase.execute(email, password);
    if (!user) throw new UnauthorizedException('Correo o contraseña incorrectos');
    return { id: user.id, name: user.name, email: user.email, createdAt: user.createdAt };
  }

  @Post()
  async create(@Body() body: unknown): Promise<PublicUser> {
    if (!body || typeof body !== 'object' || Array.isArray(body)) throw new BadRequestException('JSON invalido');
    const payload = body as Record<string, unknown>;
    try {
      const user = await this.createUserUseCase.execute({
        name: payload.name as string,
        email: payload.email as string,
        password: payload.password as string,
      });
      return { id: user.id, name: user.name, email: user.email, createdAt: user.createdAt };
    } catch (error: unknown) {
      if (error instanceof InvalidUserError) throw new BadRequestException(error.message);
      if (typeof error === 'object' && error !== null && 'code' in error && error.code === 11000)
        throw new ConflictException('Este correo ya esta registrado');
      throw error;
    }
  }
}
