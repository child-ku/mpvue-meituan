<template>
  <div class="food-container">
    <!-- 顶部分类导航 -->
    <div class="category-tabs">
      <div class="tab-item" v-for="(item, index) in categories" :key="index" @click="switchTab(index)" :class="{active: currentTab === index}">
        {{item.name}}
      </div>
    </div>

    <!-- 分类内容区域 -->
    <div class="tab-content">
      <!-- 奶茶咖啡页面 -->
      <div v-show="currentTab === 0" class="category-page">
        <div class="page-header">
          <h2>奶茶咖啡</h2>
          <p>精选人气饮品</p>
        </div>
        <div class="shop-list">
          <div class="shop-item" v-for="shop in milkTeaShops" :key="shop.id">
            <div class="shop-left">
              <img :src="shop.image" class="shop-image">
            </div>
            <div class="shop-right">
              <div class="shop-name">{{shop.name}}</div>
              <div class="shop-info">
                <span class="score">{{shop.score}}分</span>
                <span class="sales">{{shop.sales}}+月售</span>
                <span class="time">{{shop.time}}分钟</span>
              </div>
              <div class="shop-tags">
                <span class="tag" v-for="tag in shop.tags" :key="tag">{{tag}}</span>
              </div>
              <div class="shop-price">
                <span class="min-price">¥{{shop.minPrice}}起送</span>
                <span class="delivery">¥{{shop.delivery}}配送费</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 小吃快餐页面 -->
      <div v-show="currentTab === 1" class="category-page">
        <div class="page-header">
          <h2>小吃快餐</h2>
          <p>便捷美味，快速送达</p>
        </div>
        <div class="shop-list">
          <div class="shop-item" v-for="shop in snackShops" :key="shop.id">
            <div class="shop-left">
              <img :src="shop.image" class="shop-image">
            </div>
            <div class="shop-right">
              <div class="shop-name">{{shop.name}}</div>
              <div class="shop-info">
                <span class="score">{{shop.score}}分</span>
                <span class="sales">{{shop.sales}}+月售</span>
                <span class="time">{{shop.time}}分钟</span>
              </div>
              <div class="shop-tags">
                <span class="tag" v-for="tag in shop.tags" :key="tag">{{tag}}</span>
              </div>
              <div class="shop-price">
                <span class="min-price">¥{{shop.minPrice}}起送</span>
                <span class="delivery">¥{{shop.delivery}}配送费</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 美食排行页面 -->
      <div v-show="currentTab === 2" class="category-page">
        <div class="page-header">
          <h2>美食排行</h2>
          <p>全城销量榜</p>
        </div>
        <div class="ranking-list">
          <div class="ranking-item" v-for="(shop, index) in rankingShops" :key="shop.id">
            <div class="rank-number">{{index + 1}}</div>
            <div class="shop-left">
              <img :src="shop.image" class="shop-image">
            </div>
            <div class="shop-right">
              <div class="shop-name">{{shop.name}}</div>
              <div class="shop-info">
                <span class="score">{{shop.score}}分</span>
                <span class="sales">{{shop.sales}}+月售</span>
              </div>
              <div class="sales-desc">月售{{shop.sales}}单，排行第{{index + 1}}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- 学生专区页面 -->
      <div v-show="currentTab === 3" class="category-page">
        <div class="page-header">
          <h2>学生专区</h2>
          <p>专属优惠，学生专享</p>
        </div>
        <div class="discount-banner">
          <div class="discount-info">
            <h3>学生专享8折优惠</h3>
            <p>验证学生身份即可享受全场8折</p>
          </div>
        </div>
        <div class="shop-list">
          <div class="shop-item" v-for="shop in studentShops" :key="shop.id">
            <div class="shop-left">
              <img :src="shop.image" class="shop-image">
              <div class="student-tag">学生特惠</div>
            </div>
            <div class="shop-right">
              <div class="shop-name">{{shop.name}}</div>
              <div class="shop-info">
                <span class="score">{{shop.score}}分</span>
                <span class="sales">{{shop.sales}}+月售</span>
                <span class="time">{{shop.time}}分钟</span>
              </div>
              <div class="discount-price">
                <span class="original-price">原价：¥{{shop.originalPrice}}</span>
                <span class="student-price">学生价：¥{{shop.studentPrice}}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 限时秒杀板块 -->
    <div class="seckill-section">
      <div class="section-header">
        <h3>限时秒杀</h3>
        <div class="countdown">
          <span class="time-item">{{hour}}</span>
          <span>:</span>
          <span class="time-item">{{minute}}</span>
          <span>:</span>
          <span class="time-item">{{second}}</span>
        </div>
      </div>
      <div class="seckill-list">
        <div class="seckill-item" v-for="item in seckillItems" :key="item.id">
          <img :src="item.image" class="seckill-image">
          <div class="seckill-info">
            <div class="seckill-name">{{item.name}}</div>
            <div class="price-info">
              <span class="seckill-price">¥{{item.seckillPrice}}</span>
              <span class="original-price">¥{{item.originalPrice}}</span>
            </div>
            <div class="sales-progress">
              <div class="progress-bar">
                <div class="progress-fill" :style="{width: item.salesRate + '%'}"></div>
              </div>
              <span class="sales-text">{{item.sold}}/{{item.total}}</span>
            </div>
          </div>
          <button class="buy-btn">立即抢购</button>
        </div>
      </div>
    </div>

    <!-- 推荐商品板块 -->
    <div class="recommend-section">
      <div class="section-header">
        <h3>为你推荐</h3>
        <div class="filter-bar">
          <div class="filter-item" @click="switchFilter('sales')" :class="{active: currentFilter === 'sales'}">
            销量优先
          </div>
          <div class="filter-item" @click="switchFilter('distance')" :class="{active: currentFilter === 'distance'}">
            距离最近
          </div>
          <div class="filter-item" @click="switchFilter('score')" :class="{active: currentFilter === 'score'}">
            评分最高
          </div>
          <div class="filter-item" @click="switchFilter('price')" :class="{active: currentFilter === 'price'}">
            价格最低
          </div>
        </div>
      </div>
      <div class="recommend-list">
        <div class="shop-item" v-for="shop in filteredShops" :key="shop.id">
          <div class="shop-left">
            <img :src="shop.image" class="shop-image">
          </div>
          <div class="shop-right">
            <div class="shop-name">{{shop.name}}</div>
            <div class="shop-info">
              <span class="score">{{shop.score}}分</span>
              <span class="sales">{{shop.sales}}+月售</span>
              <span class="time">{{shop.time}}分钟</span>
            </div>
            <div class="shop-tags">
              <span class="tag" v-for="tag in shop.tags" :key="tag">{{tag}}</span>
            </div>
            <div class="shop-price">
              <span class="min-price">¥{{shop.minPrice}}起送</span>
              <span class="delivery">¥{{shop.delivery}}配送费</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      currentTab: 0,
      currentFilter: 'sales',
      hour: '02',
      minute: '59',
      second: '59',
      categories: [
        {name: '奶茶咖啡'},
        {name: '小吃快餐'},
        {name: '美食排行'},
        {name: '学生专区'}
      ],
      milkTeaShops: [
        {
          id: 1,
          name: '一点点',
          image: 'https://via.placeholder.com/120x120/FF6B6B/FFFFFF?text=一点点',
          score: 4.8,
          sales: 2000,
          time: 30,
          tags: ['奶茶', '网红店', '可堂食'],
          minPrice: 20,
          delivery: 3
        },
        {
          id: 2,
          name: 'CoCo都可',
          image: 'https://via.placeholder.com/120x120/4ECDC4/FFFFFF?text=CoCo',
          score: 4.7,
          sales: 1800,
          time: 25,
          tags: ['奶茶', '果茶', '冰淇淋'],
          minPrice: 15,
          delivery: 2
        },
        {
          id: 3,
          name: '喜茶',
          image: 'https://via.placeholder.com/120x120/FFE66D/333333?text=喜茶',
          score: 4.9,
          sales: 3000,
          time: 40,
          tags: ['网红店', '芝士茶', '多肉葡萄'],
          minPrice: 25,
          delivery: 5
        }
      ],
      snackShops: [
        {
          id: 1,
          name: '麦当劳',
          image: 'https://via.placeholder.com/120x120/FFC107/FFFFFF?text=麦当劳',
          score: 4.6,
          sales: 5000,
          time: 20,
          tags: ['汉堡', '炸鸡', '薯条'],
          minPrice: 30,
          delivery: 4
        },
        {
          id: 2,
          name: '肯德基',
          image: 'https://via.placeholder.com/120x120/FF5722/FFFFFF?text=肯德基',
          score: 4.7,
          sales: 4800,
          time: 15,
          tags: ['全家桶', '原味鸡', '早餐'],
          minPrice: 25,
          delivery: 3
        },
        {
          id: 3,
          name: '正新鸡排',
          image: 'https://via.placeholder.com/120x120/795548/FFFFFF?text=正新鸡排',
          score: 4.5,
          sales: 3200,
          time: 25,
          tags: ['鸡排', '小吃', '奶茶'],
          minPrice: 15,
          delivery: 2
        }
      ],
      rankingShops: [
        {
          id: 1,
          name: '兰州拉面',
          image: 'https://via.placeholder.com/120x120/9C27B0/FFFFFF?text=兰州拉面',
          score: 4.6,
          sales: 8000
        },
        {
          id: 2,
          name: '沙县小吃',
          image: 'https://via.placeholder.com/120x120/009688/FFFFFF?text=沙县小吃',
          score: 4.5,
          sales: 7500
        },
        {
          id: 3,
          name: '黄焖鸡米饭',
          image: 'https://via.placeholder.com/120x120/FF5722/FFFFFF?text=黄焖鸡',
          score: 4.7,
          sales: 7000
        }
      ],
      studentShops: [
        {
          id: 1,
          name: '益禾堂',
          image: 'https://via.placeholder.com/120x120/8BC34A/FFFFFF?text=益禾堂',
          score: 4.6,
          sales: 2000,
          time: 25,
          originalPrice: 18,
          studentPrice: 14.4
        },
        {
          id: 2,
          name: '隆江猪脚饭',
          image: 'https://via.placeholder.com/120x120/FF9800/FFFFFF?text=猪脚饭',
          score: 4.5,
          sales: 1500,
          time: 30,
          originalPrice: 22,
          studentPrice: 17.6
        }
      ],
      seckillItems: [
        {
          id: 1,
          name: '珍珠奶茶',
          image: 'https://via.placeholder.com/100x100/FF6B6B/FFFFFF?text=奶茶',
          seckillPrice: 9.9,
          originalPrice: 16,
          sold: 86,
          total: 100,
          salesRate: 86
        },
        {
          id: 2,
          name: '香辣鸡腿堡',
          image: 'https://via.placeholder.com/100x100/4CAF50/FFFFFF?text=汉堡',
          seckillPrice: 12.9,
          originalPrice: 22,
          sold: 63,
          total: 100,
          salesRate: 63
        },
        {
          id: 3,
          name: '上校鸡块',
          image: 'https://via.placeholder.com/100x100/FFC107/FFFFFF?text=鸡块',
          seckillPrice: 6.9,
          originalPrice: 12,
          sold: 45,
          total: 100,
          salesRate: 45
        }
      ],
      recommendShops: [
        {
          id: 1,
          name: '一点点',
          image: 'https://via.placeholder.com/120x120/FF6B6B/FFFFFF?text=一点点',
          score: 4.8,
          sales: 2000,
          time: 30,
          distance: 500,
          minPrice: 20,
          delivery: 3,
          tags: ['奶茶', '网红店']
        },
        {
          id: 2,
          name: '麦当劳',
          image: 'https://via.placeholder.com/120x120/FFC107/FFFFFF?text=麦当劳',
          score: 4.6,
          sales: 5000,
          time: 20,
          distance: 800,
          minPrice: 30,
          delivery: 4,
          tags: ['汉堡', '炸鸡']
        },
        {
          id: 3,
          name: '正新鸡排',
          image: 'https://via.placeholder.com/120x120/795548/FFFFFF?text=正新鸡排',
          score: 4.5,
          sales: 3200,
          time: 25,
          distance: 300,
          minPrice: 15,
          delivery: 2,
          tags: ['鸡排', '小吃']
        },
        {
          id: 4,
          name: 'CoCo都可',
          image: 'https://via.placeholder.com/120x120/4ECDC4/FFFFFF?text=CoCo',
          score: 4.7,
          sales: 1800,
          time: 25,
          distance: 600,
          minPrice: 15,
          delivery: 2,
          tags: ['奶茶', '果茶']
        }
      ]
    }
  },
  computed: {
    filteredShops() {
      let shops = [...this.recommendShops]
      switch (this.currentFilter) {
        case 'sales':
          return shops.sort((a, b) => b.sales - a.sales)
        case 'distance':
          return shops.sort((a, b) => a.distance - b.distance)
        case 'score':
          return shops.sort((a, b) => b.score - a.score)
        case 'price':
          return shops.sort((a, b) => a.minPrice - b.minPrice)
        default:
          return shops
      }
    }
  },
  mounted() {
    this.startCountdown()
  },
  methods: {
    switchTab(index) {
      this.currentTab = index
    },
    switchFilter(filter) {
      this.currentFilter = filter
    },
    startCountdown() {
      setInterval(() => {
        let second = parseInt(this.second)
        let minute = parseInt(this.minute)
        let hour = parseInt(this.hour)

        second--
        if (second < 0) {
          second = 59
          minute--
          if (minute < 0) {
            minute = 59
            hour--
            if (hour < 0) {
              hour = 2
              minute = 59
              second = 59
            }
          }
        }

        this.hour = hour.toString().padStart(2, '0')
        this.minute = minute.toString().padStart(2, '0')
        this.second = second.toString().padStart(2, '0')
      }, 1000)
    }
  }
}
</script>

