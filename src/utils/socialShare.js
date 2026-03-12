// 社交分享和优惠券系统

class SocialShareSystem {
    constructor() {
        this.couponCodes = new Map()
        this.shareHistory = new Map()
        this.initializeDefaultCoupons()
    }

    /**
     * 初始化默认优惠券
     */
    initializeDefaultCoupons() {
        const defaultCoupons = [
            {
                code: 'WELCOME5',
                discount: 5,
                type: 'new_user',
                validUntil: this.getFutureDate(30), // 30天有效
                usageLimit: 1,
                usedCount: 0
            },
            {
                code: 'SHARE10',
                discount: 10,
                type: 'share_reward',
                validUntil: this.getFutureDate(7), // 7天有效
                usageLimit: 1,
                usedCount: 0
            },
            {
                code: 'FIRSTBUY',
                discount: 8,
                type: 'first_purchase',
                validUntil: this.getFutureDate(15),
                usageLimit: 1,
                usedCount: 0
            }
        ]

        defaultCoupons.forEach(coupon => {
            this.couponCodes.set(coupon.code, coupon)
        })
    }

    /**
     * 分享作品到社交媒体
     */
    async shareToSocialMedia(shareData) {
        const { 
            platform, 
            productName, 
            downloadUrl, 
            userId, 
            orderId 
        } = shareData

        try {
            const shareResult = await this.performShare(platform, {
                title: `🎵 我用AI唱了《${productName}》`,
                text: `快来听听我的AI声音定制作品！使用Claw AI，让你的声音也能唱出美妙旋律~`,
                url: downloadUrl || window.location.href,
                hashtags: ['AI声音定制', 'ClawAI', '音乐创作']
            })

            // 记录分享历史
            this.recordShareHistory(userId, orderId, platform, shareResult)

            // 检查是否发放分享奖励
            const rewardResult = this.checkAndGrantShareReward(userId, orderId)

            return {
                success: true,
                shareId: shareResult.shareId,
                reward: rewardResult
            }

        } catch (error) {
            console.error('分享失败:', error)
            return {
                success: false,
                error: error.message
            }
        }
    }

    /**
     * 执行具体的分享操作
     */
    async performShare(platform, shareConfig) {
        const shareMethods = {
            'xiaohongshu': this.shareToXiaohongshu,
            'wechat': this.shareToWechat,
            'weibo': this.shareToWeibo,
            'qq': this.shareToQQ,
            'default': this.shareWithWebAPI
        }

        const shareFunction = shareMethods[platform] || shareMethods.default
        return await shareFunction.call(this, shareConfig)
    }

