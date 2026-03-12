import React, { useState, useRef } from 'react';
import './VoiceRecorder.css';
import apiConfig from '../config/api';

const VoiceRecorder = ({ onRecordingComplete }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState(null);
  const [recordingTime, setRecordingTime] = useState(0);
  const [audioBlob, setAudioBlob] = useState(null);
  const mediaRecorderRef = useRef(null);
  const streamRef = useRef(null);
  const timerRef = useRef(null);

  // 开始录音
  const startRecording = async () => {
    try {
      // 检查浏览器是否支持录音
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        alert('您的设备不支持录音功能，请使用支持录音的浏览器（如Chrome、Safari）');
        return;
      }

      // 请求麦克风权限
      const stream = await navigator.mediaDevices.getUserMedia({ 
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          sampleRate: 44100
        } 
      });
      
      streamRef.current = stream;
      
      // 创建MediaRecorder
      const mediaRecorder = new MediaRecorder(stream, {
        mimeType: 'audio/webm;codecs=opus'
      });
      
      mediaRecorderRef.current = mediaRecorder;
      const chunks = [];

      // 录音数据可用时
      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunks.push(e.data);
        }
      };

      // 录音完成时
      mediaRecorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'audio/webm' });
        const url = URL.createObjectURL(blob);
        
        setAudioBlob(blob);
        setAudioUrl(url);
        
        // 转换为MP3格式（如果需要）
        convertToMp3(blob);
      };

      // 开始录音
      mediaRecorder.start(1000); // 每1秒收集一次数据
      setIsRecording(true);
      setRecordingTime(0);
      
      // 开始计时器
      timerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);

    } catch (error) {
      console.error('录音失败:', error);
      alert('无法访问麦克风，请检查权限设置');
    }
  };

  // 停止录音
  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      
      // 停止计时器
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
      
      // 关闭音频流
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
    }
  };

  // 转换为MP3格式
  const convertToMp3 = async (blob) => {
    // 这里可以集成音频转换服务
    // 目前使用WebM格式，大部分浏览器都支持播放
    console.log('录音完成，文件大小:', blob.size, 'bytes');
  };

  // 上传录音文件
  const uploadRecording = async () => {
    if (!audioBlob) {
      alert('请先录制声音');
      return;
    }

    // 创建FormData
    const formData = new FormData();
    formData.append('voice', audioBlob, 'recording.webm');

    try {
      const response = await fetch(`${apiConfig.baseURL}${apiConfig.endpoints.uploadVoice}`, {
        method: 'POST',
        body: formData
      });

      if (response.ok) {
        const result = await response.json();
        onRecordingComplete(result);
      } else {
        throw new Error('上传失败');
      }
    } catch (error) {
      console.error('上传失败:', error);
      alert('上传失败，请重试');
    }
  };

  // 重新录制
  const reRecord = () => {
    setAudioUrl(null);
    setAudioBlob(null);
    setRecordingTime(0);
  };

  // 格式化时间显示
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="voice-recorder">
      <div className="recorder-header">
        <h3>🎤 录制你的声音</h3>
        <p>建议录制30秒以上，包含说话和唱歌内容</p>
      </div>

      {/* 录音状态显示 */}
      <div className="recording-status">
        {isRecording && (
          <div className="recording-indicator">
            <div className="pulse"></div>
            <span>录音中... {formatTime(recordingTime)}</span>
          </div>
        )}
        
        {audioUrl && !isRecording && (
          <div className="recording-complete">
            ✅ 录音完成 ({formatTime(recordingTime)})
          </div>
        )}
      </div>

      {/* 录音按钮 */}
      <div className="recorder-controls">
        {!audioUrl ? (
          <>
            <button 
              className={`record-button ${isRecording ? 'recording' : ''}`}
              onClick={isRecording ? stopRecording : startRecording}
            >
              {isRecording ? '⏹️ 停止录音' : '🎤 开始录音'}
            </button>
            
            {isRecording && (
              <div className="recording-tips">
                <p>💡 录音提示：</p>
                <ul>
                  <li>在安静的环境下录音</li>
                  <li>保持手机距离嘴巴15-20厘米</li>
                  <li>尝试不同的音调和情感</li>
                </ul>
              </div>
            )}
          </>
        ) : (
          <div className="recording-preview">
            <audio controls src={audioUrl} className="audio-preview" />
            <div className="preview-actions">
              <button onClick={uploadRecording} className="upload-btn">
                ✅ 使用这个录音
              </button>
              <button onClick={reRecord} className="rerecord-btn">
                🔄 重新录制
              </button>
            </div>
          </div>
        )}
      </div>

      {/* 录音质量要求 */}
      <div className="quality-requirements">
        <h4>🎯 录音质量要求</h4>
        <ul>
          <li>✅ 时长：至少30秒</li>
          <li>✅ 环境：安静无噪音</li>
          <li>✅ 内容：包含说话和唱歌</li>
          <li>✅ 设备：使用手机或电脑麦克风</li>
        </ul>
      </div>
    </div>
  );
};

export default VoiceRecorder;