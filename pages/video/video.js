// pages/video/video.js
Page({

  /**
   * 页面的初始数据
   */
  
  data: {
    movieList:[{
      create_time:'2022-4-1 20:25:23', title:'火影忍者',
      src: 'http://r9rkxbfor.hn-bkt.clouddn.com/1.mp4'
    },  {
      create_time:'2022-4-2 20:25:56', title:'带土',
      src: 'http://r9rkxbfor.hn-bkt.clouddn.com/2.mp4'
    },  {
      create_time:'2022-4-2 22:25:25', title:'蝎',
      src: 'http://r9rkxbfor.hn-bkt.clouddn.com/3.mp4'
    },  {
      create_time:'2022-4-3 05:22:33', title:'宇智波鼬',
      src: 'http://r9rkxbfor.hn-bkt.clouddn.com/4.mp4'
    }]    

  },
  onReady:function(){
    const TxvContext = requirePlugin('tencentvideo')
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