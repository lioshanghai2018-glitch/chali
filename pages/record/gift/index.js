const mock = require('../../../utils/mock.js');

Page({
  data: {
    hostName: '',
    amount: '',
    date: '',
    recentGifts: []
  },
  onLoad() {
    const now = new Date();
    const dateStr = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
    this.setData({ date: dateStr });
    this.loadRecentGifts();
  },
  loadRecentGifts() {
    const giveRecords = mock.records.filter(r => r.direction === 'give').slice(0, 3);
    const recentGifts = giveRecords.map(r => {
      return {
        ...r,
        typeName: r.remark || '其他'
      };
    });
    this.setData({ recentGifts });
  },
  onHostNameInput(e) {
    this.setData({ hostName: e.detail.value });
  },
  onAmountInput(e) {
    this.setData({ amount: e.detail.value });
  },
  onQuickAmount(e) {
    const amount = e.currentTarget.dataset.amount;
    this.setData({ amount });
  },
  onDateChange(e) {
    this.setData({ date: e.detail.value });
  },
  onSubmit() {
    if (!this.data.hostName || !this.data.amount) {
      wx.showToast({ title: '请填写完整信息', icon: 'none' });
      return;
    }
    wx.showToast({ title: '已记录', icon: 'none' });
    this.setData({
      hostName: '',
      amount: ''
    });
  },
  navigateBack() {
    wx.navigateBack();
  }
});