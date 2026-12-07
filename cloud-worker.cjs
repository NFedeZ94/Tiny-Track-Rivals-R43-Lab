'use strict';
const {create}=require('./cloud/server-foundation/http.cjs');
const origins=JSON.parse(process.env.TTR_R44_ORIGINS);
const s=create({dbPath:process.env.TTR_DB_PATH,origins,hostSecret:process.env.TTR_RACE_HOST_SECRET});
s.server.listen(0,'127.0.0.1',()=>process.send?.({port:s.server.address().port}));
let stopping=false;function stop(){if(stopping)return;stopping=true;s.server.closeAllConnections?.();s.close().then(()=>process.exit(0),()=>process.exit(1));}
process.on('disconnect',stop);process.once('SIGTERM',stop);process.once('SIGINT',stop);
