import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Mesita } from './mesita.entity';

@Injectable()
export class MesitaService {

    constructor(@InjectRepository(Mesita) 
    public repoM: Repository<Mesita>){

    }

    async crearService(datos:any){

        //insert into nom_tabla

        let {numero}=datos
        let nuevo = await this.repoM.save({numero:numero})
        return nuevo;

    }

    async listarService(){

        let respuesta = await this.repoM.find();
        return respuesta;

    }

    async actualizarService(id:any, datos:any){
        
        let {numero} = datos
        let actualizado = await this.repoM.update(id,{numero:numero})

        return {
            mensaje: "registro actualizado",
            actualizado
        }
        
    }

    async eliminarService(id:any){

        let eliminado = await this.repoM.delete(id)

        return{
            mensaje:"mesita eliminada correctamente",
            eliminado
        }

    }
}
