import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service'; // Asegúrate de importar esto

@Controller()
export class AppController {
  // ¡Volvemos a activar la Inyección de Dependencias!
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    // Usamos el servicio de nuevo
    return this.appService.getHello();
  }
}