<style scoped>
.food-container {
  background-color: #f5f5f5;
  min-height: 100vh;
}

/* 分类导航 */
.category-tabs {
  display: flex;
  background-color: #fff;
  border-bottom: 1px solid #eee;
}

.tab-item {
  flex: 1;
  text-align: center;
  padding: 20rpx 0;
  font-size: 32rpx;
  color: #666;
  position: relative;
}

.tab-item.active {
  color: #ff6700;
  font-weight: bold;
}

.tab-item.active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 60rpx;
  height: 6rpx;
  background-color: #ff6700;
  border-radius: 3rpx;
}

/* 分类页面 */
.tab-content {
  background-color: #f5f5f5;
}

.category-page {
  padding: 20rpx;
}

.page-header {
  text-align: center;
  padding: 40rpx 0;
}

.page-header h2 {
  font-size: 36rpx;
  color: #333;
  margin-bottom: 10rpx;
}

.page-header p {
  font-size: 28rpx;
  color: #999;
}

/* 店铺列表 */
.shop-list {
  margin-top: 20rpx;
}

.shop-item {
  display: flex;
  background-color: #fff;
  padding: 20rpx;
  margin-bottom: 20rpx;
  border-radius: 12rpx;
}

.shop-left {
  margin-right: 20rpx;
  position: relative;
}

