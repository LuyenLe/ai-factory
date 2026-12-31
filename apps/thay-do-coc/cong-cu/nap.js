/* nạp nội dung app vào node */
const fs = require('fs'), vm = require('vm'), d = __dirname + '/../site/', c = vm.createContext({ console });
vm.runInContext(['khung', 'cau1', 'cau2', 'bai', 'hoc', 'hoc2', 'tranh', 'noidung'].map(x => fs.readFileSync(d + x + '.js', 'utf8').replace(/^document\..*$/m, '')).join('\n') + ';globalThis.X={CAU,BAIS,HOCS,LOAI,CHUDE,HINH,NEN,GAN,gan,mucLuc,nganHang,loiDoc,mucLon,CONTENT}', c);
module.exports = c.X;
