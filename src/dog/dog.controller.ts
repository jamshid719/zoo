import { Body, Controller, Get, Param, Post, Query, Req } from '@nestjs/common';
import { DogService } from './dog.service';
import { Request } from 'express';

//localhost: 3000/dog
@Controller('dog')
export class DogController {
  constructor(private readonly dogService: DogService) {}

  @Get() //=> localhost:3000/dog
  public getHello(): string {
    return this.dogService.getHello();
  }

  @Get('greet/:id') //=> localhost:3000/dog/greet
  public introduce(@Req() request: Request): string {
    console.log('params:', request.params);
    console.log('query:', request.query);
    return this.dogService.introduce();
  }

  //params va query larni alhida qilib ham olish mumkin @req ni ishlatmasdan.

  @Get('greet2/:id') //=> localhost:3000/dog/greet
  public introduce2(@Param() params: any, @Query() query: any): string {
    console.log('params:', params);
    console.log('query:', query);
    return this.dogService.introduce2();
  }

  //Post method
  @Post('edit') //=> localhost:3000/dog/greet
  public modifyDetail(@Body() body: any): string {
    console.log('body:', body);

    return this.dogService.modifyDetail();
  }
}
