import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

//localhost:3000
@Controller() //decorator, ichidagisi metadatalar
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get() //=> localhost:3000
  public getHello(): string {
    return this.appService.getHello();
  }

  @Get('detail') //=> localhost:3000/detail
  public getDetail(): string {
    return this.appService.getDetail();
  }
}
