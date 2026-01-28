import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity() // Ini yang memberitahu TypeORM untuk membuat TABEL
export class Task {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column()
  description: string;

  @Column({ default: 'OPEN' })
  status: string;
}