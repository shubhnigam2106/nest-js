import { AuthCredDto } from './dto/auth-cred.dto';
import { ConflictException, Injectable } from "@nestjs/common";
import { Repository } from "typeorm";
import { User } from "./user.entity";
import { DataSource } from 'typeorm';
import { ClientPageRoot } from 'next/dist/client/components/client-page';
import * as bcrypt from "bcrypt";

@Injectable()
export class UsersRepository extends Repository<User> {
    constructor(dataSource: DataSource) {
        super(
            User,
            dataSource.createEntityManager()
        );
    }
    async createUser(AuthCredDto: AuthCredDto): Promise<void> {
        const { username, password } = AuthCredDto;
        const salt = await bcrypt.genSalt();
        const hashedPassword = await bcrypt.hash(password,salt);
        console.log({salt:salt,hashedPassword:hashedPassword});
        const user = this.create({
            username, password:hashedPassword
        })
        try {
            await this.save(user);
        } catch (error) {
            if (error.code === '23505') {
                throw new ConflictException(
                    'User already exists. Try a different username.',
                );
            }

            throw error;
        }
    }
}