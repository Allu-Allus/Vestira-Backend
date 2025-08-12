const jsonServer = require("json-server")

const InentoryServer = jsonServer.create()

const middleware = jsonServer.defaults()

const router = jsonServer.router("db.json")

InentoryServer.use(middleware)
InentoryServer.use(router)

const PORT = 4000 || process.env.PORT

InentoryServer.listen(PORT,()=>{
    console.log(`Server running successfully at port ${PORT}`);
    
})