<template>
  <div class="food-container">
    <!-- 分类导航 -->
    <div class="category-nav">
      <div class="nav-item" :class="{active: activeTab === index}" v-for="(item, index) in categoryTabs" :key="index" @click="switchTab(index)">
        <span>{{item.name}}</span>
      </div>
    </div>

    <!-- 限时秒杀板块 -->
    <div class="seckill-section" v-if="activeTab === 0">
      <div class="section-header">
        <div class="header-left">
          <i class="icon mt-fire-o"></i>
          <span>限时秒杀</span>
          <div class="countdown">
            <span class="time-item">{{hour}}</span>
            <span>:</span>
            <span class="time-item">{{minute}}</span>
            <span>:</span>
            <span class="time-item">{{second}}</span>
          </div>
        </div>
        <div class="header-right">
          <span>更多</span>
          <i class="icon mt-arrow-right-o"></i>
        </div>
      </div>
      <div class="seckill-list">
        <div class="seckill-item" v-for="(item, index) in seckillList" :key="index">
          <img class="item-img" :src="item.image">
          <div class="item-info">
            <div class="item-name">{{item.name}}</div>
            <div class="price-row">
              <span class="now-price">¥{{item.nowPrice}}</span>
              <span class="old-price">¥{{item.oldPrice}}</span>
            </div>
            <div class="sale-row">
              <span class="sale-text">已售{{item.sold}}</span>
              <div class="progress-bar">
                <div class="progress-inner" :style="{width: item.progress + '%'}"></div>
              </div>
            </div>
          </div>
          <button class="buy-btn">立即抢购</button>
        </div>
      </div>
    </div>

    <!-- 推荐商品板块 -->
    <div class="goods-section">
      <div class="filter-bar">
        <div class="filter-item" :class="{active: activeFilter === index}" v-for="(item, index) in filterList" :key="index" @click="switchFilter(index)">
          <span>{{item.name}}</span>
          <i class="icon" :class="item.icon" v-if="item.icon"></i>
        </div>
      </div>
      <div class="goods-list">
        <div class="goods-item" v-for="(item, index) in goodsList" :key="index">
          <div class="item-left">
            <img class="goods-img" :src="item.image">
            <div class="tag" v-if="item.tag">{{item.tag}}</div>
          </div>
          <div class="item-right">
            <div class="goods-name">{{item.name}}</div>
            <div class="goods-desc">{{item.desc}}</div>
            <div class="rating-row">
              <div class="rating">
                <i class="icon mt-star-s" v-for="n in 5" :key="n" :class="{active: n <= item.rating}"></i>
                <span>{{item.rating}}</span>
              </div>
              <span class="sales">月售{{item.sales}}</span>
              <span class="distance">{{item.distance}}</span>
            </div>
            <div class="price-row">
              <span class="min-price">¥{{item.minPrice}}起</span>
              <span class="delivery-fee">配送¥{{item.deliveryFee}}</span>
              <span class="delivery-time">{{item.deliveryTime}}分钟</span>
            </div>
            <div class="activity-list">
              <span class="activity-tag" v-for="(act, idx) in item.activities" :key="idx">{{act}}</span>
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
      activeTab: 0,
      categoryTabs: [
        {name: '奶茶咖啡'},
        {name: '小吃快餐'},
        {name: '美食排行'},
        {name: '学生专区'}
      ],
      activeFilter: 0,
      filterList: [
        {name: '销量最高'},
        {name: '离我最近', icon: 'mt-location-o'},
        {name: '评分最高', icon: 'mt-star-s'},
        {name: '价格最低'},
        {name: '筛选', icon: 'mt-filter-o'}
      ],
      hour: '02',
      minute: '59',
      second: '48',
      seckillList: [
        {
          image: 'https://picsum.photos/id/292/200/200',
          name: '经典珍珠奶茶',
          nowPrice: 9.9,
          oldPrice: 16,
          sold: '326',
          progress: 75
        },
        {
          image: 'https://picsum.photos/id/431/200/200',
          name: '香辣鸡腿堡',
          nowPrice: 12.9,
          oldPrice: 22,
          sold: '512',
          progress: 92
        },
        {
          image: 'https://picsum.photos/id/225/200/200',
          name: '抹茶红豆圣代',
          nowPrice: 6.9,
          oldPrice: 12,
          sold: '218',
          progress: 63
        },
        {
          image: 'https://picsum.photos/id/312/200/200',
          name: '至尊牛肉披萨',
          nowPrice: 29.9,
          oldPrice: 58,
          sold: '167',
          progress: 45
        }
      ],
      goodsList: [
        {
          image: 'https://picsum.photos/id/225/200/200',
          name: '一点点奶茶',
          desc: '正宗台式奶茶，口感丝滑',
          rating: 4.8,
          sales: 1256,
          distance: '800m',
          minPrice: 12,
          deliveryFee: 3,
          deliveryTime: '30',
          tag: '新店',
          activities: ['满20减5', '第二杯半价']
        },
        {
          image: 'https://picsum.photos/id/292/200/200',
          name: '肯德基宅急送',
          desc: '香辣鸡腿堡超值套餐',
          rating: 4.6,
          sales: 2345,
          distance: '1.2km',
          minPrice: 19,
          deliveryFee: 5,
          deliveryTime: '45',
          tag: '美团专送',
          activities: ['满39减10', '免配送费']
        },
        {
          image: 'https://picsum.photos/id/431/200/200',
          name: '兰州拉面',
          desc: '正宗牛肉拉面，汤鲜味美',
          rating: 4.7,
          sales: 892,
          distance: '500m',
          minPrice: 16,
          deliveryFee: 2,
          deliveryTime: '25',
          tag: '',
          activities: ['满15减3', '下单送卤蛋']
        },
        {
          image: 'https://picsum.photos/id/312/200/200',
          name: '古茗奶茶',
          desc: '伯牙绝弦，茶香四溢',
          rating: 4.9,
          sales: 1876,
          distance: '950m',
          minPrice: 15,
          deliveryFee: 4,
          deliveryTime: '35',
          tag: '好评商家',
          activities: ['满25减8', '会员8折']
        },
        {
          image: 'https://picsum.photos/id/433/200/200',
          name: '正新鸡排',
          desc: '大鸡排，外酥里嫩',
          rating: 4.5,
          sales: 3120,
          distance: '600m',
          minPrice: 13,
          deliveryFee: 3,
          deliveryTime: '20',
          tag: '',
          activities: ['满20减6', '买一送一']
        }
      ]
    };
  },
  methods: {
    switchTab(index) {
      this.activeTab = index;
      // 根据不同标签切换不同的商品列表
      this.updateGoodsList();
    },
    switchFilter(index) {
      this.activeFilter = index;
      // 根据筛选条件排序商品列表
      this.sortGoodsList();
    },
    updateGoodsList() {
      // 根据不同分类更新商品列表
      const tabData = {
        0: [ // 奶茶咖啡
          {image: 'https://picsum.photos/id/225/200/200', name: '一点点奶茶', desc: '正宗台式奶茶，口感丝滑', rating: 4.8, sales: 1256, distance: '800m', minPrice: 12, deliveryFee: 3, deliveryTime: '30', tag: '新店', activities: ['满20减5', '第二杯半价']},
          {image: 'https://picsum.photos/id/312/200/200', name: '古茗奶茶', desc: '伯牙绝弦，茶香四溢', rating: 4.9, sales: 1876, distance: '950m', minPrice: 15, deliveryFee: 4, deliveryTime: '35', tag: '好评商家', activities: ['满25减8', '会员8折']},
          {image: 'https://picsum.photos/id/229/200/200', name: '蜜雪冰城', desc: '摩天脆脆冰淇淋', rating: 4.6, sales: 2567, distance: '700m', minPrice: 3, deliveryFee: 2, deliveryTime: '25', tag: '', activities: ['满10减2', '特价饮品']}
        ],
        1: [ // 小吃快餐
          {image: 'https://picsum.photos/id/431/200/200', name: '肯德基宅急送', desc: '香辣鸡腿堡超值套餐', rating: 4.6, sales: 2345, distance: '1.2km', minPrice: 19, deliveryFee: 5, deliveryTime: '45', tag: '美团专送', activities: ['满39减10', '免配送费']},
          {image: 'https://picsum.photos/id/433/200/200', name: '正新鸡排', desc: '大鸡排，外酥里嫩', rating: 4.5, sales: 3120, distance: '600m', minPrice: 13, deliveryFee: 3, deliveryTime: '20', tag: '', activities: ['满20减6', '买一送一']},
          {image: 'https://picsum.photos/id/292/200/200', name: '兰州拉面', desc: '正宗牛肉拉面，汤鲜味美', rating: 4.7, sales: 892, distance: '500m', minPrice: 16, deliveryFee: 2, deliveryTime: '25', tag: '', activities: ['满15减3', '下单送卤蛋']}
        ],
        2: [ // 美食排行
          {image: 'https://picsum.photos/id/433/200/200', name: '正新鸡排', desc: '月售3120单', rating: 4.5, sales: 3120, distance: '600m', minPrice: 13, deliveryFee: 3, deliveryTime: '20', tag: '销量第1', activities: ['满20减6', '买一送一']},
          {image: 'https://picsum.photos/id/229/200/200', name: '蜜雪冰城', desc: '月售2567单', rating: 4.6, sales: 2567, distance: '700m', minPrice: 3, deliveryFee: 2, deliveryTime: '25', tag: '销量第2', activities: ['满10减2', '特价饮品']},
          {image: 'https://picsum.photos/id/431/200/200', name: '肯德基宅急送', desc: '月售2345单', rating: 4.6, sales: 2345, distance: '1.2km', minPrice: 19, deliveryFee: 5, deliveryTime: '45', tag: '销量第3', activities: ['满39减10', '免配送费']}
        ],
        3: [ // 学生专区
          {image: 'https://picsum.photos/id/225/200/200', name: '一点点奶茶', desc: '学生专享优惠', rating: 4.8, sales: 1256, distance: '800m', minPrice: 9.9, deliveryFee: 0, deliveryTime: '30', tag: '学生特惠', activities: ['学生立减3元', '第二杯半价']},
          {image: 'https://picsum.photos/id/433/200/200', name: '正新鸡排', desc: '学生专属套餐', rating: 4.5, sales: 3120, distance: '600m', minPrice: 9.9, deliveryFee: 0, deliveryTime: '20', tag: '学生特惠', activities: ['学生套餐9.9元']},
          {image: 'https://picsum.photos/id/229/200/200', name: '蜜雪冰城', desc: '学生特价', rating: 4.6, sales: 2567, distance: '700m', minPrice: 2, deliveryFee: 0, deliveryTime: '25', tag: '学生特惠', activities: ['冰淇淋2元']}
        ]
      };
      this.goodsList = tabData[this.activeTab];
    },
    sortGoodsList() {
      // 根据筛选条件排序
      const sortedList = [...this.goodsList];
      switch(this.activeFilter) {
        case 0: // 销量最高
          sortedList.sort((a, b) => b.sales - a.sales);
          break;
        case 1: // 离我最近
          sortedList.sort((a, b) => {
            const aDist = parseFloat(a.distance);
            const bDist = parseFloat(b.distance);
            return aDist - bDist;
          });
          break;
        case 2: // 评分最高
          sortedList.sort((a, b) => b.rating - a.rating);
          break;
        case 3: // 价格最低
          sortedList.sort((a, b) => a.minPrice - b.minPrice);
          break;
      }
      this.goodsList = sortedList;
    }
  },
  mounted() {
    this.updateGoodsList();
    // 倒计时定时器
    setInterval(() => {
      this.second = parseInt(this.second) - 1;
      if (this.second < 0) {
        this.second = 59;
        this.minute = parseInt(this.minute) - 1;
        if (this.minute < 0) {
          this.minute = 59;
          this.hour = parseInt(this.hour) - 1;
          if (this.hour < 0) {
            this.hour = 0;
            this.minute = 0;
            this.second = 0;
          }
        }
      }
      this.hour = this.hour.toString().padStart(2, '0');
      this.minute = this.minute.toString().padStart(2, '0');
      this.second = this.second.toString().padStart(2, '0');
    }, 1000);
  }
};
</script>

