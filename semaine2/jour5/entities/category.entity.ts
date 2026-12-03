import {Column, Entity, PrimaryGeneratedColumn} from "typeorm";

// TODO : id (PrimaryGeneratedColumn), name
@Entity()
export class Category {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;
}
