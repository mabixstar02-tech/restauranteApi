import { Column, Entity, ManyToMany, ManyToOne, OneToMany } from "typeorm";
import { PrimaryGeneratedColumn } from "typeorm/browser";
import { Mesita } from "../mesita/mesita.entity";
 
@Entity('plato')
export class Plato{
    @PrimaryGeneratedColumn()
    id:number

    @Column()
    nombre: string

    @Column()
    precio: number

    //onetomany
    //manytoone <=

    @ManyToOne(() => Plato, plato=>plato.mesita)
    mesita:Mesita[]
}