import { createServer } from "node:http";
import { Router } from "./router.mjs";

const router = new Router();

router.get('/', (req, res) => {
    res.status(200).end('Home');
});

router.get('/produto/notebook', (req, res) => {
    res.status(200).end('Produtos - Notebook');
});

function postProduto(req, res) {
    const cor = req.query.get("cor");
    res.status(201).json({ nome: 'Produto', cor });
};

router.post('/produto', postProduto);

const server = createServer(async (request, response) => {
    const req = customRequest(request);
    const res = customResponde(response);

    const handler = router.find(req.method, req.pathname);
    console.log(handler);
    if (handler) {
        handler(req.res);
    }   else {
        res.status(404).end('Não encontrada');
    }
});

server.listen(3000, () => {
    console.log("Server: http://localhost:3000");
});
