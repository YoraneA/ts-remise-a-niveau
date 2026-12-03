import {Column, Entity, JoinTable, ManyToMany, ManyToOne, PrimaryGeneratedColumn} from "typeorm";
import {Category} from "./category.entity";
import {Tag} from "./tag.entity";

// TODO : id, name, price (décimal), ManyToOne vers Category, ManyToMany vers Tag avec @JoinTable()
@Entity()
export class Product {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column({ type: "decimal" })
  price!: number;

  @ManyToOne(() => Category)
  category?: Category;

  @ManyToMany(() => Tag)
  @JoinTable()
  tags?: Tag[];
}
