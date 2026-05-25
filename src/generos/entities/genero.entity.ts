import { Column, Model, Table, HasMany } from 'sequelize-typescript';
import { Pelicula } from '../../peliculas/entities/pelicula.entity';

@Table
export class Genero extends Model {
  @Column
  nombre!: string;

  @HasMany(() => Pelicula)
  peliculas: Pelicula[];
}
