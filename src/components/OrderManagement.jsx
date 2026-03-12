import React, { useState, useEffect } from 'react'

function OrderManagement({ userVoice, selectedSong, generatedAudio }) {
  const [orderStatus, setOrderStatus] = useState('ready_to_download')
  const [downloadCount, setDownloadCount] = useState(0)

  const orderDetails = {
    orderId: 'CLAW' + Date.now().toString().slice(-6),
    product: selectedSong?.title,
    artist: selectedSong?.artist,
    price: selectedSong?.price || 29.9,
    createdAt: new Date().toLocaleString('zh-CN'),
    downloadLink: generatedAudio,
    validUntil: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleString('zh-CN'), // 7天有效期
    maxDownloads: 3 // 最多下载3次
  }

  // 检查是否是通过小红书链接访问
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search)
    const fromXhs = urlParams.get('from') === 'xiaohongshu'
    
    if (fromXhs) {
      console.log('用户通过小红书链接访问')
      // 可以记录访问来源等统计信息
    }
  }, [])

  const handleDownload = () => {
    if (downloadCount >= orderDetails.maxDownloads) {
      alert(`下载次数已达上限（${orderDetails.maxDownloads}次），请联系客服获取新链接`)
      return
    }

    // 模拟下载
    const link = document.createElement('a')
    link.href = orderDetails.downloadLink
    link.download = `ClawAI_${selectedSong?.title}_${orderDetails.orderId}.mp3`
    link.click()
    
    // 记录下载次数
    setDownloadCount(prev => prev + 1)
    console.log(`用户下载了订单 ${orderDetails.orderId}，第${downloadCount + 1}次下载`)
    
    if (downloadCount + 1 === orderDetails.maxDownloads) {
      setTimeout(() => {
        alert('🎉 下载完成！感谢使用Claw AI声音定制服务')
      }, 500)
    }
  }

  const handleShare = () => {
    const shareText = `🎵 我刚用AI唱了《${selectedSong?.title}》，快来听听我的作品！ #AI声音定制 #ClawAI`
    
    if (navigator.share) {
      navigator.share({
        title: '我的AI声音作品',
        text: shareText,
        url: window.location.href
      })
    } else {
      navigator.clipboard.writeText(shareText + ' ' + window.location.href)
      alert('分享文案已复制到剪贴板！分享后可获得优惠券奖励')
    }
  }

  return (
    <div className="order-management">
      <h2>🎵 作品已生成</h2>
      
      <div className="order-summary">
        <div className="summary-card">
          <h3>订单详情</h3>
          <div className="order-info">
            <p><strong>订单号：</strong>{orderDetails.orderId}</p>
            <p><strong>作品：</strong>《{orderDetails.product}》</p>
            <p><strong>原唱：</strong>{orderDetails.artist}</p>
            <p><strong>生成时间：</strong>{orderDetails.createdAt}</p>
            <p><strong>下载次数：</strong>{downloadCount}/{orderDetails.maxDownloads}</p>
          </div>
        </div>

        <div className="price-breakdown">
          <h3>服务信息</h3>
          <div className="price-item">
            <span>服务价格</span>
            <span>¥{orderDetails.price}</span>
          </div>
          <div className="price-item">
            <span>有效期</span>
            <span>7天</span>
          </div>
          <div className="price-item">
            <span>下载次数</span>
            <span>{orderDetails.maxDownloads}次</span>
          </div>
          <div className="price-item total">
            <span><strong>服务状态</strong></span>
            <span><strong>✅ 已支付</strong></span>
          </div>
        </div>
      </div>

      <div className="completed-section">
        <div className="success-message">
          <div className="success-icon">🎉</div>
          <h3>AI声音定制完成！</h3>
          <p>您的专属音乐作品已准备就绪</p>
        </div>

        <div className="download-info">
          <p><strong>有效期至：</strong>{orderDetails.validUntil}</p>
          <p><strong>剩余下载：</strong>{orderDetails.maxDownloads - downloadCount}次</p>
          <p className="notice">💡 链接7天内有效，最多下载{orderDetails.maxDownloads}次</p>
        </div>

        <div className="action-buttons">
          <button className="download-btn" onClick={handleDownload}>
            ⬇️ 下载作品 ({downloadCount}/{orderDetails.maxDownloads})
          </button>
          <button className="share-btn" onClick={handleShare}>
            📤 分享到小红书
          </button>
        </div>

        <div className="bonus-section">
          <h4>🎁 分享奖励</h4>
          <p>将作品分享到小红书并@我们，下次购买可享受<strong>8折优惠</strong>！</p>
          <button className="get-coupon-btn" onClick={() => {
            const shareText = `🎵 我刚用Claw AI定制了《${selectedSong?.title}》，效果太棒了！推荐大家试试～ #AI声音定制 #ClawAI`
            navigator.clipboard.writeText(shareText)
            alert('分享文案已复制，发布到小红书后截图发给客服即可享受优惠！')
          }}>
            复制分享文案
          </button>
        </div>

        <div className="customer-service">
          <h4>💁 客服支持</h4>
          <p>如有问题，请联系小红书客服：<strong>@ClawAI客服</strong></p>
          <p>或添加微信：<strong>ClawAI_Service</strong></p>
        </div>
      </div>

      <style jsx>{`
        .order-management {
          max-width: 600px;
          margin: 0 auto;
        }

        h2 {
          text-align: center;
          color: #333;
          margin-bottom: 30px;
        }

        .order-summary {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin-bottom: 30px;
        }

        .summary-card, .price-breakdown {
          background: #f8f9ff;
          padding: 20px;
          border-radius: 10px;
          border-left: 4px solid #667eea;
        }

        .summary-card h3, .price-breakdown h3 {
          color: #667eea;
          margin-bottom: 15px;
        }

        .order-info p {
          margin: 8px 0;
          color: #666;
        }

        .price-item {
          display: flex;
          justify-content: space-between;
          margin: 10px 0;
          padding-bottom: 10px;
          border-bottom: 1px solid #eee;
        }

        .price-item.discount {
          color: #27ae60;
          font-weight: bold;
        }

        .price-item.total {
          border-bottom: none;
          border-top: 2px solid #667eea;
          padding-top: 10px;
          margin-top: 10px;
        }

        .payment-section {
          background: white;
          padding: 30px;
          border-radius: 10px;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }

        .coupon-section, .payment-methods {
          margin-bottom: 25px;
        }

        .coupon-input {
          display: flex;
          gap: 10px;
          margin: 10px 0;
        }

        .coupon-input input {
          flex: 1;
          padding: 10px;
          border: 1px solid #ddd;
          border-radius: 5px;
        }

        .coupon-input button {
          background: #667eea;
          color: white;
          border: none;
          padding: 10px 15px;
          border-radius: 5px;
          cursor: pointer;
        }

        .available-coupons {
          background: #fff3cd;
          padding: 10px;
          border-radius: 5px;
          font-size: 0.9rem;
          color: #856404;
        }

        .method-options {
          display: flex;
          gap: 15px;
          margin-top: 10px;
        }

        .method-option {
          display: flex;
          align-items: center;
          padding: 10px 15px;
          border: 2px solid #ddd;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .method-option.active {
          border-color: #667eea;
          background: #f0f4ff;
        }

        .method-option input {
          margin-right: 8px;
        }

        .pay-now-btn {
          width: 100%;
          background: #e74c3c;
          color: white;
          border: none;
          padding: 15px;
          border-radius: 8px;
          font-size: 1.1rem;
          font-weight: bold;
          cursor: pointer;
          margin-top: 20px;
        }

        .processing-section {
          text-align: center;
          padding: 40px;
        }

        .spinner {
          width: 50px;
          height: 50px;
          border: 4px solid #f3f3f3;
          border-top: 4px solid #667eea;
          border-radius: 50%;
          animation: spin 1s linear infinite;
          margin: 0 auto 20px;
        }

        .completed-section {
          text-align: center;
        }

        .success-message {
          background: #d4edda;
          color: #155724;
          padding: 20px;
          border-radius: 10px;
          margin-bottom: 20px;
        }

        .success-icon {
          font-size: 3rem;
          margin-bottom: 10px;
        }

        .download-info {
          background: #e7f3ff;
          padding: 15px;
          border-radius: 5px;
          margin: 20px 0;
          text-align: left;
        }

        .notice {
          font-size: 0.9rem;
          color: #666;
          margin-top: 10px;
        }

        .action-buttons {
          display: flex;
          gap: 15px;
          justify-content: center;
          margin: 25px 0;
        }

        .download-btn, .share-btn {
          padding: 12px 25px;
          border: none;
          border-radius: 25px;
          font-size: 1rem;
          cursor: pointer;
          font-weight: bold;
        }

        .download-btn {
          background: #27ae60;
          color: white;
        }

        .share-btn {
          background: #3498db;
          color: white;
        }

        .bonus-section {
          background: #fff3cd;
          padding: 20px;
          border-radius: 10px;
          margin-top: 20px;
        }

        .get-coupon-btn {
          background: #e74c3c;
          color: white;
          border: none;
          padding: 10px 20px;
          border-radius: 20px;
          cursor: pointer;
          margin-top: 10px;
        }

        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  )
}

export default OrderManagement