Component({
  properties: {
    show: {
      type: Boolean,
      value: false
    }
  },
  methods: {
    onMaskTap() {
      this.triggerEvent('close');
    },
    goPhoto() {
      wx.navigateTo({ url: '/pages/record/photo/index' });
      this.triggerEvent('close');
    },
    goManual() {
      wx.navigateTo({ url: '/pages/record/manual/index' });
      this.triggerEvent('close');
    },
    goVoice() {
      wx.navigateTo({ url: '/pages/record/voice/index' });
      this.triggerEvent('close');
    }
  }
});
