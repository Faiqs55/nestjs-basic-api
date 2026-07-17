import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, Post, Put, Query } from '@nestjs/common';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { ProfilesService } from './profiles.service';

@Controller('profiles')
export class ProfilesController {

    constructor(private profileService: ProfilesService){

    }

    // GET ALL PROFILES 
    @Get()
    findAll(){
        return this.profileService.findAll()
    }

    // GET SINGLE PROFILES 
    @Get(":id")
    findOne(@Param("id") id: string){
        return this.profileService.findOne(id);
    }

    // CREATE PROFILE 
    @Post()
    create(@Body() createProfileDto: CreateProfileDto){
       return this.profileService.create(createProfileDto);
    }

    // UPDATE PROFILE 
    @Put(":id")
    update(
        @Param('id') id: string,
        @Body() updateProfileDto: UpdateProfileDto
    ){
        return this.profileService.update(id, updateProfileDto);
    }

    // DELETE PROFILE 
    @Delete(":id")
    @HttpCode(HttpStatus.NO_CONTENT)
    remove(@Param("id") id: string){
        return this.profileService.delete(id);
    }
}
