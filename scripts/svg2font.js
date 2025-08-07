// SVG 转 font 字体

import svgtofont from 'svgtofont'
import path from 'path'

svgtofont({
  src: path.resolve(process.cwd(), 'src/assets/vSvg'), // svg 图标目录路径
  dist: path.resolve(process.cwd(), 'src/assets/vFont'), // 输出到指定目录中
  fontName: 'jk-video-icon', // 设置字体名称
  css: true, // 生成字体文件
  startNumber: 20000, // unicode起始编号
  svgicons2svgfont: {
    fontHeight: 1000,
    normalize: true
  },
  // website = null, 没有演示html文件
  website: {
    title: 'icon',
    logo: '',
    meta: {
      description: '',
      keywords: ''
    },
    description: ``,
    links: [
      {
        title: 'Font Class',
        url: 'index.html'
      },
      {
        title: 'Unicode',
        url: 'unicode.html'
      }
    ],
    footerInfo: ``
  }
}).then(() => {
  console.log('done!')
})
