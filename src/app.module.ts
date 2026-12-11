import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MesitaModule } from './mesita/mesita.module';
import { PlatoModule } from './plato/plato.module';

//conexion bd
import { TypeOrmModule } from '@nestjs/typeorm';

//conecta env
import { ConfigModule, ConfigService } from '@nestjs/config'

@Module({
  imports: [
    //env
    ConfigModule.forRoot({
      isGlobal:true
    }),

    //conexion
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService)=>({
        type:'mysql',
        host:config.get<string>('DB_HOST'),
        port:config.get<number>('DB_PORT'),
        username:config.get<string>('DB_USER'),
        password:config.get<string>('DB_PASSWORD'),
        database:config.get<string>('DB_DATABASE'),
        autoLoadEntities:true,
        synchronize:true
      })
    }),

    MesitaModule,
    PlatoModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}