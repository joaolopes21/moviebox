import { Module } from '@nestjs/common';
import { OpinionsController } from './opinions.controller';
import { OpinionsService } from './opinions.service';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [OpinionsController],
  providers: [OpinionsService],
})
export class OpinionsModule {}
