var WebpackObfuscator = require('webpack-obfuscator');

module.exports = {
  productionSourceMap: false,
  configureWebpack: config => {
    // js混淆工具包會壓縮的正式環境才混淆
    if (process.env.NODE_ENV === 'production') {
      config.plugins.push(
        new WebpackObfuscator(
          {
            rotateStringArray: true,
          },
          []
        )
      );
    }
    // 添加 Babel 配置解決vue-dompurify-html中??語法問題
    config.module.rules.push({
      test: /\.m?js$/,
      include: /node_modules\/vue-dompurify-html/,
      use: {
        loader: 'babel-loader',
        options: {
          configFile: require.resolve('./babel.config.js'),
        },
      },
    })

    config.experiments = {
      topLevelAwait: true
    }

    config.resolve.fallback = {
      "crypto": false
    }
  }
}
