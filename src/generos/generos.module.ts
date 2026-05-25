import { Module } from '@nestjs/common';
import { GenerosService } from './generos.service';
import { GenerosController } from './generos.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { Genero } from './entities/genero.entity';

@Module({
  imports: [SequelizeModule.forFeature([Genero])],
  controllers: [GenerosController],
  providers: [GenerosService],
})
export class GenerosModule {}
