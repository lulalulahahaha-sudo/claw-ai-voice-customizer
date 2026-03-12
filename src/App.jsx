import React, { useState } from 'react'
import VoiceUpload from './components/VoiceUpload'
import VoiceRecorder from './components/VoiceRecorder'
import SongSelection from './components/SongSelection'
import PreviewPlayer from './components/PreviewPlayer'
import OrderManagement from './components/OrderManagement'

function App() {
  const [currentStep, setCurrentStep] = useState(1)
  const [userVoice, setUserVoice] = useState(null)
  const [selectedSong, setSelectedSong] = useState(null)
  const [generatedAudio, setGeneratedAudio] = useState(null)
  const [uploadMethod, setUploadMethod] = useState('recorder') // recorder 或 upload

  const steps = [
    { id: 1, title: '录制声音', description: '录制或上传你的声音' },
    { id: 2, title: '选择歌曲', description: '选择要替换的歌曲模板' },
    { id: 3, title: '预览试听', description: '试听生成效果' },
    { id: 4, title: '确认订单', description: '支付并获取成品' }
  ]

  const handleVoiceUpload = (voiceFile) => {
    setUserVoice(voiceFile)
    setCurrentStep(2)
  }

  const handleRecordingComplete = (recordingData) => {
    setUserVoice(recordingData)
    setCurrentStep(2)
  }

  const handleSongSelect = (song) => {
    setSelectedSong(song)
    setCurrentStep(3)
    // 模拟AI处理过程
    setTimeout(() => {
      setGeneratedAudio('/mock-generated-audio.mp3')
    }, 2000)
  }

  const handlePreviewConfirm = () => {
    setCurrentStep(4)
  }

  return (
    <div className="container">
      <div className="header">
        <h1>🎵 Claw AI 声音定制</h1>
        <p>让你的声音唱出美妙旋律，创造专属音乐体验</p>
      </div>

      {/* 进度指示器 */}
      <div className="steps">
        {steps.map(step => (
          <div key={step.id} className={`step ${step.id === currentStep ? 'active' : ''} ${step.id < currentStep ? 'completed' : ''}`}>
            <div className="step-number">{step.id}</div>
            <div className="step-info">
              <div className="step-title">{step.title}</div>
              <div className="step-desc">{step.description}</div>
            </div>
          </div>
        ))}
      </div>

      {/* 内容区域 */}
      <div className="content">
        {currentStep === 1 && (
          <div>
            {/* 上传方式选择 */}
            <div className="upload-method-selector">
              <h3>选择上传方式</h3>
              <div className="method-buttons">
                <button 
                  className={`method-btn ${uploadMethod === 'recorder' ? 'active' : ''}`}
                  onClick={() => setUploadMethod('recorder')}
                >
                  🎤 直接录音（推荐）
                </button>
                <button 
                  className={`method-btn ${uploadMethod === 'upload' ? 'active' : ''}`}
                  onClick={() => setUploadMethod('upload')}
                >
                  📁 上传音频文件
                </button>
              </div>
              
              {uploadMethod === 'recorder' && (
                <div className="method-info">
                  <p>💡 <strong>推荐使用录音功能</strong> - 移动端用户可直接录制，无需准备音频文件</p>
                </div>
              )}
            </div>
            
            {/* 根据选择显示对应组件 */}
            {uploadMethod === 'recorder' ? (
              <VoiceRecorder onRecordingComplete={handleRecordingComplete} />
            ) : (
              <VoiceUpload onVoiceUpload={handleVoiceUpload} />
            )}
          </div>
        )}
        
        {currentStep === 2 && (
          <SongSelection onSongSelect={handleSongSelect} />
        )}
        
        {currentStep === 3 && (
          <PreviewPlayer 
            userVoice={userVoice}
            selectedSong={selectedSong}
            generatedAudio={generatedAudio}
            onConfirm={handlePreviewConfirm}
          />
        )}
        
        {currentStep === 4 && (
          <OrderManagement 
            userVoice={userVoice}
            selectedSong={selectedSong}
            generatedAudio={generatedAudio}
          />
        )}
      </div>

      <style jsx>{`
        .steps {
          display: flex;
          justify-content: center;
          margin-bottom: 40px;
          gap: 20px;
        }

        .step {
          display: flex;
          align-items: center;
          opacity: 0.6;
          transition: all 0.3s ease;
        }

        .step.active {
          opacity: 1;
          transform: scale(1.05);
        }

        .step.completed {
          opacity: 0.8;
        }

        .step-number {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: rgba(255,255,255,0.2);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: bold;
          margin-right: 10px;
        }

        .step.active .step-number {
          background: #4CAF50;
        }

        .step.completed .step-number {
          background: #2196F3;
        }

        .step-info {
          color: white;
        }

        .step-title {
          font-weight: bold;
          margin-bottom: 2px;
        }

        .step-desc {
          font-size: 0.9rem;
          opacity: 0.8;
        }

        .content {
          background: white;
          border-radius: 15px;
          padding: 40px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.1);
          min-height: 400px;
        }

        /* 上传方式选择器样式 */
        .upload-method-selector {
          margin-bottom: 30px;
          text-align: center;
        }

        .upload-method-selector h3 {
          margin-bottom: 15px;
          color: #333;
        }

        .method-buttons {
          display: flex;
          gap: 15px;
          justify-content: center;
          margin-bottom: 15px;
        }

        .method-btn {
          padding: 12px 20px;
          border: 2px solid #e0e0e0;
          background: white;
          border-radius: 25px;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 14px;
        }

        .method-btn.active {
          border-color: #667eea;
          background: #667eea;
          color: white;
          transform: translateY(-2px);
          box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
        }

        .method-btn:hover:not(.active) {
          border-color: #667eea;
          color: #667eea;
        }

        .method-info {
          background: #f0f7ff;
          padding: 15px;
          border-radius: 10px;
          border-left: 4px solid #3498db;
        }

        .method-info p {
          margin: 0;
          color: #2c3e50;
        }

        /* 移动端优化 */
        @media (max-width: 768px) {
          .steps {
            flex-direction: column;
            align-items: center;
            gap: 15px;
          }

          .step {
            width: 100%;
            max-width: 300px;
          }

          .content {
            padding: 20px;
            margin: 0 10px;
            border-radius: 12px;
          }

          .method-buttons {
            flex-direction: column;
            gap: 10px;
          }

          .method-btn {
            width: 100%;
          }

          .header h1 {
            font-size: 1.5em;
          }

          .header p {
            font-size: 0.9em;
          }
        }
      `}</style>
    </div>
  )
}

export default App