/* =========================================================
   页面小部件清单（由工作台维护，也可手动修改）
   按顺序排列「小部件」文件夹里的文件夹名，
   页面会按这里的顺序从左到右显示对应的小部件。

   name / nameSize / hue / saturation / brightness
   是每个文件夹「名字、字号、颜色」的备份：
   平时以各小部件文件夹里的 文字配置.js 为准；
   只有那个文件被重写、里面的 folder 不见了（名字变回「文件名.txt」）时，
   才用这里的值把名字和颜色恢复回来，不会再被重置。
   在工作台点保存时，这里和各自的 文字配置.js 会一起更新。

   新增小部件：把小部件文件夹放进「小部件」里，再在这里加一项。
   ========================================================= */
window.PAGE_WIDGETS = [
  {
    "dir": "01_自我介绍",
    "name": "LIVE 2D模型定制",
    "nameSize": 30,
    "hue": 180,
    "saturation": 54,
    "brightness": 100
  },
  {
    "dir": "LIVE2D出道包",
    "name": "Vtuber 出道包",
    "nameSize": 42,
    "hue": 280,
    "saturation": 133,
    "brightness": 93
  },
  {
    "dir": "02_报价",
    "name": "立绘",
    "nameSize": 30,
    "hue": 158,
    "saturation": 167,
    "brightness": 127
  },
  {
    "dir": "插画",
    "name": "插画",
    "nameSize": 30,
    "hue": 14,
    "saturation": 97,
    "brightness": 128
  },
  {
    "dir": "Q版",
    "name": "Q版",
    "nameSize": 30,
    "hue": 317,
    "saturation": 160,
    "brightness": 107
  },
  {
    "dir": "角色设计",
    "name": "形象&服装设计",
    "nameSize": 30,
    "hue": 209,
    "saturation": 139,
    "brightness": 110
  },
  {
    "dir": "模板",
    "name": "YCH模板",
    "nameSize": 30,
    "hue": 274,
    "saturation": 73,
    "brightness": 100
  },
  {
    "dir": "委託作品使用與權益告知",
    "name": "使用與權益告知",
    "nameSize": 30,
    "hue": 346,
    "saturation": 200,
    "brightness": 100
  }
];
