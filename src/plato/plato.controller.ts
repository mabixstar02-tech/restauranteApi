import { Controller, Get, Post, Delete, Put, Body, Param } from '@nestjs/common';
import { PlatoService } from './plato.service';

@Controller('plato')
export class PlatoController {

    constructor(public platoService:PlatoService){}

    @Post()
    crear(@Body() datos:any){

        return this.platoService.crearService(datos)

    }

    @Get()
    listar(){

        let respuesta = this.platoService.listarService()
        return respuesta;

    }

    @Put(':id')
    actualizar(@Param('id') id:any, @Body() datos:any){

        let respuesta = this.platoService.actualizarService(id, datos)
        return respuesta;

    }

    @Delete(':id')
    eliminar(@Param('id') id:any){

        let respuesta = this.platoService.eliminarService(id)
        return respuesta;

    }
}