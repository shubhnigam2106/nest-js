import { get } from 'http';
import { AuthService } from './auth.service';
import { AuthCredDto } from './dto/auth-cred.dto';
import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { REACT_LOADABLE_MANIFEST } from 'next/dist/shared/lib/constants';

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

  @Post("/test")
  @UseGuards(AuthGuard())
  test(@Req() req){
    console.log(req)
  }
}
