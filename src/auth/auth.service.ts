import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

interface user {
  username: string;
  password: string;
}
@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService) {}

  login(user: user) {
    const payload = { username: user.username, sub: 'user-uuid-123' };
    return { access_token: this.jwtService.sign(payload) };
  }
}
