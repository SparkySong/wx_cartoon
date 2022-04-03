// pages/search/search.js
Page({

  /**
   * 页面的初始数据
   */
  data: {

  },
  goX(){
    wx.navigateTo({
      url: '../../packageA/xiaoxin/xiaoxin',
    })
  },
  goH(){ //火影忍者
    wx.navigateTo({
      url: '../../packageA/huoying/huoying',
    })
    wx.setNavigationBarTitle({
      title: '火影忍者'
    })
  },
  goM(){ //名侦探柯南
    wx.navigateTo({
      url: '../../packageA/kenan/kenan',
    })
    wx.setNavigationBarTitle({
      title: '名侦探柯南'
    })
  },
  goD(){  //斗罗大陆
    wx.navigateTo({
      url: '../../packageA/douluo/douluo',
    })
    wx.setNavigationBarTitle({
      title: '斗罗大陆'
    })
  },
  goQ(){//秦时明月
    wx.navigateTo({
      url: '../../packageA/qingshi/qingshi',
    })
    wx.setNavigationBarTitle({
      title: '秦时明月'
    })
  },
  goMd(){//魔道祖师
    wx.navigateTo({
      url: '../../packageA/modao/modao',
    })
    wx.setNavigationBarTitle({
      title: '魔道祖师'
    })
  },
  goY(){//一人之下
    wx.navigateTo({
      url: '../../packageA/huoying/huoying',
    })
    wx.setNavigationBarTitle({
      title: '一人之下'
    })
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {

  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady: function () {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow: function () {

  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide: function () {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload: function () {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh: function () {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom: function () {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage: function () {

  }
})