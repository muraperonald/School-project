export function setRoutes(app: any) {
    const IndexController = require('../controllers').IndexController;
    const indexController = new IndexController();

    app.get('/', indexController.home);
    app.get('/about', indexController.about);
    // Add more routes as needed
}