Component({
  properties: {
    show: {
      type: Boolean,
      value: false
    }
  },
  data: {
    password: '',
    showError: false
  },
  methods: {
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
        this.setData({ password: '' });
        this.triggerEvent('onSuccess');
      } else {
        this.setData({ showError: true, password: '' });
      }
    }
  }
});
