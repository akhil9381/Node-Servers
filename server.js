const http=require('http')
const server=http.createServer((req,res)=>{
    if(req.url=='/hello')
    {
        res.write('Hello World India')
        res.end()
    }
})
server.listen(3001,()=>{
    console.log('Server is running.....')
})