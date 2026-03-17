import { Injectable } from '@angular/core';
import { Reserva } from '../app/models/reserva.model';
import { Sala } from '../app/models/sala.model';

@Injectable({
  providedIn: 'root',
})
export class ReservaService {
  private salas: Sala[] = [
    new Sala(1, 'Sala Premier', 10, 'Piso 1', true),
    new Sala(2, 'Sala Ejecutiva', 6, 'Piso 2', true),
    new Sala(3, 'Sala Estandar', 12, 'Piso 3', false),
  ];

  private reservas: Reserva[] = [];

  private ultimoIdReserva = this.reservas.length;

  getSalas(): Sala[] {
    return this.salas;
  }

  getReservas(): Reserva[] {
    return this.reservas;
  }

  registrarReserva(datos: {
    nombreUsuario: string;
    idSala: number;
    fecha: string;
    horaInicio: string;
    horaFin: string;
  }): Reserva {
    const sala = this.buscarSalaPorId(datos.idSala);

    const nuevaReserva = new Reserva(
      this.siguienteIdReserva(),
      datos.nombreUsuario.trim(),
      sala,
      datos.fecha,
      datos.horaInicio,
      datos.horaFin,
    );

    if (this.existeConflictoHorario(nuevaReserva)) {
      throw new Error('Ya existe una reserva en este horario para la sala seleccionada.');
    }

    this.reservas.push(nuevaReserva);
    return nuevaReserva;
  }

  cancelarReserva(idReserva: number): void {
    const indice = this.reservas.findIndex((reserva) => reserva.idReserva === idReserva);

    if (indice === -1) {
      throw new Error('No se encontro la reserva a cancelar.');
    }

    this.reservas.splice(indice, 1);
  }

  ponerSalaEnMantenimiento(idSala: number): void {
    const sala = this.buscarSalaPorId(idSala);
    sala.ponerEnMantenimiento();
  }

  habilitarSala(idSala: number): void {
    const sala = this.buscarSalaPorId(idSala);
    sala.habilitar();
  }

  private buscarSalaPorId(idSala: number): Sala {
    const sala = this.salas.find((item) => item.idSala === idSala);

    if (!sala) {
      throw new Error('La sala seleccionada no existe.');
    }

    return sala;
  }

  private siguienteIdReserva(): number {
    this.ultimoIdReserva += 1;
    return this.ultimoIdReserva;
  }

  private existeConflictoHorario(nuevaReserva: Reserva): boolean {
    const inicioNueva = Reserva.horaAMinutos(nuevaReserva.horaInicio);
    const finNueva = Reserva.horaAMinutos(nuevaReserva.horaFin);

    return this.reservas.some((reserva) => {
      if (reserva.sala.idSala !== nuevaReserva.sala.idSala || reserva.fecha !== nuevaReserva.fecha) {
        return false;
      }

      const inicioExistente = Reserva.horaAMinutos(reserva.horaInicio);
      const finExistente = Reserva.horaAMinutos(reserva.horaFin);
      return inicioNueva < finExistente && finNueva > inicioExistente;
    });
  }
}


