// require('./check-versions')()

process.env.NODE_ENV = 'production'

var fs = require('fs')
var path = require('path')
var webpack = require('webpack')
var config = require('../config')
var webpackConfig = require('./webpack.prod.conf')

console.log('building for production...')

// 自定义删除目录内容函数
function deleteFolderContents(folderPath) {
  if (!fs.existsSync(folderPath)) {
    return;
  }
  
  const files = fs.readdirSync(folderPath);
  for (const file of files) {
    const curPath = path.join(folderPath, file);
    if (fs.lstatSync(curPath).isDirectory()) {
      deleteFolderContents(curPath);
      fs.rmdirSync(curPath);
    } else {
      fs.unlinkSync(curPath);
    }
  }
}

try {
  deleteFolderContents(config.build.assetsRoot)
} catch (err) {
  if (err) throw err
}

webpack(webpackConfig, function (err, stats) {
    if (err) throw err
    process.stdout.write(stats.toString({
      colors: true,
      modules: false,
      children: false,
      chunks: false,
      chunkModules: false
    }) + '\n\n')

    if (stats.hasErrors()) {
      console.log('  Build failed with errors.\n')
      process.exit(1)
    }

    console.log('  Build complete.\n')
    console.log(
      '  Tip: built files are meant to be served over an HTTP server.\n' +
      '  Opening index.html over file:// won\'t work.\n'
    )
  })
