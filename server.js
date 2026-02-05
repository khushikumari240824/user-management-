import app from "./app.js";
import chalk from "chalk";
app.listen(5001,() =>{
    console.log(chalk.green("server is running"));
});