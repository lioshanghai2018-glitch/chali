const { records } = require('../../../utils/mock.js');

Page({
  data: {
    searchName: '',
    receiveList: [],
    giveList: [],
    receiveTotal: 0,
    giveTotal: 0
  },
  onLoad(options) {
    const name = decodeURIComponent(options.name || '');
    this.setData({ searchName: name });
    this.searchRecords(name);
  },
  searchRecords(name) {
    const receiveList = records.filter(r => r.name === name && r.direction === 'receive');
    const giveList = records.filter(r => r.name === name && r.direction === 'give');
    const receiveTotal = receiveList.reduce((sum, r) => sum + r.amount, 0);
    const giveTotal = giveList.reduce((sum, r) => sum + r.amount, 0);
    this.setData({ receiveList, giveList, receiveTotal, giveTotal });
  },
  onSpeakTap() {
    const text = `${this.data.searchName}，共${this.data.receiveList.length + this.data.giveList.length}笔记录，收礼${this.data.receiveTotal}元，随礼${this.data.giveTotal}元`;
    wx.showToast({ title: text, icon: 'none' });
  },
  navigateBack() {
    wx.navigateBack();
  }
});
