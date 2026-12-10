const WebpackObfuscator = require('webpack-obfuscator')

class AfterEmitPlugin {
  apply(compiler) {
    compiler.hooks.afterEmit.tap('AfterEmitPlugin', (compilation) => {
      // 打印出所有產生的資源(asset)文件名稱
      const assetNames = Object.keys(compilation.assets);
      console.log('輸出的文件名有：', assetNames.join(', '));
    });
  }
}

module.exports = {
  filenameHashing: false, // 是否啟用檔案名稱哈希，預設為 true
  productionSourceMap: false,
  configureWebpack: config => {
    // js混淆工具包會壓縮的正式環境才混淆
    if (process.env.NODE_ENV === 'production') {
      config.plugins.push(
        new WebpackObfuscator(
          {
            rotateStringArray: true,
          },
          ['js/ts_advancedHttp.js','js/ts_cryptoUtil.js','js/vue_MEGAModalVerifyID.js']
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
    
    // 配置 splitChunks 來優化包的分割
    config.optimization = {
      splitChunks: {
        chunks: 'all', // 選擇哪些 chunk 進行優化
        minSize: 1000000, // 生成 chunk 的最小大小（以字節為單位）
        maxSize: 0, // 最大大小，0 表示無上限
        minChunks: 1, // 在分割之前，這個模塊必須被共享的最少次數
        maxAsyncRequests: 30, // 按需加載時並行請求的最大數量
        maxInitialRequests: 30, // 入口點處的最大並行請求數量
        automaticNameDelimiter: '~', // 名稱分隔符
        enforceSizeThreshold: 50000, // 強制執行分割的大小閾值
        cacheGroups: {
          // 處理 .vue 文件
          vue: {
            test: /\.vue$/,
            name(module) {
              // 提取文件名
              const modulePathParts = module.identifier().split('/')
              const fileName = modulePathParts.pop()
              const moduleName = fileName.split('.')[0]
              
              return `vue_${moduleName}`
            },
            chunks: 'all',
            priority: 20,
            enforce: true
          },
          // 處理 .ts 文件
          ts: {
            test: /\.ts$/,
            name(module) {
              // 提取文件名
              const modulePathParts = module.identifier().split('/')
              const fileName = modulePathParts.pop()
              const moduleName = fileName.split('.')[0]
              return `ts_${moduleName}`
            },
            chunks: 'all',
            priority: 10,
            enforce: true
          },
          // 處理 .css 文件，確保它們能夠被單獨打包
          styles: {
            name: 'styles',
            test: /\.css$/,
            chunks: 'all',
            enforce: true,
            priority: 5 // 確保 .css 文件的優先級低於 .vue 和 .ts 文件
          }
        }
      }
    }
    config.plugins.push(new AfterEmitPlugin());
  }
}
