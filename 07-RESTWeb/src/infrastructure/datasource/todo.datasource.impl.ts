import { prisma } from '../../data/postgres';
import { CreateTodoDto, TodoEntity, UpdateTodoDto } from '../../domain';
import { TodoDatasource } from '../../domain/datasources/todo.datasource';


export class TodoDatasourceImpl implements TodoDatasource{

    async create(createTodoDto: CreateTodoDto): Promise<TodoEntity> {
        const todo = await prisma.orm.public.tdo.create({
            text: createTodoDto!.text
        });

        return TodoEntity.fromObject( todo );
    }

    async getAll(): Promise<TodoEntity[]> {
        const todos = await prisma.orm.public.tdo.select("id", "text", "completedAt").orderBy((t : any) => t.id.asc()).all();
        return todos.map( (todo : any) => TodoEntity.fromObject(todo) );
    }

    async findById(id: number): Promise<TodoEntity> {
        const todo = await prisma.orm.public.tdo.select("id", "text", "completedAt").where({id : id}).first();

        if( !todo ) throw "Todo with id " + id + " not found";
        return TodoEntity.fromObject(todo);
    }

    async updateById(updateTodoDto: UpdateTodoDto): Promise<TodoEntity> {
        const todo = await this.findById( updateTodoDto.id );
        const actualizo = await prisma.orm.public.tdo.where({ id: todo.id }).updateFirst({
            text: updateTodoDto?.values.text,
            completedAt: updateTodoDto?.values.createdAt
        });

        if (!actualizo) throw "Todo with id " + updateTodoDto.id + " not found";
        return TodoEntity.fromObject( actualizo );
    }
    
    async deleteById(id: number): Promise<TodoEntity> {
        const todo = await this.findById( id );
        const elimino = await prisma.orm.public.tdo.where({ id : todo.id}).deleteFirst();

        if (!elimino) throw "Todo with id " + id + " not found";
        return TodoEntity.fromObject( elimino );
    }

}