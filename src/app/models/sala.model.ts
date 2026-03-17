export class Sala {
  constructor(
    public idSala: number,
    public nombreSala: string,
    public capacidad: number,
    public ubicacion: string,
    public disponible: boolean = true,
  ) {
    this.validarCapacidad();
  }

  private validarCapacidad(): void {
    if (this.capacidad <= 0) {
      throw new Error('La capacidad de la sala debe ser mayor a 0.');
    }
  }

  ponerEnMantenimiento(): void {
    this.disponible = false;
  }

  habilitar(): void {
    this.disponible = true;
  }
}

