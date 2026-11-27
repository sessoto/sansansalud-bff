// Modelo de la API externa (Mockoon): representa todos los campos del contrato swagger.yaml
export class AtencionApi {
  id: string;
  pacienteRut: string;
  pacienteNombre: string;
  pacienteApellido: string;
  medicoNombre: string;
  medicoApellido: string;
  especialidad: string;
  fechaHora: string;
  prevision: string;
  valorConsulta: number;
  estado: string;
  boxAtencion: string;
  observacionesInternas: string;
  sucursal: string;
  codigoArancelario: string;
}
