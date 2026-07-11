import { User } from './user.entity';
import { UsersRepository } from './users.repository';
import { Injectable, UnauthorizedException } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from "passport-jwt";
import { JwtPayload } from './auth-payload.interface';
import { ExceptionsHandler } from '@nestjs/core/exceptions/exceptions-handler';

@Injectable()
export class JwtStratergy extends PassportStrategy(Strategy) {
    constructor(private readonly usersRepository: UsersRepository) {
        super({

            secretOrKey: 'topSecret51',
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
        })
    }
    async validate(payload: JwtPayload) {
        const { username } = payload;
        const user = await this.usersRepository.findOne({
            where: { username },
        });

        if (!user) {
            throw new UnauthorizedException('User not found');
        }

        return user;
    }
}
