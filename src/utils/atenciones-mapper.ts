import { Atencion } from '../dto/atencion';
import { AtencionApi } from '../dto/atencion-api';

// Porcentaje del valor de la consulta que paga el paciente según su previsión
const PORCENTAJE_COPAGO: Record<string, number> = {
  FONASA: 0.2,
  ISAPRE: 0.3,
  PARTICULAR: 1,
};

export class AtencionesMapper {
  // Transforma el modelo de la API externa al modelo reducido del frontend.
  // Se descartan: pacienteRut, boxAtencion, observacionesInternas, sucursal y codigoArancelario.
  toAtencion(atencionApi: AtencionApi): Atencion {
    return {
      id: atencionApi.id,
      paciente: this.nombreCorto(
        atencionApi.pacienteNombre,
        atencionApi.pacienteApellido,
      ),
      medico: this.nombreCorto(
        atencionApi.medicoNombre,
        atencionApi.medicoApellido,
      ),
      especialidad: atencionApi.especialidad?.toLowerCase() ?? '',
      fechaHora: atencionApi.fechaHora,
      prevision: atencionApi.prevision,
      copago: this.calcularCopago(
        atencionApi.prevision,
        atencionApi.valorConsulta,
      ),
      estado: atencionApi.estado,
    };
  }

  // "Constanza" + "Valenzuela" => "C. Valenzuela"
  private nombreCorto(nombre: string, apellido: string): string {
    const inicial = nombre ? `${nombre.trim().charAt(0).toUpperCase()}.` : '';
    return `${inicial} ${apellido ?? ''}`.trim();
  }

  // FONASA 20%, ISAPRE 30%, PARTICULAR 100% (previsión desconocida: 100%)
  private calcularCopago(prevision: string, valorConsulta: number): number {
    const porcentaje = PORCENTAJE_COPAGO[prevision?.toUpperCase()] ?? 1;
    return Math.round((valorConsulta ?? 0) * porcentaje);
  }
}
