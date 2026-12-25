import { Entity ,PrimaryGeneratedColumn,Column, Index} from "typeorm";
// EventEntity represents a database table used to persist application events.
// It allows us to store event details (type, name, and payload)
// instead of keeping them only in memory.
// This also allows event records to participate in database transactions.

// for speed up searching we use Index decorator 
@Index(['name','type'])
@Entity()
export class EventEntity {
    @PrimaryGeneratedColumn()
    id:number;

    @Column()
    type:string;

    @Index()
    @Column()
    name: string;

    @Column('json')
    payload: Record<string,any>
}