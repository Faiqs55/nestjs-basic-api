import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';

@Injectable()
export class ProfilesService {
    private profiles = [
        {
            id: randomUUID(),
            name: "Faiq",
            desc: "Hello I am Faiq."
        },
        {
            id: randomUUID(),
            name: "Lala",
            desc: "Hello I am Lala."
        },
        {
            id: randomUUID(),
            name: "Ali",
            desc: "Hello I am Ali."
        },
    ]

    findAll(){
        return this.profiles
    }

    findOne(id: string){
        const profile =  this.profiles.find(p => p.id === id);
        if(!profile){
            throw new NotFoundException(`Profile with ID ${id} not found`)
        }
        return profile
    }
    create(createProfileDto: CreateProfileDto){
        const profile = {
            id: randomUUID(),
            ...createProfileDto
        }
        this.profiles.unshift(profile);
        return profile
    }

    update(id: string, body: UpdateProfileDto){
        const profile = this.profiles.find(p => {
            if(p.id === id){
                p.name = body.name;
                p.desc = body.desc
                return p
            }
        });
        if(!profile){
            throw new NotFoundException(`Profile with ID ${id} not found`)
        }
        return profile;
    }

    delete(id: string){
        const pIndex = this.profiles.findIndex(p => p.id === id);
        if(pIndex === -1){
            throw new NotFoundException(`Profile with ID ${id} not found`)
        }

        this.profiles.splice(pIndex, 1);
        return true
    }
}