    /**
     * 小红书分享（模拟）
     */
    async shareToXiaohongshu(shareConfig) {
        // 模拟小红书分享API调用
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({
                    shareId: `xhs_${Date.now()}`,
                    platform: 'xiaohongshu',
                    timestamp: new Date().toISOString()
                })
            }, 1000)
        })
    }

    /**
     * 微信分享（模拟）
     */
    async shareToWechat(shareConfig) {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({
                    shareId: `wx_${Date.now()}`,
                    platform: 'wechat',
                    timestamp: new Date().toISOString()
                })
            }, 800)
        })
    }

    /**
     * 使用Web Share API分享
     */
    async shareWithWebAPI(shareConfig) {
        if (navigator.share) {
            try {
                await navigator.share(shareConfig)
                return {
                    shareId: `web_${Date.now()}`,
                    platform: 'web_share',
                    timestamp: new Date().toISOString()
                }
            } catch (error) {
                if (error.name !== 'AbortError') {
                    throw error
                }
            }
        }

        // 备用方案：复制到剪贴板
        const textToCopy = `${shareConfig.title}\n${shareConfig.text}\n${shareConfig.url}`
        await navigator.clipboard.writeText(textToCopy)
        
        return {
            shareId: `clipboard_${Date.now()}`,
            platform: 'clipboard',
            timestamp: new Date().toISOString(),
            message: '分享内容已复制到剪贴板'
        }
    }

    /**
     * 检查并发放分享奖励
     */
    checkAndGrantShareReward(userId, orderId) {
        const userShares = this.getUserShareHistory(userId)
        
        // 如果是首次分享，发放奖励
        if (userShares.length === 1) {
            const rewardCoupon = this.generateShareRewardCoupon(userId)
            
            return {
                granted: true,
                couponCode: rewardCoupon.code,
                discount: rewardCoupon.discount,
                message: '恭喜获得分享奖励优惠券！'
            }
        }

        return {
            granted: false,
            message: '继续分享可以获得更多奖励哦~'
        }
    }

    /**
     * 生成分享奖励优惠券
     */
    generateShareRewardCoupon(userId) {
        const couponCode = `SHARE${Date.now().toString().slice(-6)}`
        const coupon = {
            code: couponCode,
            discount: 10,
            type: 'share_reward',
            createdFor: userId,
            validUntil: this.getFutureDate(7),
            usageLimit: 1,
            usedCount: 0
        }

        this.couponCodes.set(couponCode, coupon)
        return coupon
    }

    /**
     * 验证优惠券
     */
    validateCoupon(couponCode, userId) {
        const coupon = this.couponCodes.get(couponCode)
        
        if (!coupon) {
            return { valid: false, error: '优惠券不存在' }
        }

        if (coupon.usedCount >= coupon.usageLimit) {
            return { valid: false, error: '优惠券已使用' }
        }

        if (new Date() > new Date(coupon.validUntil)) {
            return { valid: false, error: '优惠券已过期' }
        }

        if (coupon.createdFor && coupon.createdFor !== userId) {
            return { valid: false, error: '此优惠券不适用于当前用户' }
        }

        return { 
            valid: true, 
            discount: coupon.discount,
            coupon: coupon
        }
    }

    /**
     * 使用优惠券
     */
    useCoupon(couponCode, userId) {
        const validation = this.validateCoupon(couponCode, userId)
        
        if (!validation.valid) {
            return validation
        }

        const coupon = validation.coupon
        coupon.usedCount++
        
        return {
            success: true,
            discount: coupon.discount,
            message: '优惠券使用成功'
        }
    }

    /**
     * 获取用户可用的优惠券列表
     */
    getUserAvailableCoupons(userId) {
        const availableCoupons = []
        
        for (const [code, coupon] of this.couponCodes.entries()) {
            const validation = this.validateCoupon(code, userId)
            if (validation.valid) {
                availableCoupons.push({
                    code: coupon.code,
                    discount: coupon.discount,
                    type: coupon.type,
                    validUntil: coupon.validUntil
                })
            }
        }

        return availableCoupons
    }

    /**
     * 记录分享历史
     */
    recordShareHistory(userId, orderId, platform, shareResult) {
        const userHistory = this.shareHistory.get(userId) || []
        
        userHistory.push({
            userId,
            orderId,
            platform,
            shareId: shareResult.shareId,
            timestamp: new Date().toISOString(),
            rewardGranted: shareResult.reward?.granted || false
        })

        this.shareHistory.set(userId, userHistory)
    }

    /**
     * 获取用户分享历史
     */
    getUserShareHistory(userId) {
        return this.shareHistory.get(userId) || []
    }

    /**
     * 获取分享统计
     */
    getShareStatistics(userId) {
        const userShares = this.getUserShareHistory(userId)
        const platformStats = {}
        
        userShares.forEach(share => {
            platformStats[share.platform] = (platformStats[share.platform] || 0) + 1
        })

        return {
            totalShares: userShares.length,
            platformStats,
            lastShare: userShares.length > 0 ? userShares[userShares.length - 1] : null
        }
    }

    // 辅助方法
    getFutureDate(days) {
        const date = new Date()
        date.setDate(date.getDate() + days)
        return date.toISOString().split('T')[0]
    }
}

// 使用示例
export const socialShareSystem = new SocialShareSystem()

export default SocialShareSystem