const { books } = require('../../../utils/mock.js');

Page({
  data: {
    results: [],
    photoCount: 0,
    selectedBook: null,
    showEditModal: false,
    editIndex: -1,
    editName: '',
    editAmount: ''
  },
  onLoad() {
    const app = getApp();
    const results = app.globalData.ocrResults || [];
    const photos = app.globalData.ocrPhotos || [];
    this.setData({
      results,
      photoCount: photos.length,
      selectedBook: books[0]
    });
  },
  onEdit(e) {
    const index = e.currentTarget.dataset.index;
    const item = this.data.results[index];
    this.setData({
      editIndex: index,
      editName: item.name,
      editAmount: String(item.amount),
      showEditModal: true
    });
  },
  onDelete(e) {
    const index = e.currentTarget.dataset.index;
    const results = this.data.results.filter((_, i) => i !== index);
    this.setData({ results });
  },
  closeEditModal() {
    this.setData({ showEditModal: false, editIndex: -1 });
  },
  onEditConfirm() {
    const { editIndex, editName, editAmount } = this.data;
    if (editIndex >= 0) {
      const results = [...this.data.results];
      results[editIndex] = {
        ...results[editIndex],
        name: editName,
        amount: parseFloat(editAmount) || 0
      };
      this.setData({ results, showEditModal: false });
    }
  },
  onAddMissed() {
    const newItem = { id: Date.now(), name: '', amount: 0 };
    this.setData({ results: [...this.data.results, newItem] });
  },
  onSave() {
    const count = this.data.results.length;
    wx.showToast({ title: `已录入${count}条记录`, icon: 'none' });
    setTimeout(() => {
      wx.navigateBack();
    }, 2000);
  },
  navigateBack() {
    wx.navigateBack();
  }
});
