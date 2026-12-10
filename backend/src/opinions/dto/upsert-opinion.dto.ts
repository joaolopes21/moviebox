import { IsString, IsNotEmpty } from 'class-validator';

export class UpsertOpinionDto {
  @IsString()
  @IsNotEmpty()
  text: string;
}
