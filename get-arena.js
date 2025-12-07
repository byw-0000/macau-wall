const fs = require('fs');

const CHANNEL_SLUG = 'group-4-aptyw8qfh3y';

async function fetchData() {
  console.log('🚀 开始抓取“高清预览版” (速度更快，不裂图)...');
  
  let allBlocks = [];
  let page = 1;
  let hasMore = true;

  while (allBlocks.length < 500 && hasMore) {
    console.log(`📡 正在扫描第 ${page} 页...`);
    
    const response = await fetch(`https://api.are.na/v2/channels/${CHANNEL_SLUG}/contents?per_page=100&page=${page}`);
    
    if (!response.ok) {
      console.error('❌ 网络错误');
      break;
    }

    const data = await response.json();
    const newBlocks = data.contents;

    if (newBlocks.length === 0) {
      hasMore = false;
      break;
    }

    // 过滤逻辑：必须有图片
    const validImages = newBlocks.filter(block => {
      return block.image && block.image.display && block.image.display.url;
    });
    
    allBlocks = allBlocks.concat(validImages);
    console.log(`   ✅ 本页获取 ${validImages.length} 张图片`);
    
    page++;
  }

  console.log('✨ 抓取结束，正在生成数据...');

  const formattedData = allBlocks.map((block, index) => ({
    id: index + 1,
    // --- 核心修改在这里 ---
    // 以前是 block.image.original.url (原图，容易挂)
    // 现在改用 block.image.display.url (高清预览图，非常稳)
    url: block.image.display.url, 
    text: block.description || block.title || 'No Content', 
    desc: block.created_at ? `上传时间: ${block.created_at.substring(0, 10)}` : 'DATE UNKNOWN', 
    type: 'image'
  }));

  try {
      fs.writeFileSync('src/app/data.json', JSON.stringify(formattedData, null, 2));
      console.log(`🎉 修复完成！已切换为“高清预览图源”，共 ${formattedData.length} 张。`);
  } catch (error) {
      fs.writeFileSync('app/data.json', JSON.stringify(formattedData, null, 2));
      console.log(`🎉 (备用路径) 修复完成！`);
  }
}

fetchData();