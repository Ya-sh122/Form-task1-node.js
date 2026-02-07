const myhttp = require('http');
const myserver = myhttp.createServer((req, res)=>{
  let url = req.url;
  let method = req.method;

  if(url==='/' && method==='GET'){
    res.setHeader('Content-Type', 'text/html')
    res.end(
      `
      <form action="/message", method="POST">
      <label>Name:</label>
      <input type='text' name='username'></input>
      <button type='submit'>Add</button>
      </form>
      `
    );
  }else if(url==='/message'&& method==='POST'){
    res.setHeader("Content-Type", "text/html");
    res.end("<h1>Hello form message</h1>");
  }else{
    res.statusCode=404;
    res.setHeader('Content-Type', 'text/html');
    res.end('<h1>Page not found</h1>');
  }
});

myserver.listen(3000,()=>{
  console.log('Server is running on port 3000');
});
  
