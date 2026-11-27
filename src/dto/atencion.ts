// Modelo que el BFF entrega al frontend: reducido y sin datos internos del hospital
export class Atencion {
  id: string;
  paciente: string;
  medico: string;
  especialidad: string;
  fechaHora: string;
  prevision: string;
  copago: number;
  estado: string;
}
