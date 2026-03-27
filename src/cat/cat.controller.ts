import { Controller, Get } from '@nestjs/common';
import { CatService } from './cat.service';

//localhost:3000/cat
@Controller('cat')
export class CatController {
  constructor(private readonly catService: CatService) {}

  @Get() //=> localhost:3000/cat
  public getHello(): string {
    return this.catService.getHello();
  }

  @Get('greet') //=> localhost:3000/cat/greet
  public introduce(): string {
    return this.catService.introduce();
  }
}
