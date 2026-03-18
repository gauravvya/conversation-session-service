import { IsString, IsObject, IsDateString } from 'class-validator';

export class CreateEventDto {

  @IsString()
  eventId: string;

  @IsString()
  type: string;

  @IsObject()
  payload: object;

  @IsDateString()
  timestamp: Date;
}