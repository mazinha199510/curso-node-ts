import { Request, Response } from "express";
import { CreateTodoDto, UpdateTodoDto } from "../../domain/dtos";
import { prisma } from "../../data/postgres";
import { TodoRepository } from '../../domain/repositories/todo.repository';
import { CreateTodo, DeleteTodo, GetTodo, GetTodos, UpdateTodo } from "../../domain";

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

    public getTodos = (req: Request, res: Response) => {
        new GetTodos( this.TodoRepository )
            .execute()
            .then( todos => res.json(todos) )
            .catch( error => res.status(400).json({error}) );

    }

    public getTodoId = async (req: Request, res: Response) => {
        const valor = req.params.id;
        const id = Number((Array.isArray(valor) ? valor[0] : valor) ?? "");
        new GetTodo( this.TodoRepository )
            .execute( id )
            .then( todo => res.json( todo ) )
            .catch( error => res.status(400).json({ error }));
    }

    public createTodo = async (req: Request, res: Response) => {
        const [error, createTodoDto] = CreateTodoDto.create(req.body);
        if(error) res.status(400).json( { error: error } );

        new CreateTodo( this.TodoRepository )
            .execute( createTodoDto! )
            .then( todo => res.json( todo ))
            .catch( error => res.status(400).json({ error }));
    }

    public updateTodo = async (req: Request, res: Response) => {
        const valor = req.params.id;
        const id = Number((Array.isArray(valor) ? valor[0] : valor) ?? "");
        const [error, updatedTodoDto] = UpdateTodoDto.create({
            ...req.body, id
        });

        if( error ) return res.status(400).json({error});

        new UpdateTodo( this.TodoRepository )
            .execute( updatedTodoDto! )
            .then( todo => res.json( todo ))
            .catch( error => res.status(400).json({ error }));
    }

    public deleteTodo = async (req: Request, res: Response) => {
        const valor = req.params.id;
        const id = Number((Array.isArray(valor) ? valor[0] : valor) ?? "");
        new DeleteTodo( this.TodoRepository )
            .execute( id )
            .then( todo => res.json( todo ))
            .catch( error => res.status(400).json({ error }));

    }
}