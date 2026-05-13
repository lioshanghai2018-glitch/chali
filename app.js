App({
  globalData: {
    currentBookId: null,
    searchName: '',
    voiceResult: null,
    ocrPhotos: [],
    ocrResults: [],
    needPassword: false,
    isUnlocked: false
  },
  onLaunch(options) {
    // 处理邀请好友
    if (options.query && options.query.inviter) {
      const inviterCount = (wx.getStorageSync('inviterCount') || 0) + 1;
      wx.setStorageSync('inviterCount', inviterCount);
      wx.showToast({ title: '感谢邀请，已记录', icon: 'none' });
    }
  }
});
