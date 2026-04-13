const fs = require('fs');
const https = require('https');
const path = require('path');

const LOGO_DIR = path.join(__dirname, 'assets', 'logos');

if (!fs.existsSync(LOGO_DIR)) {
  fs.mkdirSync(LOGO_DIR, { recursive: true });
}

// 常见平台及其对应域名映射表
const platforms = {
  // 社交与内容平台
  'qq': 'qq.com',
  'douyin': 'douyin.com',
  'kuaishou': 'kuaishou.com',
  'xiaohongshu': 'xiaohongshu.com',
  'zhihu': 'zhihu.com',
  'bilibili': 'bilibili.com',

  // 电商购物
  'taobao': 'taobao.com',
  'tmall': 'tmall.com',
  'jd': 'jd.com',
  'pinduoduo': 'pinduoduo.com',
  'meituan': 'meituan.com',
  'eleme': 'ele.me',
  'xianyu': 'goofish.com',

  // 支付金融
  'alipay': 'alipay.com',

  // 科技公司
  'baidu': 'baidu.com',
  'google': 'google.com',
  'apple': 'apple.com',
  'microsoft': 'microsoft.com',
  'github': 'github.com',
  'gitlab': 'gitlab.com',
  'huawei': 'huawei.com',
  'xiaomi': 'mi.com',

  // 国际平台
  'twitter': 'twitter.com',
  'facebook': 'facebook.com',
  'instagram': 'instagram.com',
  'youtube': 'youtube.com',
  'linkedin': 'linkedin.com',
  'whatsapp': 'whatsapp.com',
  'telegram': 'telegram.org',

  // 办公协作
  'notion': 'notion.so',
  'slack': 'slack.com',
  'discord': 'discord.com',
  'zoom': 'zoom.us',
  'dingtalk': 'dingtalk.com',

  // 游戏娱乐
  'steam': 'steampowered.com',
  'spotify': 'spotify.com',
  'netflix': 'netflix.com'
};

// 使用 Google Favicon 服务获取大尺寸图标 (更稳定)
const getLogoUrl = (domain) => `https://t3.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=http://${domain}&size=128`;

const downloadLogo = (name, domain) => {
  return new Promise((resolve) => {
    const filePath = path.join(LOGO_DIR, `${name}.png`);
    const file = fs.createWriteStream(filePath);
    
    https.get(getLogoUrl(domain), (response) => {
      // 检查是否下载成功 (200 OK)
      if (response.statusCode === 200) {
        response.pipe(file);
        file.on('finish', () => {
          file.close();
          console.log(`✅ 已下载: ${name}`);
          resolve(true);
        });
      } else {
        file.close();
        fs.unlinkSync(filePath); // 如果失败，删除创建的空文件
        console.log(`❌ 下载失败: ${name} (状态码: ${response.statusCode})`);
        resolve(false);
      }
    }).on('error', (err) => {
      fs.unlinkSync(filePath);
      console.log(`❌ 请求错误: ${name} (${err.message})`);
      resolve(false);
    });
  });
};

async function downloadAll() {
  console.log('开始下载常见平台 Logo...');
  for (const [name, domain] of Object.entries(platforms)) {
    await downloadLogo(name, domain);
    // 加一点延迟避免请求过快
    await new Promise(r => setTimeout(r, 200));
  }
  console.log('所有 Logo 下载任务执行完毕！');
}

downloadAll();