import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Plato } from './plato.entity';

@Injectable()
export class PlatoService {

    constructor(@InjectRepository(Plato) 
    public repoP: Repository<Plato>){

    }

    crearService(datos:any){
        //insert into nom_tabla

        let nuevo = this.repoP.save(datos)
        return nuevo;

    }

    listarService(){

        let respuesta = this.repoP.find();
        return respuesta;

    }

    actualizarService(id:any, datos:any){

        let respuesta = this.repoP.update(id, datos)
        return respuesta;

    }

    eliminarService(id:any){

        let respuesta = this.repoP.delete(id)
        return respuesta;

    }
}