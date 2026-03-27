import { Injectable } from '@nestjs/common';

@Injectable() //decorator
export class AppService {
  public getHello(): string {
    return 'Hello World!';
  }

  public getDetail(): string {
    return 'Detail!';
  }
}
