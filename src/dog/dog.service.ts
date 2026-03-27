import { Injectable } from '@nestjs/common';

@Injectable()
export class DogService {
  public getHello(): string {
    return 'WOw-wow';
  }

  public introduce(): string {
    return 'My name is Rex!';
  }

  public introduce2(): string {
    return 'My name is Rex2!';
  }

  public modifyDetail(): string {
    return 'Modified!';
  }
}
