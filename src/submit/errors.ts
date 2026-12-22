/** Error de validación local (Zod / encuesta incompleta). */
export class ValidationError extends Error {
  readonly name = 'ValidationError';

  constructor(message: string) {
    super(message);
  }
}

/** Sin conexión o fallo de red tras reintentos. */
export class NetworkError extends Error {
  readonly name = 'NetworkError';

  constructor(message: string) {
    super(message);
  }
}

/** AppSync / API rechazó la petición. */
export class ServerError extends Error {
  readonly name = 'ServerError';

  constructor(message: string) {
    super(message);
  }
}