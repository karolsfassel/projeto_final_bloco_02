import {  Controller, } from "@nestjs/common";
import { CategoriaService } from "../services/categoria.service";


@Controller("/categorias")
export class CategoriaController {
  constructor(private readonly categoriaService: CategoriaService) { }


}