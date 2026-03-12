import React, { useState, useEffect } from 'react'

function PreviewPlayer({ userVoice, selectedSong, generatedAudio, onConfirm }) {
  const [isProcessing, setIsProcessing] = useState(false)
  const [progress, setProgress] = useState(0)
  const [previewUrl, setPreviewUrl] = useState(null)

  useEffect(() => {
    if (generatedAudio) {
      // 模拟AI处理完成
      setIsProcessing(false)
      setPreviewUrl(generatedAudio)
    }
  }, [generatedAudio])

  useEffect(() => {
    if (selectedSong && !generatedAudio) {
      // 开始AI处理模拟
      setIsProcessing(true)
      setProgress(0)
      
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval)
            setIsProcessing(false)
            // 这里应该调用真实的AI API
            return 100
          }
          return prev + 10
        })
      }, 500)
    }
  }, [selectedSong, generatedAudio])

  const handleConfirm = () => {
    onConfirm()
  }

  const handleShare = () => {
    // 模拟分享功能
    const shareData = {
      title: `我用AI唱了《${selectedSong?.title}》`,
      text: `快来听听我的AI声音定制作品！`,
      url: window.location.href
    }
    
    if (navigator.share) {
      navigator.share(shareData)
        .then(() => console.log('分享成功'))
        .catch(error => console.log('分享失败:', error))
    } else {
      // 复制链接到剪贴板
      navigator.clipboard.writeText(shareData.url)
      alert('链接已复制到剪贴板，快去分享吧！')
    }
  }

  return (
    <div className="preview-player">
      <h2>🎧 预览试听</h2>
      
      {isProcessing ? (
        <div className="processing-section">
          <div className="processing-animation">
            <div className="spinner"></div>
            <h3>AI正在处理你的声音...</h3>
            <p>将你的声音与《{selectedSong?.title}》完美融合</p>
          </div>
          
          <div className="progress-container">
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <div className="progress-text">{progress}%</div>
          </div>
          
          <div className="processing-tips">
            <h4>🤖 AI处理中...</h4>
            <ul>
              <li>✓ 声音特征提取</li>
              <li>✓ 音调匹配分析</li>
              <li>✓ 音乐合成处理</li>
              <li>✓ 音质优化增强</li>
            </ul>
          </div>
        </div>
      ) : (
        <div className="preview-section">
          <div className="song-info">
            <h3>《{selectedSong?.title}》</h3>
            <p>原唱：{selectedSong?.artist}</p>
            <div className="song-details">
              <span>🎵 {selectedSong?.duration}</span>
              <span>🔥 {selectedSong?.difficulty}</span>
              <span className="price">¥{selectedSong?.price}</span>
            </div>
          </div>

          <div className="audio-player">
            <div className="player-controls">
              <button className="play-btn">▶️ 播放试听</button>
              <div className="volume-control">
                <span>🔊</span>
                <input type="range" min="0" max="100" defaultValue="80" />
              </div>
            </div>
            
            <div className="audio-wave">
              {/* 模拟音频波形 */}
              {Array.from({ length: 20 }).map((_, i) => (
                <div 
                  key={i} 
                  className="wave-bar"
                  style={{ height: `${Math.random() * 40 + 10}px` }}
                ></div>
              ))}
            </div>
          </div>

          <div className="action-buttons">
            <button 
              className="confirm-btn"
              onClick={handleConfirm}
            >
              💝 确认购买 (¥{selectedSong?.price})
            </button>
            
            <button 
              className="share-btn"
              onClick={handleShare}
            >
              📤 分享给好友
            </button>
          </div>

          <div className="preview-notice">
            <p>💡 <strong>试听说明：</strong>当前为30秒预览版本，购买后可获得完整高质量音频文件</p>
          </div>
        </div>
      )}

      <style jsx>{`
        .preview-player {
          text-align: center;
        }

        h2 {
          color: #333;
          margin-bottom: 20px;
        }

        .processing-section {
          padding: 40px 20px;
        }

        .processing-animation {
          margin-bottom: 30px;
        }

        .spinner {
          width: 60px;
          height: 60px;
          border: 4px solid #f3f3f3;
          border-top: 4px solid #667eea;
          border-radius: 50%;
          animation: spin 1s linear infinite;
          margin: 0 auto 20px;
        }

        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        .progress-container {
          max-width: 400px;
          margin: 30px auto;
        }

        .progress-bar {
          width: 100%;
          height: 8px;
          background: #f0f0f0;
          border-radius: 4px;
          overflow: hidden;
        }

        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #4CAF50, #45a049);
          transition: width 0.3s ease;
        }

        .progress-text {
          text-align: center;
          margin-top: 10px;
          font-weight: bold;
          color: #667eea;
        }

        .processing-tips {
          background: #f8f9ff;
          padding: 20px;
          border-radius: 10px;
          margin-top: 20px;
        }

        .processing-tips h4 {
          margin-bottom: 10px;
          color: #333;
        }

        .processing-tips ul {
          text-align: left;
          color: #666;
          line-height: 1.8;
        }

        .preview-section {
          padding: 20px;
        }

        .song-info h3 {
          color: #333;
          margin-bottom: 5px;
          font-size: 1.5rem;
        }

        .song-details {
          display: flex;
          justify-content: center;
          gap: 20px;
          margin: 15px 0;
          color: #666;
        }

        .song-details .price {
          color: #e74c3c;
          font-weight: bold;
        }

        .audio-player {
          background: #f5f5f5;
          border-radius: 10px;
          padding: 20px;
          margin: 20px 0;
        }

        .player-controls {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 15px;
        }

        .play-btn {
          background: #667eea;
          color: white;
          border: none;
          padding: 10px 20px;
          border-radius: 20px;
          cursor: pointer;
          font-size: 1rem;
        }

        .volume-control {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .audio-wave {
          display: flex;
          justify-content: center;
          align-items: end;
          height: 50px;
          gap: 2px;
        }

        .wave-bar {
          width: 3px;
          background: #667eea;
          border-radius: 2px;
          animation: wave 1s ease-in-out infinite alternate;
        }

        .wave-bar:nth-child(odd) {
          animation-delay: 0.2s;
        }

        @keyframes wave {
          0% { height: 10px; }
          100% { height: 40px; }
        }

        .action-buttons {
          display: flex;
          gap: 15px;
          justify-content: center;
          margin: 30px 0;
        }

        .confirm-btn {
          background: #e74c3c;
          color: white;
          border: none;
          padding: 15px 25px;
          border-radius: 25px;
          font-size: 1.1rem;
          cursor: pointer;
          font-weight: bold;
        }

        .share-btn {
          background: #3498db;
          color: white;
          border: none;
          padding: 15px 25px;
          border-radius: 25px;
          font-size: 1.1rem;
          cursor: pointer;
        }

        .preview-notice {
          background: #fff3cd;
          border: 1px solid #ffeaa7;
          border-radius: 5px;
          padding: 15px;
          color: #856404;
        }
      `}</style>
    </div>
  )
}

export default PreviewPlayer