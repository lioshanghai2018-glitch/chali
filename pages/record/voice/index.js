const { books } = require('../../../utils/mock.js');

Page({
  data: {
    books: books,
    selectedBook: null,
    isRecording: false,
    voiceResults: [],
    showBookPicker: false
  },
  onLoad() {
    this.setData({ selectedBook: books[0] });
  },
  toggleBookPicker() {
    this.setData({ showBookPicker: !this.data.showBookPicker });
  },
  selectBook(e) {
    const book = e.currentTarget.dataset.book;
    this.setData({ selectedBook: book, showBookPicker: false });
  },
  onRecordStart() {
    this.setData({ isRecording: true });
    setTimeout(() => {
      this.onRecordEnd();
    }, 3000);
  },
  onRecordEnd() {
    this.setData({ isRecording: false });
    const mockResults = [
      { id: 1, name: '张三', amount: 500 },
      { id: 2, name: '李四', amount: 300 },
      { id: 3, name: '王五', amount: 800 }
    ];
    this.setData({ voiceResults: mockResults });
  },
  onManualSupplement() {
    wx.navigateTo({ url: '/pages/record/manual/index' });
  },
  onSave() {
    if (this.data.voiceResults.length === 0) {
      wx.showToast({ title: '请先语音录入', icon: 'none' });
      return;
    }
    wx.showToast({ title: `已保存${this.data.voiceResults.length}条记录`, icon: 'none' });
    setTimeout(() => {
      wx.navigateBack();
    }, 2000);
  },
  navigateBack() {
    wx.navigateBack();
  }
});
