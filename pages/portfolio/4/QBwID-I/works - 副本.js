/** ================================================
 *  复古像素作品集配置文件 (works.js)
 *  本文件由「作品集管理工作台」自动生成。
 *  建议以后都用工作台维护，不要手动改这里。
 * ================================================ */

const DEBUG = false;
const HOME_URL = "../../../../ceshi/6/index.html";
const SECRET_VIDEO = "assets/Never Gonna Give You Up-h264.mp4";

function generatePlaceholder(text, bgColor, textColor) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300">
    <rect width="400" height="300" fill="${bgColor}"/>
    <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
    <path d="M 20 0 L 0 0 0 20" fill="none" stroke="${textColor}" stroke-width="0.5" opacity="0.15"/></pattern>
    <rect width="400" height="300" fill="url(#grid)"/>
    <circle cx="200" cy="130" r="45" fill="none" stroke="${textColor}" stroke-width="3"/>
    <text x="200" y="135" font-family="monospace" font-size="20" font-weight="bold" fill="${textColor}" text-anchor="middle" dominant-baseline="middle">${text}</text>
    <text x="200" y="220" font-family="sans-serif" font-size="12" fill="${textColor}" opacity="0.7" text-anchor="middle">点击查看详情</text>
  </svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

const WORKS = {
  "LIVE2D": [
    // LIVE2D-01
    {
      thumb: "assets/live2d/s1.png",
      full: "assets/live2d/01.mp4",
      note: "模型师：玥"
    },
    // LIVE2D-02
    {
      thumb: "assets/live2d/suolue-02.jpg",
      full: "assets/live2d/02.mp4",
      note: "模型师：不具名"
    },
    // LIVE2D-03
    {
      thumb: "assets/LIVE2D/suolue-03.png",
      full: "assets/LIVE2D/03.mp4",
      note: "模型师：玥"
    },
    // LIVE2D-04
    {
      thumb: "assets/LIVE2D/suolue-08.png",
      full: "assets/LIVE2D/08.mp4",
      note: "模型师：鱼紫"
    },
    // LIVE2D-05
    {
      thumb: "assets/LIVE2D/suolue-07.png",
      full: "assets/LIVE2D/07.mp4",
      note: "模型师：鱼紫"
    },
    // LIVE2D-06
    {
      thumb: "assets/live2d/suolue-05.png",
      full: "assets/live2d/05.mp4",
      note: "模型师：缘青青青"
    },
    // LIVE2D-07
    {
      thumb: "assets/LIVE2D/suolue-04.png",
      full: "assets/LIVE2D/04.mp4",
      note: "模型师：西豆籽"
    },
    // LIVE2D-08
    {
      thumb: "assets/LIVE2D/suolue-08.png",
      full: "assets/LIVE2D/08.mp4",
      note: "模型师：南岸瑠花"
    }
  ],
  "立绘": [
    // 立绘-01
    {
      thumb: "assets/立绘/suolue-3.png",
      full: "assets/立绘/3.png"
    },
    // 立绘-02
    {
      thumb: "assets/立绘/suolue-4.png",
      full: "assets/立绘/4.png"
    },
    // 立绘-03
    {
      thumb: "assets/立绘/suolue-1.png",
      full: "assets/立绘/1.png"
    },
    // 立绘-04
    {
      thumb: "assets/立绘/suolue-2.png",
      full: "assets/立绘/2.png"
    },
    // 立绘-05
    {
      thumb: "assets/立绘/suolue-5.png",
      full: "assets/立绘/5.png"
    },
    // 立绘-06
    {
      thumb: "assets/立绘/suolue-06.png",
      full: "assets/立绘/06.png"
    },
    // 立绘-07
    {
      thumb: "assets/立绘/suolue-07.png",
      full: "assets/立绘/07.png"
    },
    // 立绘-08
    {
      thumb: "assets/立绘/suolue-08.png",
      full: "assets/立绘/08.png"
    },
    // 立绘-09
    {
      thumb: "assets/立绘/suolue-13.png",
      full: "assets/立绘/13.png"
    },
    // 立绘-10
    {
      thumb: "assets/立绘/suolue-09.png",
      full: "assets/立绘/09.png"
    },
    // 立绘-11
    {
      thumb: "assets/立绘/suolue-10.png",
      full: "assets/立绘/10.png"
    },
    // 立绘-12
    {
      thumb: "assets/立绘/suolue-11.png",
      full: "assets/立绘/11.png"
    }
  ],
  "插画": [
    // 插画-01
    {
      thumb: "assets/插画/suolue-01.png",
      full: "assets/插画/01.png"
    },
    // 插画-02
    {
      thumb: "assets/插画/suolue-02.png",
      full: "assets/插画/02.png"
    },
    // 插画-03
    {
      thumb: "assets/插画/suolue-03.png",
      full: "assets/插画/03.jpg"
    },
    // 插画-04
    {
      thumb: "assets/插画/suolue-04.png",
      full: "assets/插画/04.png"
    },
    // 插画-05
    {
      thumb: "assets/插画/suolue-05.png",
      full: "assets/插画/05.png"
    },
    // 插画-06
    {
      thumb: "assets/插画/suolue-07.png",
      full: "assets/插画/07.png"
    },
    // 插画-07
    {
      thumb: "assets/插画/suolue-08.png",
      full: "assets/插画/08.png"
    },
    // 插画-08
    {
      thumb: "assets/插画/suolue-09.png",
      full: "assets/插画/09.png"
    },
    // 插画-09
    {
      thumb: "assets/插画/suolue-12.png",
      full: "assets/插画/12.jpg"
    },
    // 插画-10
    {
      thumb: "assets/插画/suolue-06.png",
      full: "assets/插画/06.jpg"
    },
    // 插画-11
    {
      thumb: "assets/插画/suolue-10.png",
      full: "assets/插画/10.png"
    },
    // 插画-12
    {
      thumb: "assets/插画/suolue-11.png",
      full: "assets/插画/11.png"
    },
    // 插画-13
    {
      thumb: "assets/插画/suolue-13.png",
      full: "assets/插画/13.png"
    },
    // 插画-14
    {
      thumb: "assets/插画/suolue-14.png",
      full: "assets/插画/14.png"
    },
    // 插画-15
    {
      thumb: "assets/插画/suolue-15.png",
      full: "assets/插画/15.png"
    },
    // 插画-16
    {
      thumb: "assets/插画/suolue-16.png",
      full: "assets/插画/16.png"
    },
    // 插画-17
    {
      thumb: "assets/插画/suolue-17.png",
      full: "assets/插画/17.png"
    },
    // 插画-18
    {
      thumb: "assets/插画/suolue-18.png",
      full: "assets/插画/18.png"
    },
    // 插画-19
    {
      thumb: "assets/插画/suolue-19.png",
      full: "assets/插画/19.png"
    },
    // 插画-20
    {
      thumb: "assets/插画/suolue-20.png",
      full: "assets/插画/20.png"
    },
    // 插画-21
    {
      thumb: "assets/插画/suolue-21.png",
      full: "assets/插画/21.png"
    },
    // 插画-22
    {
      thumb: "assets/插画/suolue-22.png",
      full: "assets/插画/22.png"
    }
  ],
  "Q版": [
    // Q版-01
    {
      thumb: "assets/Q版/suolue-03.png",
      full: "assets/Q版/03.png"
    },
    // Q版-02
    {
      thumb: "assets/Q版/suolue-01.png",
      full: "assets/Q版/01.png"
    },
    // Q版-03
    {
      thumb: "assets/Q版/suolue-02.png",
      full: "assets/Q版/02.png"
    },
    // Q版-04
    {
      thumb: "assets/Q版/suolue-04.png",
      full: "assets/Q版/04.jpg"
    },
    // Q版-05
    {
      thumb: "assets/Q版/suolue-05.png",
      full: "assets/Q版/05.jpg"
    },
    // Q版-06
    {
      thumb: "assets/Q版/suolue-06.png",
      full: "assets/Q版/06.png"
    },
    // Q版-07
    {
      thumb: "assets/Q版/suolue-07.png",
      full: "assets/Q版/07.png"
    },
    // Q版-08
    {
      thumb: "assets/Q版/suolue-08.png",
      full: "assets/Q版/08.png"
    },
    // Q版-09
    {
      thumb: "assets/Q版/suolue-09.png",
      full: "assets/Q版/09.png"
    }
  ],
  "角色设计": [
    // 角色设计-01
    {
      thumb: "assets/角色设计/suolue-04.png",
      full: "assets/角色设计/04.png"
    },
    // 角色设计-02
    {
      thumb: "assets/角色设计/suolue-01.png",
      full: "assets/角色设计/01.jpg"
    },
    // 角色设计-03
    {
      thumb: "assets/角色设计/suolue-13.png",
      full: "assets/角色设计/13.png"
    },
    // 角色设计-04
    {
      thumb: "assets/角色设计/suolue-12.png",
      full: "assets/角色设计/12.jpg"
    },
    // 角色设计-05
    {
      thumb: "assets/角色设计/suolue-03.png",
      full: "assets/角色设计/03.png"
    },
    // 角色设计-06
    {
      thumb: "assets/角色设计/suolue-05.png",
      full: "assets/角色设计/05.png"
    },
    // 角色设计-07
    {
      thumb: "assets/角色设计/suolue-02.png",
      full: "assets/角色设计/02.png"
    },
    // 角色设计-08
    {
      thumb: "assets/角色设计/suolue-06.png",
      full: "assets/角色设计/06.jpg"
    },
    // 角色设计-09
    {
      thumb: "assets/角色设计/suolue-07.png",
      full: "assets/角色设计/07.png"
    },
    // 角色设计-10
    {
      thumb: "assets/角色设计/suolue-08.png",
      full: "assets/角色设计/08.png"
    },
    // 角色设计-11
    {
      thumb: "assets/角色设计/suolue-09.png",
      full: "assets/角色设计/09.png"
    },
    // 角色设计-12
    {
      thumb: "assets/角色设计/suolue-10.png",
      full: "assets/角色设计/10.jpg"
    },
    // 角色设计-13
    {
      thumb: "assets/角色设计/suolue-11.png",
      full: "assets/角色设计/11.png"
    }
  ]
};