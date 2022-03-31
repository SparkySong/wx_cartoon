// pages/video/video.js
Page({

  /**
   * 页面的初始数据
   */
  
  data: {
    movieList:[{
      create_time:'2019-8-25 20:25:23', title:'卡卡西',
      src: 'http://wxsnsdy.tc.qq.com/105/20210/snsdyvideodownload?filekey=30280201010421301f0201690402534804102ca905ce620b1241b726bc41dcff44e00204012882540400&bizid=1023&hy=SH&fileparam=302c020101042530230204136ffd93020457e3c4ff02024ef202031e8d7f02030f42400204045a320a0201000400'
    },  {
      create_time:'2017-7-5 17:50:23', title:'带土',
      src: 'http://127.0.0.1:3000/l.mp4'
    },  {
      create_time:'2018-8-25 14:50:33', title:'蝎',
      src: 'http://127.0.0.1:3000/xie.mp4'
    },  {
      create_time:'2020-10-5 19:50:53', title:'宇智波鼬',
      src: 'http://127.0.0.1:3000/q.mp4'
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