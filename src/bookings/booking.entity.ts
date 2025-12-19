
import { Entity, ObjectIdColumn, Column } from 'typeorm';
import { ObjectId } from 'mongodb';

@Entity()
export class Booking {

  @ObjectIdColumn()
  _id: ObjectId;

  @Column()
  checkInDate: Date;

  @Column()
  checkOutDate: Date;

  @Column()
  pricePerNight: number;

   @Column()
  totalNights: number;

  @Column()
  totalPrice: number;

  @Column()
  isLongStay: boolean;
}