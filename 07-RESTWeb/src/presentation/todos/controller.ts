import { Request, Response } from "express";
import { CreateTodoDto, UpdateTodoDto } from "../../domain/dtos";
import { prisma } from "../../data/postgres";
import { TodoRepository } from '../../domain/repositories/todo.repository';

interface Todo {
    id: number;
    text: string;
    createdAt: Date | null;
}


export class TodosController {

    //* DEPENDENCY INJECTION
    constructor(
        private readonly TodoRepository : TodoRepository,
    ) { }

    public getTodos = async (req: Request, res: Response) => {
        const todos = await this.TodoRepository.getAll();
        return res.json(todos);
    }

    public getTodoId = async (req: Request, res: Response) => {
        const valor = req.params.id;
        const id = Number((Array.isArray(valor) ? valor[0] : valor) ?? "");
        
        try{
            const todo = await this.TodoRepository.findById( id );
            res.json( todo );
        } catch(error){
            res.status(400).json({ error });
        }
    }

    public createTodo = async (req: Request, res: Response) => {
        const [error, createTodoDto] = CreateTodoDto.create(req.body);
        if(error) res.status(400).json( { error: error } );

        const todo = await this.TodoRepository.create( createTodoDto! );
        res.json( todo );
    }

    public updateTodo = async (req: Request, res: Response) => {
        const valor = req.params.id;
        const id = Number((Array.isArray(valor) ? valor[0] : valor) ?? "");
        const [error, updatedTodoDto] = UpdateTodoDto.create({
            ...req.body, id
        });

        if( error ) return res.status(400).json({error});

        const updatedTodo = await this.TodoRepository.updateById( updatedTodoDto! );        
        res.json(updatedTodo);
    }

    public deleteTodo = async (req: Request, res: Response) => {
        const valor = req.params.id;
        const id = Number((Array.isArray(valor) ? valor[0] : valor) ?? "");
        const deletedTodo = await this.TodoRepository.deleteById( id );
        res.json( deletedTodo );

    }
}