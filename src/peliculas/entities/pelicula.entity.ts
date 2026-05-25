import { BelongsTo, Column, ForeignKey, Model, Table } from 'sequelize-typescript';
import { Genero } from '../../generos/entities/genero.entity';

@Table
export class Pelicula extends Model {
  @Column
  titulo!: string;

  @Column
  descripcion!: string;

  @ForeignKey(() => Genero)
  @Column
  generoId!: number;

  @BelongsTo(() => Genero)
  genero: Genero;
}
