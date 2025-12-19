import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Booking } from './booking.entity';
import { CreateBookingDto } from './dto/create-booking.dto';

@Injectable()
export class BookingsService {
  constructor(
    @InjectRepository(Booking)
    private bookingRepository: Repository<Booking>,
  ) {}

  async create(dto: CreateBookingDto): Promise<Booking> {
    const checkIn = new Date(dto.checkInDate);
    const checkOut = new Date(dto.checkOutDate);

    // ❌ contrôle de saisie
    if (checkIn >= checkOut) {
      throw new BadRequestException(
        'checkInDate doit être inférieur à checkOutDate',
      );
    }

    // 🧮 calcul total nuits
    const totalNights =
      (checkOut.getTime() - checkIn.getTime()) /
      (1000 * 60 * 60 * 24);

    // 🏷️ long séjour
    const isLongStay = totalNights > 14;

    // 💰 prix total
    let totalPrice = totalNights * dto.pricePerNight;

    // 🔻 réduction 12%
    if (isLongStay) {
      totalPrice = totalPrice * 0.88;
    }

    const booking = this.bookingRepository.create({
      ...dto,
      totalNights,
      totalPrice,
      isLongStay,
    });

    return this.bookingRepository.save(booking);
  }

  findAll() {
    return this.bookingRepository.find();
  }

  findById(id: string) {
    return this.bookingRepository.findOneBy({
      _id: id as any,
    });
  }

  delete(id: string) {
    return this.bookingRepository.delete(id);
  }
}
