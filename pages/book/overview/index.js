const { books, records: allRecords } = require('../../../utils/mock.js');

Page({
  data: {
    totalIn: 0,
    totalInCount: 0,
    totalOut: 0,
    totalOutCount: 0,
    balance: 0,
    balanceText: '',
    balanceColor: '',
    searchValue: '',
    personList: [],
    filteredList: []
  },
  onLoad() {
    this.loadData();
  },
  loadData() {
    let totalIn = 0;
    let totalInCount = 0;
    let totalOut = 0;
    let totalOutCount = 0;

    // 按姓名汇总
    const personMap = {};

    allRecords.forEach(r => {
      if (r.direction === 'in') {
        totalIn += r.amount;
        totalInCount++;
      } else {
        totalOut += r.amount;
        totalOutCount++;
      }

      if (!personMap[r.name]) {
        personMap[r.name] = { name: r.name, inAmount: 0, inCount: 0, outAmount: 0, outCount: 0 };
      }
      if (r.direction === 'in') {
        personMap[r.name].inAmount += r.amount;
        personMap[r.name].inCount++;
      } else {
        personMap[r.name].outAmount += r.amount;
        personMap[r.name].outCount++;
      }
    });

    // 转换为数组并计算差额
    const personList = Object.values(personMap).map(p => ({
      ...p,
      balance: p.inAmount - p.outAmount
    })).sort((a, b) => Math.abs(b.balance) - Math.abs(a.balance));

    const balance = totalIn - totalOut;

    this.setData({
      totalIn,
      totalInCount,
      totalOut,
      totalOutCount,
      balance,
      balanceText: balance >= 0 ? `+¥${balance.toLocaleString()}` : `-¥${Math.abs(balance).toLocaleString()}`,
      balanceColor: balance >= 0 ? '#27AE60' : '#C0392B',
      personList,
      filteredList: personList
    });
  },
  onSearchInput(e) {
    const keyword = e.detail.value.trim();
    if (keyword) {
      const filtered = this.data.personList.filter(p => p.name.includes(keyword));
      this.setData({ searchValue: e.detail.value, filteredList: filtered });
    } else {
      this.setData({ searchValue: '', filteredList: this.data.personList });
    }
  },
  goSearchResult(e) {
    const name = e.currentTarget.dataset.name;
    const app = getApp();
    if (app.globalData) {
      app.globalData.searchName = name;
    }
    wx.navigateTo({ url: '/pages/search/result/index?name=' + encodeURIComponent(name) });
  },
  formatAmount(amount) {
    return amount.toLocaleString();
  }
});