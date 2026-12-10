var fs = require('fs')
const path = 'node_modules/@vue/shared/dist/shared.esm-bundler.js'
const styleCommentREPrefix = 'const styleCommentRE = '
const styleCommentREUpdate = '/./'


/*
  此scripts 是會了要解決ios 11 webview無法解析下面內容導致拋錯
  const styleCommentRE = /\/\*.*?\*\//gs;
  將 /\/\*.*?\*\//gs 更改成 /./的方式
 */
;(function (path) {
  const check = (path) => {
    try {
      return fs.statSync(path).isFile()
    } catch (e) {
      return false
    }
  }
  if (check) {
    let str = fs.readFileSync(path, 'utf8')
    var result = '{}'
    var a = str.split(styleCommentREPrefix);
    const end = a[1].indexOf(';');
    result = [a[0], styleCommentREPrefix, styleCommentREUpdate, a[1].slice(end)].join('');
    fs.writeFile(path, result ,function (err) {
      if (err) { console.log(err) } else {
        console.log('update shared.esm-bundler.js successful')
      }
    })
  }
  
}(path))
