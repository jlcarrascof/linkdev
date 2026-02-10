import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  // BORRAMOS EL CONSTRUCTOR Y EL SERVICIO POR HOY
  // constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    // Respondemos directo, sin intermediarios
    return '¡HOLA MUNDO DESDE AWS LAMBDA! 🚀 (Sin inyeccion)';
  }
}
