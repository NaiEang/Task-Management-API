import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('login')
  login(@Body() body) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    return this.authService.login(body);
  }
}
