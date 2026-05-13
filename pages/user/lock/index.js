Page({
  data: {
    password: '',
    showError: false
  },
  onKeyTap(e) {
    const key = e.currentTarget.dataset.key;
    if (this.data.password.length < 6) {
      const newPassword = this.data.password + key;
      this.setData({ password: newPassword, showError: false });

      if (newPassword.length === 6) {
        this.checkPassword(newPassword);
      }
    }
  },
  onKeyDelete() {
    if (this.data.password.length > 0) {
      const newPassword = this.data.password.slice(0, -1);
      this.setData({ password: newPassword, showError: false });
    }
  },
  checkPassword(password) {
    const savedPassword = wx.getStorageSync('privacyPassword');
    if (password === savedPassword) {
      const app = getApp();
      app.globalData.isUnlocked = true;
      app.globalData.needPassword = false;
      wx.switchTab({
        url: '/pages/index/index/index'
      });
    } else {
      this.setData({ showError: true, password: '' });
    }
  }
});
