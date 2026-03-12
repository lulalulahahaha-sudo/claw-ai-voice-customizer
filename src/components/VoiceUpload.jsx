import React, { useState } from 'react'

function VoiceUpload({ onVoiceUpload }) {
  const [isUploading, setIsUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)

  const handleFileSelect = (event) => {
    const file = event.target.files[0]
    if (file) {
      // 检查文件类型和大小
      if (!file.type.startsWith('audio/')) {
        alert('请上传音频文件')
        return
      }
      
      if (file.size > 50 * 1024 * 1024) { // 50MB限制
        alert('文件大小不能超过50MB')
        return
      }

      simulateUpload(file)
    }
  }

  const simulateUpload = (file) => {
    setIsUploading(true)
    setUploadProgress(0)

    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsUploading(false)
          onVoiceUpload(file)
          return 100
        }
        return prev + 10
      })
    }, 200)
  }

  const handleDrop = (event) => {
    event.preventDefault()
    const file = event.dataTransfer.files[0]
    if (file) handleFileSelect({ target: { files: [file] } })
  }

  const handleDragOver = (event) => {
    event.preventDefault()
  }

  return (
    <div className="voice-upload">
      <h2>🎤 上传你的声音样本</h2>
      <p className="description">请上传清晰的音频文件，建议时长30秒以上，包含多种音调</p>
      
      <div 
        className="upload-area"
        onDrop={handleDrop}
        onDragOver={handleDragOver}
      >
        {isUploading ? (
          <div className="upload-progress">
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${uploadProgress}%` }}
              ></div>
            </div>
            <p>上传中... {uploadProgress}%</p>
            <p className="tip">AI正在分析你的声音特征...</p>
          </div>
        ) : (
          <div className="upload-prompt">
            <div className="upload-icon">🎵</div>
            <p>点击或拖拽音频文件到这里</p>
            <p className="file-types">支持 MP3, WAV, M4A 格式，最大50MB</p>
            <input 
              type="file" 
              accept="audio/*" 
              onChange={handleFileSelect}
              className="file-input"
            />
          </div>
        )}
      </div>

      <div className="tips">
        <h3>📝 录制建议：</h3>
        <ul>
          <li>在安静环境下录制，避免背景噪音</li>
          <li>保持稳定的距离和音量</li>
          <li>包含说话、唱歌等多种声音表现</li>
          <li>建议录制1-3分钟以获得最佳效果</li>
        </ul>
      </div>

      <style jsx>{`
        .voice-upload {
          text-align: center;
        }

        h2 {
          color: #333;
          margin-bottom: 10px;
        }

        .description {
          color: #666;
          margin-bottom: 30px;
        }

        .upload-area {
          border: 2px dashed #ccc;
          border-radius: 10px;
          padding: 40px;
          margin: 20px 0;
          transition: all 0.3s ease;
          cursor: pointer;
        }

        .upload-area:hover {
          border-color: #667eea;
          background: #f8f9ff;
        }

        .upload-prompt {
          color: #666;
        }

        .upload-icon {
          font-size: 3rem;
          margin-bottom: 10px;
        }

        .file-types {
          font-size: 0.9rem;
          color: #999;
          margin-top: 5px;
        }

        .file-input {
          position: absolute;
          opacity: 0;
          width: 100%;
          height: 100%;
          top: 0;
          left: 0;
          cursor: pointer;
        }

        .progress-bar {
          width: 100%;
          height: 8px;
          background: #eee;
          border-radius: 4px;
          overflow: hidden;
          margin: 20px 0;
        }

        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #4CAF50, #45a049);
          transition: width 0.3s ease;
        }

        .tip {
          color: #666;
          font-size: 0.9rem;
        }

        .tips {
          text-align: left;
          margin-top: 30px;
          background: #f5f5f5;
          padding: 20px;
          border-radius: 8px;
        }

        .tips h3 {
          margin-bottom: 10px;
          color: #333;
        }

        .tips ul {
          color: #666;
          line-height: 1.6;
        }

        .tips li {
          margin-bottom: 5px;
        }
      `}</style>
    </div>
  )
}

export default VoiceUpload