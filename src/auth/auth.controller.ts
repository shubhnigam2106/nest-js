import { AuthService } from './auth.service';
import { AuthCredDto } from './dto/auth-cred.dto';
import { Body, Controller, Post } from '@nestjs/common';

@Controller('auth')
export class AuthController {
  constructor(
    private authService: AuthService
  ) { }
  @Post("/signup")
  signup(@Body() authCredDto: AuthCredDto): Promise<void> {
    return this.authService.signUp(authCredDto);
  }
  @Post("/signin")
  signIn(@Body() authCredDto: AuthCredDto): Promise<{ accessToken: string }> {
    return this.authService.signIn(authCredDto);
  }

}