.shop-image {
  width: 120rpx;
  height: 120rpx;
  border-radius: 12rpx;
}

.student-tag {
  position: absolute;
  top: -10rpx;
  left: -10rpx;
  background-color: #ff6700;
  color: #fff;
  padding: 5rpx 10rpx;
  border-radius: 10rpx;
  font-size: 20rpx;
}

.shop-right {
  flex: 1;
}

.shop-name {
  font-size: 32rpx;
  color: #333;
  font-weight: bold;
  margin-bottom: 15rpx;
}

.shop-info {
  display: flex;
  justify-content: space-between;
  margin-bottom: 15rpx;
  font-size: 24rpx;
  color: #999;
}

.shop-tags {
  display: flex;
  flex-wrap: wrap;
  margin-bottom: 15rpx;
}

.tag {
  background-color: #f0f0f0;
  color: #666;
  padding: 5rpx 15rpx;
  border-radius: 15rpx;
  font-size: 22rpx;
  margin-right: 15rpx;
  margin-bottom: 10rpx;
}

.shop-price {
  display: flex;
  justify-content: space-between;
  font-size: 24rpx;
  color: #999;
}

.discount-price {
  display: flex;
  flex-direction: column;
  gap: 10rpx;
  font-size: 24rpx;
}

.original-price {
  color: #999;
  text-decoration: line-through;
}

