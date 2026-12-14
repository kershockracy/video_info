//application logic
const electron = require ('electron');
const {app, BrowserWindow} = electron;
//const app = alectron.app;

app.on('ready', function(){
    //console.log("app is now ready!");
       const mainWindow = new BrowserWindow({});
       mainWindow.loadURL(`file://${__dirname}/index.html`) 
   });