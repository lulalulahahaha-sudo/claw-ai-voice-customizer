import React, { useState } from 'react'

function SongSelection({ onSongSelect }) {
  const [selectedCategory, setSelectedCategory] = useState('流行')
  const [searchTerm, setSearchTerm] = useState('')

  const categories = ['流行', '摇滚', '民谣', '电子', 'R&B', '古风', '动漫', '怀旧']

  const songTemplates = [
    {
      id: 1,
      title: '起风了',
      artist: '买辣椒也用券',
      category: '流行',
      duration: '4:15',
      difficulty: '中等',
      price: 29.9,
      preview: '/previews/qifengle.mp3',
      image: '/images/qifengle.jpg'
    },
    {
      id: 2,
      title: '光年之外',
      artist: 'G.E.M.邓紫棋',
      category: '流行',
      duration: '3:55',
      difficulty: '高',
      price: 39.9,
      preview: '/previews/guangnian.mp3',
      image: '/images/guangnian.jpg'
    },
    {
      id: 3,
      title: '平凡之路',
      artist: '朴树',
      category: '民谣',
      duration: '4:15',
      difficulty: '低',
      price: 24.9,
      preview: '/previews/pingfan.mp3',
      image: '/images/pingfan.jpg'
    },
    {
      id: 4,
      title: '追光者',
      artist: '岑宁儿',
      category: '流行',
      duration: '3:50',
      difficulty: '中等',
      price: 29.9,
      preview: '/previews/zhuiguang.mp3',
      image: '/images/zhuiguang.jpg'
    },
    {
      id: 5,
      title: '岁月神偷',
      artist: '金玟岐',
      category: '流行',
      duration: '4:10',
      difficulty: '中等',
      price: 27.9,
      preview: '/previews/suiyue.mp3',
      image: '/images/suiyue.jpg'
    },
    {
      id: 6,
      title: '红色高跟鞋',
      artist: '蔡健雅',
      category: '流行',
      duration: '3:26',
      difficulty: '低',
      price: 22.9,
      preview: '/previews/redshoes.mp3',
      image: '/images/redshoes.jpg'
    }
  ]

  const filteredSongs = songTemplates.filter(song => 
    song.category === selectedCategory &&
    (song.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
     song.artist.toLowerCase().includes(searchTerm.toLowerCase()))
  )

  const handleSongSelect = (song) => {
    onSongSelect(song)
  }

  return (
    <div className="song-selection">
      <h2>🎵 选择歌曲模板</h2>
      <p className="description">选择你喜欢的歌曲，我们将用你的声音重新演绎</p>
      
      {/* 搜索和分类 */}
      <div className="filters">
        <div className="search-box">
          <input 
            type="text"
            placeholder="搜索歌曲或歌手..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <span className="search-icon">🔍</span>
        </div>
        
        <div className="categories">
          {categories.map(category => (
            <button
              key={category}
              className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* 歌曲列表 */}
      <div className="song-grid">
        {filteredSongs.map(song => (
          <div key={song.id} className="song-card">
            <div className="song-image">
              <div className="image-placeholder">🎵</div>
              <div className="song-overlay">
                <button 
                  className="preview-btn"
                  onClick={() => console.log('播放预览:', song.title)}
                >
                  ▶️ 试听
                </button>
              </div>
            </div>
            
            <div className="song-info">
              <h3>{song.title}</h3>
              <p className="artist">{song.artist}</p>
              <div className="song-meta">
                <span className="duration">⏱️ {song.duration}</span>
                <span className={`difficulty ${song.difficulty}`}>
                  {song.difficulty === '高' ? '🔥' : song.difficulty === '中' ? '⚡' : '🌱'} {song.difficulty}
                </span>
              </div>
              <div className="price-section">
                <span className="price">¥{song.price}</span>
                <button 
                  className="select-btn"
                  onClick={() => handleSongSelect(song)}
                >
                  选择此歌
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <style jsx>{`
        .song-selection {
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

        .filters {
          margin-bottom: 30px;
        }

        .search-box {
          position: relative;
          max-width: 400px;
          margin: 0 auto 20px;
        }

        .search-box input {
          width: 100%;
          padding: 12px 40px 12px 15px;
          border: 1px solid #ddd;
          border-radius: 25px;
          font-size: 16px;
          outline: none;
        }

        .search-box input:focus {
          border-color: #667eea;
        }

        .search-icon {
          position: absolute;
          right: 15px;
          top: 50%;
          transform: translateY(-50%);
        }

        .categories {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          justify-content: center;
        }

        .category-btn {
          padding: 8px 16px;
          border: 1px solid #ddd;
          background: white;
          border-radius: 20px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .category-btn.active {
          background: #667eea;
          color: white;
          border-color: #667eea;
        }

        .song-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 20px;
          margin-top: 20px;
        }

        .song-card {
          background: white;
          border-radius: 10px;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
          overflow: hidden;
          transition: transform 0.3s ease;
        }

        .song-card:hover {
          transform: translateY(-5px);
        }

        .song-image {
          position: relative;
          height: 160px;
          background: linear-gradient(135deg, #667eea, #764ba2);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .image-placeholder {
          font-size: 3rem;
          color: white;
        }

        .song-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0,0,0,0.7);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .song-card:hover .song-overlay {
          opacity: 1;
        }

        .preview-btn {
          background: rgba(255,255,255,0.9);
          border: none;
          padding: 8px 16px;
          border-radius: 20px;
          cursor: pointer;
        }

        .song-info {
          padding: 15px;
        }

        .song-info h3 {
          margin-bottom: 5px;
          color: #333;
        }

        .artist {
          color: #666;
          margin-bottom: 10px;
        }

        .song-meta {
          display: flex;
          justify-content: space-between;
          margin-bottom: 15px;
          font-size: 0.9rem;
          color: #888;
        }

        .difficulty.high { color: #e74c3c; }
        .difficulty.medium { color: #f39c12; }
        .difficulty.low { color: #27ae60; }

        .price-section {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .price {
          font-size: 1.2rem;
          font-weight: bold;
          color: #e74c3c;
        }

        .select-btn {
          background: #667eea;
          color: white;
          border: none;
          padding: 8px 16px;
          border-radius: 5px;
          cursor: pointer;
          transition: background 0.3s ease;
        }

        .select-btn:hover {
          background: #5a6fd8;
        }
      `}</style>
    </div>
  )
}

export default SongSelection