.student-price {
  color: #ff6700;
  font-weight: bold;
}

/* 排行榜 */
.ranking-list {
  margin-top: 20rpx;
}

.ranking-item {
  display: flex;
  align-items: center;
  background-color: #fff;
  padding: 20rpx;
  margin-bottom: 20rpx;
  border-radius: 12rpx;
}

.rank-number {
  width: 60rpx;
  height: 60rpx;
  line-height: 60rpx;
  text-align: center;
  background-color: #ff6700;
  color: #fff;
  border-radius: 50%;
  font-size: 28rpx;
  font-weight: bold;
  margin-right: 20rpx;
}

.sales-desc {
  font-size: 24rpx;
  color: #999;
  margin-top: 10rpx;
}

/* 限时秒杀 */
.seckill-section {
  background-color: #fff;
  margin: 20rpx;
  border-radius: 12rpx;
  padding: 20rpx;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30rpx;
  padding-bottom: 20rpx;
  border-bottom: 1px solid #eee;
}

.section-header h3 {
  font-size: 32rpx;
  color: #333;
  font-weight: bold;
}

.countdown {
  display: flex;
  align-items: center;
  gap: 10rpx;
}

.time-item {
  background-color: #333;
  color: #fff;
  padding: 5rpx 15rpx;
  border-radius: 8rpx;
  font-size: 24rpx;
  font-weight: bold;
}

