import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { CreateUserUseCase } from './application/use-cases/create-user.use-case.js';
import { LoginUserUseCase } from './application/use-cases/login-user.use-case.js';
import { UserRepository } from './domain/port/repositories/user.repository.js';
import { UserController } from './infrastructure/http/user.controller.js';
import { UserMongoRepositoryAdapter } from './infrastructure/adapter/user-mongo-repository.adapter.js';
import { UserDocument, UserSchema } from './infrastructure/schemas/user.schema.js';

@Module({
  imports: [MongooseModule.forFeature([{ name: UserDocument.name, schema: UserSchema }])],
  controllers: [UserController],
  providers: [
    { provide: UserRepository, useClass: UserMongoRepositoryAdapter },
    { provide: CreateUserUseCase,
      useFactory: (repository: UserRepository) => new CreateUserUseCase(repository),
      inject: [UserRepository] },
    { provide: LoginUserUseCase,
      useFactory: (repository: UserRepository) => new LoginUserUseCase(repository),
      inject: [UserRepository] },
  ],
})
export class UserModule {}
