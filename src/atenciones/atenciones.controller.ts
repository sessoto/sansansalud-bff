import { Controller, Get, NotFoundException, Param } from '@nestjs/common';
import { Atencion } from '../dto/atencion';
import { AtencionesService } from './atenciones.service';
import { AtencionesMapper } from '../utils/atenciones-mapper';

@Controller('atenciones')
export class AtencionesController {
  constructor(private readonly atencionesService: AtencionesService) {}

  @Get('/')
  async getAtenciones(): Promise<Atencion[]> {
    const atencionesApi = await this.atencionesService.getAtenciones();
    const mapper = new AtencionesMapper();
    return atencionesApi.map((atencionApi) => mapper.toAtencion(atencionApi));
  }

  @Get('/:id')
  async getAtencion(@Param('id') id: string): Promise<Atencion> {
    const atencionApi = await this.atencionesService.getAtencion(id);
    if (!atencionApi) {
      throw new NotFoundException(`Atención médica ${id} no encontrada`);
    }
    return new AtencionesMapper().toAtencion(atencionApi);
  }
}
