import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Pelicula } from './entities/pelicula.entity';
import { Genero } from '../generos/entities/genero.entity';
import { CreatePeliculaDto } from './dto/create-pelicula.dto';
import { UpdatePeliculaDto } from './dto/update-pelicula.dto';

@Injectable()
export class PeliculasService {
  constructor(
    @InjectModel(Pelicula)
    private peliculaModel: typeof Pelicula,
  ) {}

  create(createPeliculaDto: CreatePeliculaDto) {
    return this.peliculaModel.create(createPeliculaDto as any);
  }

  findAll() {
    return this.peliculaModel.findAll({ include: [Genero] });
  }

  findOne(id: number) {
    return this.peliculaModel.findByPk(id, { include: [Genero] });
  }

  async update(id: number, updatePeliculaDto: UpdatePeliculaDto) {
    const pelicula = await this.peliculaModel.findByPk(id);
    if (!pelicula) return null;
    return pelicula.update(updatePeliculaDto);
  }

  async remove(id: number) {
    const pelicula = await this.peliculaModel.findByPk(id);
    if (!pelicula) return null;
    await pelicula.destroy();
    return pelicula;
  }
}
