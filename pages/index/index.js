Page({

  /**
   * 页面的初始数据
   */
  data: {
    
  },
  search(){
console.log(3333)
wx.navigateTo({
  url: '../../pages/search/search',
})
wx.setNavigationBarTitle({
  title: '搜索'
})
  },
  gotohuoying:function(){
    wx.navigateTo({
      url: '../../pages/huoying/huoying',
    })
  },
  gotokenan:function(){
    wx.navigateTo({
      url: '../../pages/kenan/kenan',
    })
  },
  gotodouluo:function(){
    wx.navigateTo({
      url: '../../pages/douluo/douluo',
    })
  },
  gotoqingshi:function(){
    wx.navigateTo({
      url: '../../pages/qingshi/qingshi',
    })
  },
  gotomodao:function(){
    wx.navigateTo({
      url: '../../pages/modao/modao',
    })
  },
  gotoyiren:function(){
    wx.navigateTo({
      url: '../../pages/yiren/yiren',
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