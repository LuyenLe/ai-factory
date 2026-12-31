/* node cong-cu/liet_ke.js > loi.json   -> {gói: {khoá: lời cần đọc}}; thêm chữ lon: phần người lớn */
console.log(JSON.stringify(process.argv[2] === 'lon' ? require('./nap').mucLon() : require('./nap').mucLuc()));
