const log = (req, res, next) => {
    const now = Date.now();

    console.log(`${now} ${req.method} ${req.url} ${req.statusCode}`)
}

export default log;