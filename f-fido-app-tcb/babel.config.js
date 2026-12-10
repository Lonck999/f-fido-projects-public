
/**
 *@babel/plugin-proposal-object-rest-spread在ios 11.3之前的版本會
  跳Unexpected token '...'. Expected a property name原因是不支持es6運算符
  所以需要 @babel/plugin-proposal-object-rest-spread進行編譯
 */
const exportsPlugins = ['@babel/plugin-proposal-object-rest-spread']

// 拔除log的plugin開發時可以註解下面判斷式
if(process.env.NODE_ENV == 'production') {
  exportsPlugins.push('transform-remove-console')
}

module.exports = {
  presets: [
    [
      '@babel/preset-env',
      {
        targets: {
          esmodules: true // 編譯成ES6
        }
      }
    ]
  ],
  plugins: exportsPlugins
}