.seckill-list {
  display: flex;
  gap: 20rpx;
  overflow-x: auto;
  padding-bottom: 20rpx;
}

.seckill-item {
  width: 200rpx;
  flex-shrink: 0;
  text-align: center;
}

.seckill-image {
  width: 150rpx;
  height: 150rpx;
  border-radius: 12rpx;
  margin-bottom: 15rpx;
}

.seckill-name {
  font-size: 26rpx;
  color: #333;
  margin-bottom: 10rpx;
}

.price-info {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 15rpx;
  margin-bottom: 15rpx;
}

.seckill-price {
  font-size: 28rpx;
  color: #ff6700;
  font-weight: bold;
}

.price-info .original-price {
  font-size: 22rpx;
  color: #999;
  text-decoration: line-through;
}

.sales-progress {
  margin-bottom: 15rpx;
}

.progress-bar {
  width: 100%;
  height: 8rpx;
  background-color: #f0f0f0;
  border-radius: 4rpx;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background-color: #ff6700;
  border-radius: 4rpx;
  transition: width 0.3s ease;
}

.sales-text {
  font-size: 20rpx;
  color: #999;
  margin-top: 5rpx;
}

.buy-btn {
  background-color: #ff6700;
  color: #fff;
  border: none;
  padding: 10rpx 20rpx;
  border-radius: 20rpx;
  font-size: 24rpx;
}

/* 推荐商品 */
.recommend-section {
  background-color: #fff;
  margin: 20rpx;
  border-radius: 12rpx;
  padding: 20rpx;
}

.filter-bar {
  display: flex;
  gap: 20rpx;
}

.filter-item {
  padding: 10rpx 20rpx;
  background-color: #f0f0f0;
  border-radius: 20rpx;
  font-size: 24rpx;
  color: #666;
}

.filter-item.active {
  background-color: #ff6700;
  color: #fff;
}

.recommend-list {
  margin-top: 20rpx;
}
</style>
