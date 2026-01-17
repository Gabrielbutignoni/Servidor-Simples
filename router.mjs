export class Router {
    routes = {
        GET: {},
        POST: {}
    }
    get(router, handler) {
        this.routes["GET"][route] = handler;
    }
    post(router, handler) {
        this.routes["POST"][route] = handler;
    }
    find(method, route) {
        return this.router.routes[method]?.[route] || null;
    }
}
