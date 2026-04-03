import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UpsertOpinionDto } from './dto/upsert-opinion.dto';

@Injectable()
export class OpinionsService {
  constructor(private prisma: PrismaService) {}

  async getOpinion(userId: number, movieId: number) {
    return this.prisma.opinion.findUnique({
      where: { userId_movieId: { userId, movieId } },
    });
  }

  async upsertOpinion(userId: number, movieId: number, dto: UpsertOpinionDto) {
    return this.prisma.opinion.upsert({
      where: { userId_movieId: { userId, movieId } },
      create: { userId, movieId, text: dto.text },
      update: { text: dto.text },
    });
  }
}
