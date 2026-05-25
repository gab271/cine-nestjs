import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Genero } from './entities/genero.entity';
import { CreateGeneroDto } from './dto/create-genero.dto';
import { UpdateGeneroDto } from './dto/update-genero.dto';

@Injectable()
export class GenerosService {
  constructor(
    @InjectModel(Genero)
    private generoModel: typeof Genero,
  ) {}

  create(createGeneroDto: CreateGeneroDto) {
    return this.generoModel.create(createGeneroDto as any);
  }

  findAll() {
    return this.generoModel.findAll();
  }

  findOne(id: number) {
    return this.generoModel.findByPk(id);
  }

  async update(id: number, updateGeneroDto: UpdateGeneroDto) {
    const genero = await this.generoModel.findByPk(id);
    if (!genero) return null;
    return genero.update(updateGeneroDto);
  }

  async remove(id: number) {
    const genero = await this.generoModel.findByPk(id);
    if (!genero) return null;
    await genero.destroy();
    return genero;
  }
}
