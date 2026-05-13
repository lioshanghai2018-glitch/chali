const { books } = require('../../../utils/mock.js');

Page({
  data: {
    books: books,
    selectedBook: null,
    direction: 'receive',
    name: '',
    amount: '',
    remark: '',
    addedList: [],
    showBookPicker: false
  },
  onLoad() {
    this.setData({ selectedBook: books[0] });
  },
  onDirectionChange(e) {
    const direction = e.currentTarget.dataset.direction;
    this.setData({ direction });
  },
  onNameInput(e) {
    this.setData({ name: e.detail.value });
  },
  onAmountInput(e) {
    this.setData({ amount: e.detail.value });
  },
  onRemarkInput(e) {
    this.setData({ remark: e.detail.value });
  },
  toggleBookPicker() {
    this.setData({ showBookPicker: !this.data.showBookPicker });
  },
  selectBook(e) {
    const book = e.currentTarget.dataset.book;
    this.setData({ selectedBook: book, showBookPicker: false });
  },
  onContinueAdd() {
    if (!this.data.name || !this.data.amount) {
      wx.showToast({ title: '请输入姓名和金额', icon: 'none' });
      return;
    }
    const newItem = {
      id: Date.now(),
      name: this.data.name,
      amount: parseFloat(this.data.amount),
      remark: this.data.remark,
      direction: this.data.direction
    };
    this.setData({
      addedList: [...this.data.addedList, newItem],
      name: '',
      amount: '',
      remark: ''
    });
  },
  onRemoveItem(e) {
    const index = e.currentTarget.dataset.index;
    const addedList = this.data.addedList.filter((_, i) => i !== index);
    this.setData({ addedList });
  },
  onSaveAll() {
    if (this.data.addedList.length === 0) {
      wx.showToast({ title: '请先添加记录', icon: 'none' });
      return;
    }
    wx.showToast({ title: `已保存${this.data.addedList.length}条记录`, icon: 'none' });
    setTimeout(() => {
      wx.navigateBack();
    }, 2000);
  },
  navigateBack() {
    wx.navigateBack();
  }
});
