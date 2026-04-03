import { Controller, Get, Put, Param, Body, ParseIntPipe } from '@nestjs/common';
import { OpinionsService } from './opinions.service';
import { UpsertOpinionDto } from './dto/upsert-opinion.dto';

@Controller('opinions')
export class OpinionsController {
  constructor(private opinionsService: OpinionsService) {}

  @Get(':userId/:movieId')
  async getOpinion(
    @Param('userId', ParseIntPipe) userId: number,
    @Param('movieId', ParseIntPipe) movieId: number,
  ) {
    return this.opinionsService.getOpinion(userId, movieId);
  }

  @Put(':userId/:movieId')
  async upsertOpinion(
    @Param('userId', ParseIntPipe) userId: number,
    @Param('movieId', ParseIntPipe) movieId: number,
    @Body() dto: UpsertOpinionDto,
  ) {
    return this.opinionsService.upsertOpinion(userId, movieId, dto);
  }
}
