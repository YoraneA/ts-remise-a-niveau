import { Entity } from "typeorm";

// TODO : id, name, price (décimal), ManyToOne vers Category, ManyToMany vers Tag avec @JoinTable()
@Entity()
export class Product {}
