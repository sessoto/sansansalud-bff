import { Injectable, InternalServerErrorException } from '@nestjs/common';
import axios from 'axios';
import { AtencionApi } from '../dto/atencion-api';

const apiUrl = 'http://localhost:3001/api';

@Injectable()
export class AtencionesService {
  async getAtenciones(): Promise<AtencionApi[]> {
    try {
      const res = await axios.get<AtencionApi[]>(`${apiUrl}/atenciones`);
      return res.data;
    } catch (ex) {
      console.error('Error al obtener atenciones:', (ex as Error).message);
      throw new InternalServerErrorException(
        'No fue posible obtener las atenciones desde el sistema hospitalario',
      );
    }
  }

  // Retorna null si la atención no existe (404 en la API externa)
  async getAtencion(id: string): Promise<AtencionApi | null> {
    try {
      const res = await axios.get<AtencionApi>(
        `${apiUrl}/atenciones/${encodeURIComponent(id)}`,
      );
      return res.data;
    } catch (ex) {
      if (axios.isAxiosError(ex) && ex.response?.status === 404) {
        return null;
      }
      console.error(`Error al obtener la atención ${id}:`, (ex as Error).message);
      throw new InternalServerErrorException(
        'No fue posible obtener la atención desde el sistema hospitalario',
      );
    }
  }
}
