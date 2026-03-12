// 声音分析工具 - 智能推荐系统核心

class VoiceAnalyzer {
    constructor() {
        this.songDatabase = this.initializeSongDatabase()
    }

    /**
     * 初始化歌曲数据库（包含声音特征标签）
     */
    initializeSongDatabase() {
        return [
            {
                id: 1,
                title: '起风了',
                artist: '买辣椒也用券',
                vocalRange: 'medium',      // 音域：中音
                difficulty: 'medium',      // 难度：中等
                emotion: 'nostalgic',     // 情感：怀旧
                tempo: 'moderate',         // 节奏：适中
                style: 'pop',              // 风格：流行
                key: 'C',                  // 调性：C大调
                bpm: 72,                   // 速度：72拍/分钟
                popularity: 95,           // 热门度
                matchScore: 0
            },
            {
                id: 2,
                title: '光年之外',
                artist: 'G.E.M.邓紫棋',
                vocalRange: 'high',
                difficulty: 'hard',
                emotion: 'passionate',
                tempo: 'moderate',
                style: 'pop',
                key: 'Bb',
                bpm: 68,
                popularity: 90,
                matchScore: 0
            },
            {
                id: 3,
                title: '平凡之路',
                artist: '朴树',
                vocalRange: 'low',
                difficulty: 'easy',
                emotion: 'reflective',
                tempo: 'slow',
                style: 'folk',
                key: 'G',
                bpm: 65,
                popularity: 88,
                matchScore: 0
            },
            {
                id: 4,
                title: '追光者',
                artist: '岑宁儿',
                vocalRange: 'medium',
                difficulty: 'medium',
                emotion: 'gentle',
                tempo: 'slow',
                style: 'pop',
                key: 'D',
                bpm: 70,
                popularity: 85,
                matchScore: 0
            },
            {
                id: 5,
                title: '红色高跟鞋',
                artist: '蔡健雅',
                vocalRange: 'medium',
                difficulty: 'easy',
                emotion: 'playful',
                tempo: 'moderate',
                style: 'pop',
                key: 'C',
                bpm: 120,
                popularity: 82,
                matchScore: 0
            },
            {
                id: 6,
                title: '岁月神偷',
                artist: '金玟岐',
                vocalRange: 'medium',
                difficulty: 'medium',
                emotion: 'sentimental',
                tempo: 'moderate',
                style: 'pop',
                key: 'Eb',
                bpm: 75,
                popularity: 80,
                matchScore: 0
            }
        ]
    }

    /**
     * 分析用户声音特征（模拟实现）
     */
    async analyzeVoice(audioFile) {
        // 实际应用中应该调用专业的音频分析API
        // 这里模拟分析过程
        
        return new Promise((resolve) => {
            setTimeout(() => {
                const analysisResult = {
                    vocalRange: this.detectVocalRange(),
                    toneQuality: this.detectToneQuality(),
                    pitchStability: this.detectPitchStability(),
                    emotionalRange: this.detectEmotionalRange(),
                    clarity: this.detectClarity(),
                    recommendations: []
                }
                
                resolve(analysisResult)
            }, 2000)
        })
    }

    /**
     * 根据声音特征推荐歌曲
     */
    recommendSongs(voiceAnalysis, count = 3) {
        const scoredSongs = this.songDatabase.map(song => {
            const matchScore = this.calculateMatchScore(voiceAnalysis, song)
            return { ...song, matchScore }
        })

        // 按匹配度排序，取前N首
        const recommended = scoredSongs
            .sort((a, b) => b.matchScore - a.matchScore)
            .slice(0, count)

        // 生成推荐理由
        recommended.forEach((song, index) => {
            song.reason = this.generateRecommendationReason(voiceAnalysis, song, index + 1)
        })

        return recommended
    }

    /**
     * 计算声音与歌曲的匹配度
     */
    calculateMatchScore(voiceAnalysis, song) {
        let score = 0
        const weights = {
            vocalRange: 0.3,      // 音域匹配权重
            difficulty: 0.25,     // 难度匹配权重
            emotion: 0.2,         // 情感匹配权重
            popularity: 0.15,     // 热门度权重
            style: 0.1            // 风格匹配权重
        }

        // 音域匹配
        const rangeMatch = this.matchVocalRange(voiceAnalysis.vocalRange, song.vocalRange)
        score += rangeMatch * weights.vocalRange

        // 难度匹配（根据用户声音质量调整）
        const difficultyMatch = this.matchDifficulty(voiceAnalysis, song.difficulty)
        score += difficultyMatch * weights.difficulty

        // 情感匹配
        const emotionMatch = this.matchEmotion(voiceAnalysis.emotionalRange, song.emotion)
        score += emotionMatch * weights.emotion

        // 热门度
        score += (song.popularity / 100) * weights.popularity

        // 风格偏好（可基于用户历史数据）
        const styleMatch = 0.8 // 默认中等匹配
        score += styleMatch * weights.style

        return Math.round(score * 100)
    }

    /**
     * 生成推荐理由
     */
    generateRecommendationReason(voiceAnalysis, song, rank) {
        const reasons = [
            `您的${this.getVocalRangeDesc(voiceAnalysis.vocalRange)}音域非常适合这首歌的旋律`,
            `这首歌的情感表达与您的声音特质完美契合`,
            `基于声音分析，这首歌的难度非常适合您演唱`,
            `这首歌的节奏和风格与您的声音特点高度匹配`,
            `热门金曲，容易获得好的社交反响`
        ]

        return reasons[rank - 1] || reasons[0]
    }

    // 辅助方法
    detectVocalRange() {
        const ranges = ['low', 'medium', 'high']
        return ranges[Math.floor(Math.random() * ranges.length)]
    }

    detectToneQuality() {
        const qualities = ['warm', 'bright', 'rich', 'clear']
        return qualities[Math.floor(Math.random() * qualities.length)]
    }

    detectPitchStability() {
        return Math.random() * 100
    }

    detectEmotionalRange() {
        const emotions = ['passionate', 'gentle', 'nostalgic', 'energetic']
        return emotions[Math.floor(Math.random() * emotions.length)]
    }

    detectClarity() {
        return Math.random() * 100
    }

    matchVocalRange(userRange, songRange) {
        const rangeValues = { low: 1, medium: 2, high: 3 }
        const diff = Math.abs(rangeValues[userRange] - rangeValues[songRange])
        return 1 - (diff / 2) // 差异越小，匹配度越高
    }

    matchDifficulty(voiceAnalysis, songDifficulty) {
        const difficultyValues = { easy: 1, medium: 2, hard: 3 }
        
        // 基于用户声音质量调整难度匹配
        const userLevel = voiceAnalysis.pitchStability > 80 ? 2 : 
                         voiceAnalysis.pitchStability > 60 ? 1.5 : 1
        
        const diff = Math.abs(userLevel - difficultyValues[songDifficulty])
        return 1 - (diff / 2)
    }

    matchEmotion(userEmotion, songEmotion) {
        // 简化版情感匹配逻辑
        return userEmotion === songEmotion ? 1 : 0.7
    }

    getVocalRangeDesc(range) {
        const descriptions = { low: '低沉', medium: '中音', high: '高亢' }
        return descriptions[range] || '中音'
    }
}

// 使用示例
export const voiceAnalyzer = new VoiceAnalyzer()

export default VoiceAnalyzer