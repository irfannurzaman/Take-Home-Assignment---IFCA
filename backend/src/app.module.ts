import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './presentation/modules/prisma.module';
import { AuthModule } from './presentation/modules/auth.module';
import { ManagementModule } from './presentation/modules/management.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    AuthModule,
    ManagementModule,
  ],
})
export class AppModule { }
