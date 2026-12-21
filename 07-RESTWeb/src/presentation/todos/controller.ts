import { Request, Response } from "express";
import { prisma } from "../../data/postgres";
import { CreateTodoDto, UpdateTodoDto } from "../../domain/dtos";

interface Todo {
    id: number;
    text: string;
    createdAt: Date | null;
}


export class TodosController {

    //* DEPENDENCY INJECTION
    constructor() { }

    public getTodos = async (req: Request, res: Response) => {
        const todos = await prisma.orm.public.tdo.select("id", "text", "completedAt").orderBy(t => t.id.asc()).all();
        res.json(todos);
    }

    public getTodoId = async (req: Request, res: Response) => {
        const valor = req.params.id;
        const id = Number((Array.isArray(valor) ? valor[0] : valor) ?? "");
        if( isNaN(id) ) return res.status(400).json({ error: "ID argument is not a number"} );
        const todo = await prisma.orm.public.tdo.select("id", "text", "completedAt").where({id : id}).first();
        (todo) ?
        res.json(todo)
        : res.status(404).json({ error: "TODO with id " + id + " not found"})
    }

    public createTodo = async (req: Request, res: Response) => {
        const [error, createTodoDto] = CreateTodoDto.create(req.body);
        if(error) res.status(400).json( { error: error } );

        const todo = await prisma.orm.public.tdo.create({
            text: createTodoDto!.text
        });

        res.json(todo);
    }

    public updateTodo = async (req: Request, res: Response) => {
        const valor = req.params.id;
        const id = Number((Array.isArray(valor) ? valor[0] : valor) ?? "");
        const [error, updatedTodoDto] = UpdateTodoDto.create({
            ...req.body, id
        });

        if( error ) return res.status(400).json({error});

        const todo = await prisma.orm.public.tdo.select("id", "text", "completedAt").where({id : id}).first();
        if( !todo ) return res.status(404).json({ error: "TODO with id " + id + " not found"});

        const actualizo = await prisma.orm.public.tdo.where({ id: id }).updateFirst({
            text: updatedTodoDto?.values.text,
            completedAt: updatedTodoDto?.values.createdAt
        });
        // //! OJO, referencia
        
        res.json(actualizo);
    }

    public deleteTodo = async (req: Request, res: Response) => {
        const valor = req.params.id;
        const id = Number((Array.isArray(valor) ? valor[0] : valor) ?? "");
        if( isNaN(id) ) return res.status(400).json({ error: "ID argument is not a number"} );

        const dato = await prisma.orm.public.tdo.first({ id : id });
        if(!dato) return res.status(404).json({ error: `TODO with id ${id} dont exists`});
        const todo = dato;

        const elimino = await prisma.orm.public.tdo.where({ id : id}).deleteFirst();

        ( elimino ) 
        ? res.json({ elimino })
        : res.status(400).json({ error: "TODO with id " + id + " not found"});

        res.json({ todo, elimino });

    }
}