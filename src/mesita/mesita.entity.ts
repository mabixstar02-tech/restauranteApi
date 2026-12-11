import { Column, Entity, OneToMany } from "typeorm";
import { PrimaryGeneratedColumn } from "typeorm/browser";
import {Plato} from "../plato/plato.entity"
 
@Entity('mesita')
export class Mesita{
    @PrimaryGeneratedColumn()
    id:number

    @Column()
    numero: number

    //onetomany <=
    //manytoone

    @OneToMany(() => Mesita, mesita => mesita.plato)
    plato:Plato

    //plato=new Plato()
}