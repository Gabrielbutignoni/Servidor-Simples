export function customResponse(res) {
    res.status = (statusCode) => {
        res.statusCode = statusCode;
        return res;
    };
    res.json = (value) => {
        try {
            res.etHeader('Content-type', 'application/json');
            res.end(JSON.stringify(value));
        } catch {
            res.status(500).end('error');
        }
    };
}