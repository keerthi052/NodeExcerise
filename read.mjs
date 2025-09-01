// import { readFile } from 'node:fs';

// readFile('./details.text', (err, data) => {
//   if (err) throw err;
//   console.log(data.toString());
// });

//to avoid buffer
import { readFile } from 'node:fs';

readFile('./details.text','utf8', (err, data) => {
  if (err) throw err;
  console.log(data);
});
process.on('uncaughtException',err=>
{
  console.error(`there is an issuse,${err}`)
  process.exit(1)
}
);