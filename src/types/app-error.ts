export class AppError extends Error {
  statusCode: number;
  detail: unknown;
  data: unknown;

  constructor(message: string, statusCode = 500, detail: unknown = null, data: unknown = null) {
    super(message);
    this.name = "AppError";
    this.statusCode = statusCode;
    this.detail = detail;
    this.data = data;
  }
}