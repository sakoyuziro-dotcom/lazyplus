import {randomBytes,createHash} from 'node:crypto';
const code=randomBytes(24).toString('hex'),hash=createHash('sha256').update(code).digest('hex');
console.log('招待コード（本人だけに共有）: '+code);console.log(`npx wrangler d1 execute lazyplus --remote --command "INSERT INTO invites(code) VALUES('${hash}')"`);
