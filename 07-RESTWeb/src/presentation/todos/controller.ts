import { Request, Response } from "express";

interface Todo {
    id: number;
    text: string;
    createdAt: Date | null;
}


const todos : Todo[] = [
    { id: 1, text: "Buy milk", createdAt: new Date() },
    { id: 2, text: "Buy bread", createdAt: new Date() },
    { id: 3, text: "Buy butter", createdAt: new Date() },
];


export class TodosController {

    //* DEPENDENCY INJECTION
    constructor() { }

    public getTodos = (req: Request, res: Response) => {
        res.json(todos);
    }

    public getTodoId = (req: Request, res: Response) => {
        const valor = req.params.id;
        const id = Number((Array.isArray(valor) ? valor[0] : valor) ?? "");
        if( isNaN(id) ) return res.status(400).json({ error: "ID argument is not a number"} );
        const todo = todos.find(todo => todo.id === id);
        (todo) ?
        res.json(todo)
        : res.status(404).json({ error: "TODO with id " + id + " not found"})
    }

    public createTodo = (req: Request, res: Response) => {
        const { text } = req.body;
        if( !text ) res.status(400).json( { error: "Text property is required" } );
        const newTodo = {
            id: todos.length + 1,
            text: text,
            createdAt: new Date()
        }

        todos.push(newTodo);

        res.json(newTodo);
    }

    public updateTodo = (req: Request, res: Response) => {
        const valor = req.params.id;
        
        const id = Number((Array.isArray(valor) ? valor[0] : valor) ?? "");
        if( isNaN(id) ) return res.status(400).json({ error: "ID argument is not a number"} );
        
        const todo = todos.find(todo => todo.id === id);
        if( !todo ) return res.status(404).json({ error: "TODO with id " + id + " not found"});
        
        const { text, createdAt } = req.body;
        console.log(req.body);
        // if( !text ) return res.status(400).json({ error: "Text property is required" });

        todo.text = text || todo.text;
        ( createdAt === "null" )
        ? todo.createdAt = null
        : todo.createdAt = new Date(createdAt || todo.createdAt);
        //! OJO, referencia
        
        res.json(todo);
    }

    public deleteTodo = (req: Request, res: Response) => {
        const valor = req.params.id;
        
        const id = Number((Array.isArray(valor) ? valor[0] : valor) ?? "");
        if( isNaN(id) ) return res.status(400).json({ error: "ID argument is not a number"} );

        const dato = todos.find(todo => todo.id === id);
        if(!dato) return res.status(404).json({ error: `TODO with id ${id} dont exists`});
        const todo = dato;

        todos.splice(todos.indexOf(dato), 1);

        res.json( todo );

    }
}