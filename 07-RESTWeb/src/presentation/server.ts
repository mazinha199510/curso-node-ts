import express, { Router } from "express";
import path from "path";


interface Options{
    PORT: number,
    ROUTES: Router;
    PUBLIC_PATH?: string
};




export class Server{

    private app = express();
    private readonly port: number;
    private readonly publicPath: string;
    private readonly routes: Router;

    constructor(options: Options){
        const { PORT, ROUTES, PUBLIC_PATH = "public" } = options;
        this.port = PORT;
        this.publicPath = PUBLIC_PATH;
        this.routes = ROUTES;
    }

    async start(){

        //* Middlewares
        this.app.use( express.json() ); // raw
        this.app.use( express.urlencoded({ extended: true}) ); // x-www-form-urlencoded

        //* Public Folder
        this.app.use(express.static(this.publicPath));

        //* ROUTES
        this.app.use(this.routes);



        //* SPA
        this.app.use((req, res) => {
            const indexPath = path.join(__dirname+ "../../../public/index.html");
            res.sendFile(indexPath);
        });
        
        
        this.app.listen(this.port, () => {
            console.log(`Server running in ${this.port}`);
        })
    }
}