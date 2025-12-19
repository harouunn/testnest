import { IsDateString, IsNumber } from 'class-validator';

export class CreateBookingDto {

  @IsDateString()
  checkInDate: Date;

  @IsDateString()
  checkOutDate: Date;

  @IsNumber()
  pricePerNight: number;
}
