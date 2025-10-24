export class IndexController {
    public getIndex(req: Request, res: Response): void {
        res.send("Welcome to the Index!");
    }

    public getAnotherRoute(req: Request, res: Response): void {
        res.send("This is another route!");
    }
}