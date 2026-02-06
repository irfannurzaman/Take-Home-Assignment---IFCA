import { Controller, Post, UseGuards } from '@nestjs/common';
import { SeedDataUseCase } from '../../application/use-cases/management/seed-data.use-case';
import { JwtAuthGuard } from '../guards/jwt-auth.guard';

@Controller('management')
@UseGuards(JwtAuthGuard)
export class ManagementController {
    constructor(private readonly seedDataUseCase: SeedDataUseCase) { }

    @Post('seed')
    async seed() {
        return this.seedDataUseCase.execute();
    }
}
