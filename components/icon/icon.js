// components/icon/icon.js
Component({
  options: {
    addGlobalClass: true,
  },
  
  properties: {
    // 图标类型
    type: {
      type: String,
      value: ''
    },
    
    // 自定义类名
    customClass: {
      type: String,
      value: ''
    },
    
    // 自定义样式
    customStyle: {
      type: String,
      value: ''
    }
  },
  
  data: {
    iconText: ''
  },
  
  observers: {
    'type': function(type) {
      this.setIconText(type);
    }
  },
  
  methods: {
    setIconText(type) {
      const iconMap = {
        'qq': '\\e600',
        'github': '\\e601',
        'gitee': '\\e602',
        'calendar': '\\e603',
        'inbox': '\\e604',
        'eye': '\\e605',
        'comment': '\\e606',
        'heart': '\\e607',
        'heart-o': '\\e608',
        'share': '\\e609',
        'bookmark': '\\e60a',
        'bell': '\\e60b',
        'chart': '\\e60c',
        'arrow-down': '\\e60d',
        'arrow-right': '\\e60e',
        'file': '\\e60f',
        'weibo': '\\e610',
        'zhiding': '\\e611',
        'tag': '\\e612'
      };
      
      this.setData({
        iconText: iconMap[type] || ''
      });
    }
  }
})