<style lang="scss" scoped>
.food-container {
  background-color: #f5f5f5;
  min-height: 100vh;

  .category-nav {
    display: flex;
    background-color: #fff;
    border-bottom: 1px solid #eee;
    .nav-item {
      flex: 1;
      text-align: center;
      padding: 30rpx 0;
      font-size: 32rpx;
      color: #666;
      position: relative;
      &.active {
        color: #FFC24A;
        &::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 60rpx;
          height: 6rpx;
          background-color: #FFC24A;
          border-radius: 3rpx;
        }
      }
    }
  }

  .seckill-section {
    background-color: #fff;
    margin: 20rpx;
    border-radius: 16rpx;
    overflow: hidden;

    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 20rpx 30rpx;
      border-bottom: 1px solid #f0f0f0;

      .header-left {
        display: flex;
        align-items: center;
        .icon {
          color: #ff4d4f;
          font-size: 36rpx;
          margin-right: 15rpx;
        }
        span {
          font-size: 32rpx;
          font-weight: bold;
          color: #333;
          margin-right: 20rpx;
        }
        .countdown {
          display: flex;
          align-items: center;
          background-color: #333;
          color: #fff;
          padding: 8rpx 15rpx;
          border-radius: 8rpx;
          .time-item {
            font-size: 24rpx;
            width: 40rpx;
            text-align: center;
          }
          span:nth-child(2), span:nth-child(4) {
            font-size: 20rpx;
            margin: 0 4rpx;
          }
        }
      }

      .header-right {
        display: flex;
        align-items: center;
        color: #999;
        font-size: 28rpx;
        .icon {
          font-size: 24rpx;
          margin-left: 8rpx;
        }
      }
    }

    .seckill-list {
      display: flex;
      padding: 20rpx;
      overflow-x: auto;

      .seckill-item {
        width: 280rpx;
        margin-right: 20rpx;
        flex-shrink: 0;

        .item-img {
          width: 100%;
          height: 280rpx;
          border-radius: 12rpx;
          object-fit: cover;
        }

        .item-info {
          margin-top: 15rpx;

          .item-name {
            font-size: 28rpx;
            color: #333;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
            margin-bottom: 10rpx;
          }

          .price-row {
            display: flex;
            align-items: center;
            margin-bottom: 10rpx;
            .now-price {
              color: #ff4d4f;
              font-size: 32rpx;
              font-weight: bold;
            }
            .old-price {
              color: #999;
              font-size: 24rpx;
              text-decoration: line-through;
              margin-left: 15rpx;
            }
          }

          .sale-row {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 20rpx;
            .sale-text {
              font-size: 24rpx;
              color: #999;
            }
            .progress-bar {
              width: 120rpx;
              height: 12rpx;
              background-color: #f0f0f0;
              border-radius: 6rpx;
              overflow: hidden;
              .progress-inner {
                height: 100%;
                background-color: #ff4d4f;
                transition: width 0.3s;
              }
            }
          }
        }

        .buy-btn {
          width: 100%;
          background-color: #ff4d4f;
          color: #fff;
          border: none;
          border-radius: 8rpx;
          padding: 20rpx;
          font-size: 28rpx;
        }
      }
    }
  }

  .goods-section {
    background-color: #fff;
    margin: 0 20rpx 20rpx;
    border-radius: 16rpx;
    overflow: hidden;

    .filter-bar {
      display: flex;
      padding: 20rpx 30rpx;
      border-bottom: 1px solid #f0f0f0;
      .filter-item {
        flex: 1;
        text-align: center;
        font-size: 28rpx;
        color: #666;
        display: flex;
        align-items: center;
        justify-content: center;
        .icon {
          font-size: 24rpx;
          margin-left: 8rpx;
        }
        &.active {
          color: #FFC24A;
        }
      }
    }

    .goods-list {
      .goods-item {
        display: flex;
        padding: 30rpx;
        border-bottom: 1px solid #f0f0f0;
        &:last-child {
          border-bottom: none;
        }

        .item-left {
          width: 200rpx;
          height: 200rpx;
          position: relative;
          .goods-img {
            width: 100%;
            height: 100%;
            border-radius: 12rpx;
            object-fit: cover;
          }
          .tag {
            position: absolute;
            top: 10rpx;
            left: 10rpx;
            background-color: #FFC24A;
            color: #fff;
            font-size: 20rpx;
            padding: 6rpx 12rpx;
            border-radius: 6rpx;
          }
        }

        .item-right {
          flex: 1;
          margin-left: 30rpx;
          display: flex;
          flex-direction: column;
          justify-content: space-between;

          .goods-name {
            font-size: 32rpx;
            color: #333;
            font-weight: bold;
            margin-bottom: 10rpx;
          }

          .goods-desc {
            font-size: 26rpx;
            color: #999;
            margin-bottom: 15rpx;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
          }

          .rating-row {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 15rpx;
            .rating {
              display: flex;
              align-items: center;
              .icon {
                font-size: 24rpx;
                color: #ddd;
                &.active {
                  color: #FFC24A;
                }
              }
              span {
                font-size: 26rpx;
                color: #666;
                margin-left: 10rpx;
              }
            }
            .sales, .distance {
              font-size: 24rpx;
              color: #999;
            }
          }

          .price-row {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 15rpx;
            .min-price {
              font-size: 30rpx;
              color: #ff4d4f;
              font-weight: bold;
            }
            .delivery-fee, .delivery-time {
              font-size: 24rpx;
              color: #999;
            }
          }

          .activity-list {
            display: flex;
            flex-wrap: wrap;
            .activity-tag {
              background-color: #fff7e6;
              color: #FFC24A;
              font-size: 22rpx;
              padding: 6rpx 12rpx;
              border-radius: 6rpx;
              margin-right: 15rpx;
              margin-bottom: 10rpx;
            }
          }
        }
      }
    }
  }
}
</style>