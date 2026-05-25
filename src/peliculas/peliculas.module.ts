import { Module } from '@nestjs/common';
import { PeliculasService } from './peliculas.service';
import { PeliculasController } from './peliculas.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { Pelicula } from './entities/pelicula.entity';

@Module({
  imports: [SequelizeModule.forFeature([Pelicula])],
  controllers: [PeliculasController],
  providers: [PeliculasService],
})
export class PeliculasModule {}
