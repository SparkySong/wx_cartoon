Page({

  /**
   * 页面的初始数据
   */
  data: {

  },
  gotoclassfiy() { //分类
    wx.navigateTo({
      url: '../../packageA/sort/sort',
    })
    wx.setNavigationBarTitle({
      title: '分类'
    })
  },
  listTap(){ //榜单
    
    wx.navigateTo({
      url: '../../packageA/list/list',
    })
    wx.setNavigationBarTitle({
      title: '榜单'
    })
  },
  endTap(){//完结
    wx.navigateTo({
      url: '../../packageA/entList/entList',
    })
    wx.setNavigationBarTitle({
      title: '完结'
    })
  },
  search() {
    console.log(3333)
    wx.navigateTo({
      url: '../../pages/search/search',
    })
    wx.setNavigationBarTitle({
      title: '搜索'
    })
  },
  gotohuoying: function () {
    wx.navigateTo({
      url: '../../packageA/huoying/huoying',
    })
  },
  gotokenan: function () {
    wx.navigateTo({
      url: '../../packageA/kenan/kenan',
    })
  },
  gotodouluo: function () {
    wx.navigateTo({
      url: '../../packageA/douluo/douluo',
    })
  },
  gotoqingshi: function () {
    wx.navigateTo({
      url: '../../packageA/qingshi/qingshi',
    })
  },
  gotomodao: function () {
    wx.navigateTo({
      url: '../../packageA/modao/modao',
    })
  },
  gotoyiren: function () {
    wx.navigateTo({
      url: '../../packageA/yiren/yiren',
    })
  },
  gotodoupo(){
    wx.navigateTo({
      url: '../../packageA/doupo/doupo',
    })
  },
  gotolabi(){
    wx.navigateTo({
      url: '../../packageA/xiaoxin/xiaoxin',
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