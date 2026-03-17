import { Sala } from './sala.model';

export class Reserva {
  constructor(
    public idReserva: number,
    public nombreUsuario: string,
    public sala: Sala,
    public fecha: string,
    public horaInicio: string,
    public horaFin: string,
  ) {
    this.validarFormatoFecha();
    this.validarHoras();
    this.validarHorarioLaboral();
    this.validarDisponibilidadSala();
  }

  private validarFormatoFecha(): void {
    const match = this.fecha.match(/^(\d{2})-(\d{2})-(\d{4})$/);
    if (!match) {
      throw new Error('Formato de fecha invalido. Use dd-mm-aaaa.');
    }

    const dia = Number(match[1]);
    const mes = Number(match[2]);
    const anio = Number(match[3]);
    const fechaValidada = new Date(anio, mes - 1, dia);

    if (
      fechaValidada.getFullYear() !== anio ||
      fechaValidada.getMonth() !== mes - 1 ||
      fechaValidada.getDate() !== dia
    ) {
      throw new Error('Formato de fecha invalido. Use dd-mm-aaaa.');
    }
  }

  private validarHoras(): void {
    const inicio = Reserva.horaAMinutos(this.horaInicio);
    const fin = Reserva.horaAMinutos(this.horaFin);

    if (inicio >= fin) {
      throw new Error('La hora de inicio debe ser anterior a la hora de fin.');
    }
  }

  private validarHorarioLaboral(): void {
    const inicio = Reserva.horaAMinutos(this.horaInicio);
    const fin = Reserva.horaAMinutos(this.horaFin);
    const jornadaInicio = Reserva.horaAMinutos('08:00');
    const jornadaFin = Reserva.horaAMinutos('18:00');

    if (inicio < jornadaInicio || fin > jornadaFin) {
      throw new Error('La reserva debe estar dentro del horario laboral (08:00 - 18:00).');
    }
  }

  private validarDisponibilidadSala(): void {
    if (!this.sala.disponible) {
      throw new Error('No se puede registrar la reserva: la sala esta en mantenimiento.');
    }
  }

  static horaAMinutos(hora: string): number {
    const partes = hora.split(':');
    if (partes.length !== 2) {
      throw new Error('Formato de hora invalido. Use HH:mm.');
    }

    const horas = Number(partes[0]);
    const minutos = Number(partes[1]);

    if (
      Number.isNaN(horas) ||
      Number.isNaN(minutos) ||
      horas < 0 ||
      horas > 23 ||
      minutos < 0 ||
      minutos > 59
    ) {
      throw new Error('Formato de hora invalido. Use HH:mm.');
    }

    return horas * 60 + minutos;
  }
}


