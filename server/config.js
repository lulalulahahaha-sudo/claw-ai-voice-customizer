// 服务器配置文件

const config = {
    // 服务器配置
    server: {
        port: process.env.PORT || 5000,
        host: process.env.HOST || 'localhost',
        env: process.env.NODE_ENV || 'development'
    },

    // AI服务配置
    aiServices: {
        // ElevenLabs声音克隆API
        elevenLabs: {
            apiKey: process.env.ELEVENLABS_API_KEY || 'your_elevenlabs_api_key',
            baseUrl: 'https://api.elevenlabs.io/v1',
            voiceCloneEndpoint: '/voice-cloning',
            maxRetries: 3,
            timeout: 30000 // 30秒超时
        },

        // 备选AI服务
        backupServices: {
            // 可以添加其他AI声音服务作为备选
            customTTS: {
                enabled: false,
                apiKey: process.env.CUSTOM_TTS_API_KEY
            }
        }
    },

    // 文件存储配置
    storage: {
        uploadPath: process.env.UPLOAD_PATH || './server/uploads',
        maxFileSize: process.env.MAX_FILE_SIZE || 50 * 1024 * 1024, // 50MB
        allowedMimeTypes: [
            'audio/mpeg',
            'audio/wav',
            'audio/x-m4a',
            'audio/mp4'
        ],
        // 临时文件清理配置
        cleanup: {
            enabled: true,
            interval: 24 * 60 * 60 * 1000, // 24小时
            maxAge: 7 * 24 * 60 * 60 * 1000 // 7天
        }
    },

    // 支付配置（虽然你说已有第三方工具，这里作为参考）
    payment: {
        wechat: {
            appId: process.env.WECHAT_APP_ID,
            mchId: process.env.WECHAT_MCH_ID,
            apiKey: process.env.WECHAT_API_KEY
        },
        alipay: {
            appId: process.env.ALIPAY_APP_ID,
            privateKey: process.env.ALIPAY_PRIVATE_KEY
        }
    },

    // 订单管理配置
    orders: {
        // 下载链接有效期（小时）
        downloadLinkExpiry: 24,
        // 最大下载次数
        maxDownloads: 1,
        // 订单状态跟踪
        statuses: {
            pending: 'pending_payment',
            paid: 'paid',
            processing: 'processing',
            completed: 'completed',
            failed: 'failed',
            cancelled: 'cancelled'
        }
    },

    // 安全配置
    security: {
        // CORS配置
        cors: {
            origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
            credentials: true
        },
        // 速率限制
        rateLimit: {
            windowMs: 15 * 60 * 1000, // 15分钟
            max: 100 // 每15分钟最多100个请求
        },
        // 下载令牌配置
        tokens: {
            secret: process.env.TOKEN_SECRET || 'claw-ai-secret-key',
            expiresIn: '24h'
        }
    },

    // 日志配置
    logging: {
        level: process.env.LOG_LEVEL || 'info',
        file: {
            enabled: process.env.LOG_TO_FILE === 'true',
            path: './logs/app.log'
        },
        console: {
            enabled: true
        }
    },

    // 性能优化配置
    performance: {
        // 音频处理并发限制
        maxConcurrentProcesses: 3,
        // 缓存配置
        cache: {
            enabled: true,
            ttl: 3600 // 1小时缓存
        },
        // 压缩配置
        compression: {
            enabled: true,
            threshold: 1024 // 1KB以上才压缩
        }
    },

    // 功能开关（便于A/B测试）
    features: {
        // 智能推荐系统
        smartRecommendation: {
            enabled: true,
            algorithm: 'hybrid' // hybrid, popularity, matching
        },
        // 社交分享功能
        socialSharing: {
            enabled: true,
            platforms: ['xiaohongshu', 'wechat', 'weibo']
        },
        // 优惠券系统
        couponSystem: {
            enabled: true,
            autoGrant: true
        },
        // 实时预览
        realtimePreview: {
            enabled: false, // 暂时禁用，技术复杂度高
            maxDuration: 30 // 最大预览时长（秒）
        }
    },

    // 错误处理配置
    errorHandling: {
        // 显示给用户的错误信息
        userFriendlyMessages: {
            'FILE_TOO_LARGE': '文件大小超过限制，请上传小于50MB的音频文件',
            'INVALID_FILE_TYPE': '不支持的文件格式，请上传MP3、WAV或M4A文件',
            'PROCESSING_FAILED': '音频处理失败，请稍后重试',
            'NETWORK_ERROR': '网络连接异常，请检查网络后重试'
        },
        // 重试策略
        retryPolicy: {
            maxAttempts: 3,
            backoffMultiplier: 2,
            initialDelay: 1000 // 1秒
        }
    }
}

// 环境特定配置
const environmentConfigs = {
    development: {
        logging: {
            level: 'debug'
        },
        features: {
            realtimePreview: {
                enabled: true // 开发环境启用实时预览测试
            }
        }
    },
    production: {
        logging: {
            level: 'warn'
        },
        security: {
            rateLimit: {
                max: 50 // 生产环境限制更严格
            }
        }
    }
}

// 合并环境配置
const envConfig = environmentConfigs[config.server.env] || {}
const finalConfig = deepMerge(config, envConfig)

// 深合并函数
function deepMerge(target, source) {
    const output = Object.assign({}, target)
    
    if (isObject(target) && isObject(source)) {
        Object.keys(source).forEach(key => {
            if (isObject(source[key])) {
                if (!(key in target)) {
                    Object.assign(output, { [key]: source[key] })
                } else {
                    output[key] = deepMerge(target[key], source[key])
                }
            } else {
                Object.assign(output, { [key]: source[key] })
            }
        })
    }
    
    return output
}

function isObject(item) {
    return item && typeof item === 'object' && !Array.isArray(item)
}

// 配置验证函数
function validateConfig() {
    const requiredEnvVars = [
        'ELEVENLABS_API_KEY'
    ]

    const missingVars = requiredEnvVars.filter(varName => !process.env[varName])
    
    if (missingVars.length > 0 && finalConfig.server.env === 'production') {
        console.warn('警告：以下环境变量未设置:', missingVars.join(', '))
    }

    return missingVars.length === 0
}

// 执行配置验证
validateConfig()

module.exports = finalConfig