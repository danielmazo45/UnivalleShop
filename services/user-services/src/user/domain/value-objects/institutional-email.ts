/** Value Object: validacion del correo independiente del framework. */
export class InstitutionalEmail {
  public readonly value: string;
  constructor(value: string) {
    if (typeof value !== 'string') throw new Error('Correo institucional obligatorio');
    const normalized = value.trim().toLowerCase();
    if (!/^[^\s@]+@(correounivalle\.edu\.co|univalle\.edu\.co)$/.test(normalized)) {
      throw new Error('Usa un correo institucional de Univalle');
    }
    this.value = normalized;
    Object.freeze(this);
  }
  equals(other: InstitutionalEmail): boolean { return this.value === other.value; }
}
