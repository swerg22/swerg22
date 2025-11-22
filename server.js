app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', 'https://ваш-сайт.ru');
    res.header('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Content-Type');
    next();
});
