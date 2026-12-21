



export class UpdateTodoDto {

    private constructor(
        public readonly id: number,
        public readonly text?: string,
        public readonly createAt?: Date
    ){}

    get values(){
        const returnObj: {[key: string] : any} = {};

        if( this.text ) returnObj.text = this.text;
        if( this.createAt ) returnObj.createdAt = this.createAt;

        return returnObj;
    }

    static create( props: { [key:string] : any } = {} ) : [string | undefined, UpdateTodoDto | undefined] {

        const { id, text, createdAt } = props;
        let newCompletedAt = createdAt;

        if( !id || isNaN(Number(id))) return [ "id must be a valid number", undefined];

        if(createdAt){
            newCompletedAt = new Date( createdAt );
            if( newCompletedAt.toString() === "Invalid Date" ){
                return [ "CreatedAt must be a valid date", undefined];
            }
        }

        


        return [undefined, new UpdateTodoDto(id, text, newCompletedAt)];
    }
}