import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";
import { Modes } from "./tasks.model";

@Entity()
export class Task {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    title: string;

    @Column()
    description: string;

    @Column({
        type: 'enum',
        enum: Modes,
        default: Modes.OPEN
    })
    status: Modes;

}