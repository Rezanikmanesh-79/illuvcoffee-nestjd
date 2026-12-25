import { join } from 'path';
import {
  Column,
  Entity,
  JoinTable,
  ManyToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Flavor } from '../flavor.entity/flavor.entity.js';

@Entity()
export class Coffee {
  // Automatically generates a unique primary key
  @PrimaryGeneratedColumn()
  id: number;

  @Column({nullable:true})
  description:true

  @Column()
  name: string;

 @Column({default:0})
 recommendation:number;

  @Column()
  brand: string;

  @JoinTable()
  @ManyToMany(type=>Flavor,(flavor)=>flavor.coffees,{cascade:true,})
  flavors: Flavor[];
}