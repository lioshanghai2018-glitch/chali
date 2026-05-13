Page({
  data: {
    isVip: false,
    redeemCode: ''
  },
  onLoad() {
    const membership = wx.getStorageSync('membership') || {};
    const today = new Date().toISOString().split('T')[0];
    const isVip = membership.level === 'vip' && membership.expireDate >= today;
    this.setData({ isVip });
  },
  goBack() {
    wx.navigateBack();
  },
  onRedeemInput(e) {
    this.setData({ redeemCode: e.detail.value });
  },
  onRedeem() {
    const code = this.data.redeemCode.trim();
    if (!code) {
      wx.showToast({ title: '请输入兑换码', icon: 'none' });
      return;
    }
    let expireDate = new Date();
    if (code === 'FREE1MONTH') {
      expireDate.setMonth(expireDate.getMonth() + 1);
      wx.setStorageSync('membership', {
        level: 'vip',
        planType: '兑换码',
        expireDate: expireDate.toISOString().split('T')[0]
      });
      wx.showToast({ title: '兑换成功，已获得1个月会员', icon: 'none' });
      this.setData({ isVip: true, redeemCode: '' });
    } else if (code === 'FREE1YEAR') {
      expireDate.setFullYear(expireDate.getFullYear() + 1);
      wx.setStorageSync('membership', {
        level: 'vip',
        planType: '兑换码',
        expireDate: expireDate.toISOString().split('T')[0]
      });
      wx.showToast({ title: '兑换成功，已获得1年会员', icon: 'none' });
      this.setData({ isVip: true, redeemCode: '' });
    } else {
      wx.showToast({ title: '兑换码无效或已使用', icon: 'none' });
    }
  },
  onInviteFriends() {
    const userInfo = wx.getStorageSync('userInfo') || {};
    wx.shareAppMessage({
      title: '查礼 - 记录每一份人情往来',
      path: '/pages/welcome/index?inviter=' + (userInfo.openid || '')
    });
  },
  onSubscribe() {
    const expireDate = new Date();
    expireDate.setMonth(expireDate.getMonth() + 1);
    wx.setStorageSync('membership', {
      level: 'vip',
      planType: '连续包月',
      expireDate: expireDate.toISOString().split('T')[0]
    });
    wx.showToast({ title: '会员开通成功', icon: 'none' });
    this.setData({ isVip: true });
  }
});