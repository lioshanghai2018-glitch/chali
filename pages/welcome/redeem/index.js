Page({
  data: {
    code: '',
    loading: false,
    error: ''
  },
  onLoad(options) {
    // 如果URL带有invite_code，这是通过邀请链接进入的
    if (options.invite_code) {
      this.setData({ code: options.invite_code });
    }
  },
  onCodeInput(e) {
    this.setData({
      code: e.detail.value.toUpperCase(),
      error: ''
    });
  },
  onRedeem() {
    const { code } = this.data;
    if (!code || code.length < 8) {
      this.setData({ error: '请输入8位兑换码' });
      return;
    }

    this.setData({ loading: true, error: '' });

    // 实际API调用
    // wx.request({
    //   url: '/api/membership/redeem',
    //   method: 'POST',
    //   data: { code },
    //   success: (res) => {
    //     if (res.data.success) {
    //       wx.showModal({
    //         title: '兑换成功',
    //         content: '已获得21天会员，赶快去记录礼金吧！',
    //         showCancel: false,
    //         success: () => {
    //           wx.navigateBack();
    //         }
    //       });
    //     } else {
    //       this.setData({ error: res.data.message || '兑换失败', loading: false });
    //     }
    //   },
    //   fail: () => {
    //     this.setData({ error: '网络错误，请重试', loading: false });
    //   }
    // });

    // 模拟成功
    setTimeout(() => {
      wx.showModal({
        title: '兑换成功',
        content: '已获得21天会员，赶快去记录礼金吧！',
        showCancel: false,
        success: () => {
          wx.navigateBack();
        }
      });
    }, 1000);
  },
  onBack() {
    wx.navigateBack();
  }
});