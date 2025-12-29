// 最简单版本 - 保存为 login.js 运行: node login.js

// 登录获取 token
async function login() {
    try {
      let token='a860dba5642ea3fc2d46bb4274987fa2';
      
      // 如果有 token，测试接口
      if (token) {
    
        console.log('\n获取到的 token:', token);
        
        // 测试 events 接口
        const eventsRes = await fetch('http://localhost:3000/api/v1/channels', {
          headers: { 'X-BLACKCAT-TOKEN': token }
        });
        
        const eventsData = await eventsRes.json();
        console.log('\nEvents 接口结果:', eventsData);
      }
      
    } catch (error) {
      console.log('错误:', error.message);
    }
  }
  
  login();