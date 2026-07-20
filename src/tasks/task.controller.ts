import {Controller, Module,Get} from '@nestjs/common';

@Module({
    
})
export class TasksController{

    @Get('/tasks')
    geatAllTasks(){
    return 'All tasks';
    }


}