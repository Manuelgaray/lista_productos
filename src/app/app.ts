import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Reserva } from './models/reserva.model';
import { Sala } from './models/sala.model';
import { ReservaService } from '../services/reserva.service';

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  salas: Sala[] = [];
  reservas: Reserva[] = [];

  get totalSalasDisponibles(): number {
    return this.salas.filter((sala) => sala.disponible).length;
  }

  get totalSalasEnMantenimiento(): number {
    return this.salas.length - this.totalSalasDisponibles;
  }

  formularioReserva = {
    nombreUsuario: '',
    idSala: null as number | null,
    fecha: '',
    horaInicio: '',
    horaFin: '',
  };

  mensajeExito = '';
  mensajeError = '';

  constructor(private reservaService: ReservaService) {
    this.cargarDatos();
  }

  registrarReserva(): void {
    this.limpiarMensajes();

    try {
      if (this.formularioReserva.idSala === null) {
        throw new Error('Debes seleccionar una sala.');
      }

      if (!this.formularioReserva.nombreUsuario.trim()) {
        throw new Error('Debes indicar el nombre del usuario.');
      }

      if (!this.formularioReserva.fecha) {
        throw new Error('Debes seleccionar una fecha para la reserva.');
      }

      const fechaFormateada = this.formatearFechaDiaMesAnio(this.formularioReserva.fecha);

      this.reservaService.registrarReserva({
        nombreUsuario: this.formularioReserva.nombreUsuario,
        idSala: this.formularioReserva.idSala,
        fecha: fechaFormateada,
        horaInicio: this.formularioReserva.horaInicio,
        horaFin: this.formularioReserva.horaFin,
      });

      this.mensajeExito = 'Reserva registrada correctamente.';
      this.limpiarFormulario();
      this.cargarDatos();
    } catch (error: unknown) {
      this.mensajeError = error instanceof Error ? error.message : 'Ocurrio un error inesperado.';
    }
  }

  cancelarReserva(idReserva: number): void {
    this.limpiarMensajes();

    try {
      this.reservaService.cancelarReserva(idReserva);
      this.mensajeExito = 'Reserva cancelada correctamente.';
      this.cargarDatos();
    } catch (error: unknown) {
      this.mensajeError = error instanceof Error ? error.message : 'Ocurrio un error inesperado.';
    }
  }

  cambiarEstadoMantenimiento(sala: Sala): void {
    this.limpiarMensajes();

    try {
      if (sala.disponible) {
        this.reservaService.ponerSalaEnMantenimiento(sala.idSala);
        this.mensajeExito = `La sala ${sala.nombreSala} se marco en mantenimiento.`;
      } else {
        this.reservaService.habilitarSala(sala.idSala);
        this.mensajeExito = `La sala ${sala.nombreSala} quedo disponible.`;
      }

      this.cargarDatos();
    } catch (error: unknown) {
      this.mensajeError = error instanceof Error ? error.message : 'Ocurrio un error inesperado.';
    }
  }

  private cargarDatos(): void {
    this.salas = this.reservaService.getSalas();
    this.reservas = this.reservaService.getReservas();
  }

  private limpiarMensajes(): void {
    this.mensajeExito = '';
    this.mensajeError = '';
  }

  private limpiarFormulario(): void {
    this.formularioReserva = {
      nombreUsuario: '',
      idSala: null,
      fecha: '',
      horaInicio: '',
      horaFin: '',
    };
  }

  private formatearFechaDiaMesAnio(fecha: string): string {
    const partes = fecha.split('-');
    if (partes.length !== 3) {
      return fecha;
    }

    if (partes[0].length === 4) {
      const [anio, mes, dia] = partes;
      return `${dia}-${mes}-${anio}`;
    }

    return fecha;
  }
}
