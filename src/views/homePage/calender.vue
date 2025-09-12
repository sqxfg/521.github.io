<template>
  <div class="calendar-container max-w-md mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
    <!-- 日历头部 -->
    <div class="calendar-header bg-blue-600 text-white p-4 flex justify-between items-center cursor-pointer" @click="toggleExpand">
      <h2 class="text-xl font-semibold">
        {{ currentYear }}年 {{ currentMonth + 1 }}月
      </h2>
      <button class="text-white focus:outline-none">
        <i class="fa" :class="isExpanded ? 'fa-chevron-up' : 'fa-chevron-down'"></i>
      </button>
    </div>

    <!-- 星期标题 -->
    <div v-if="isExpanded" class="weekdays grid grid-cols-7 border-b">
      <div class="text-center py-2 font-medium text-gray-600">日</div>
      <div class="text-center py-2 font-medium text-gray-600">一</div>
      <div class="text-center py-2 font-medium text-gray-600">二</div>
      <div class="text-center py-2 font-medium text-gray-600">三</div>
      <div class="text-center py-2 font-medium text-gray-600">四</div>
      <div class="text-center py-2 font-medium text-gray-600">五</div>
      <div class="text-center py-2 font-medium text-gray-600">六</div>
    </div>

    <!-- 日历主体 -->
    <div v-if="isExpanded" class="calendar-body">
      <!-- 月份导航 -->
      <div class="flex justify-between items-center p-2 border-b">
        <button @click="prevMonth" class="p-2 hover:bg-gray-100 rounded-full transition">
          <i class="fa fa-chevron-left text-gray-600"></i>
        </button>
        <div class="text-center">
          <span class="text-gray-800 font-medium">
            {{ currentYear }}年 {{ currentMonth + 1 }}月
          </span>
        </div>
        <button @click="nextMonth" class="p-2 hover:bg-gray-100 rounded-full transition">
          <i class="fa fa-chevron-right text-gray-600"></i>
        </button>
      </div>

      <!-- 日期网格 -->
      <div class="grid grid-cols-7 gap-1 p-2">
        <!-- 上月剩余日期 -->
        <div v-for="day in prevMonthDays" :key="'prev-' + day" class="text-center py-3 text-gray-400 bg-gray-50 rounded-md">
          {{ day }}
        </div>

        <!-- 本月日期 -->
        <div
            v-for="day in currentMonthDays"
            :key="day"
            class="text-center py-3 rounded-md cursor-pointer transition hover:bg-blue-100 relative"
            :class="{
            'bg-blue-600 text-white': isSelected(day),
            'font-bold': isToday(day)
          }"
            @click="selectDate(day)"
        >
          {{ day }}
          <span v-if="isToday(day)" class="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-red-500 rounded-full"></span>
        </div>

        <!-- 下月开始日期 -->
        <div v-for="day in nextMonthDays" :key="'next-' + day" class="text-center py-3 text-gray-400 bg-gray-50 rounded-md">
          {{ day }}
        </div>
      </div>
    </div>

    <!-- 选中日期显示 -->
    <div v-if="selectedDate" class="selected-date p-3 border-t bg-gray-50">
      <p class="text-gray-700">
        选中日期: {{ formatDate(selectedDate) }}
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue';

// 展开/收起状态
const isExpanded = ref(true);

// 当前年月
const currentYear = ref(new Date().getFullYear());
const currentMonth = ref(new Date().getMonth());

// 选中的日期
const selectedDate = ref(new Date());

// 切换展开/收起状态
const toggleExpand = () => {
  isExpanded.value = !isExpanded.value;
};

// 计算当月的天数
const getDaysInMonth = (year, month) => {
  return new Date(year, month + 1, 0).getDate();
};

// 计算当月第一天是星期几 (0-6, 0是星期日)
const getFirstDayOfMonth = (year, month) => {
  return new Date(year, month, 1).getDay();
};

// 计算上月剩余天数
const prevMonthDays = computed(() => {
  const firstDay = getFirstDayOfMonth(currentYear.value, currentMonth.value);
  const prevMonth = currentMonth.value === 0 ? 11 : currentMonth.value - 1;
  const prevYear = currentMonth.value === 0 ? currentYear.value - 1 : currentYear.value;
  const daysInPrevMonth = getDaysInMonth(prevYear, prevMonth);

  return Array.from({ length: firstDay }, (_, i) => daysInPrevMonth - firstDay + 1 + i);
});

// 计算当月天数数组
const currentMonthDays = computed(() => {
  const days = getDaysInMonth(currentYear.value, currentMonth.value);
  return Array.from({ length: days }, (_, i) => i + 1);
});

// 计算下月开始天数
const nextMonthDays = computed(() => {
  const totalDays = prevMonthDays.value.length + currentMonthDays.value.length;
  const remaining = 42 - totalDays; // 6行 × 7列 = 42天
  return Array.from({ length: remaining }, (_, i) => i + 1);
});

// 切换到上月
const prevMonth = () => {
  if (currentMonth.value === 0) {
    currentMonth.value = 11;
    currentYear.value--;
  } else {
    currentMonth.value--;
  }
};

// 切换到下月
const nextMonth = () => {
  if (currentMonth.value === 11) {
    currentMonth.value = 0;
    currentYear.value++;
  } else {
    currentMonth.value++;
  }
};

// 检查是否为选中日期
const isSelected = (day) => {
  return selectedDate.value.getDate() === day &&
      selectedDate.value.getMonth() === currentMonth.value &&
      selectedDate.value.getFullYear() === currentYear.value;
};

// 检查是否为今天
const isToday = (day) => {
  const today = new Date();
  return today.getDate() === day &&
      today.getMonth() === currentMonth.value &&
      today.getFullYear() === currentYear.value;
};

// 选择日期
const selectDate = (day) => {
  selectedDate.value = new Date(currentYear.value, currentMonth.value, day);
};

// 格式化日期显示
const formatDate = (date) => {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const weekDays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
  const weekDay = weekDays[date.getDay()];

  return `${year}年${month}月${day}日 ${weekDay}`;
};

// 监听当前年月变化，如果选中日期不在当前月，则清除选中状态
watch([currentYear, currentMonth], () => {
  if (selectedDate.value.getMonth() !== currentMonth.value ||
      selectedDate.value.getFullYear() !== currentYear.value) {
    // 可以选择清除选中状态或自动选中当前月的同一天
    // selectedDate.value = null;
  }
});
</script>

<style scoped>
.calendar-container {
  transition: all 0.3s ease;
}

.calendar-body {
  transition: max-height 0.3s ease;
}

/* 平滑展开收起动画 */
.grid-cols-7 {
  grid-template-columns: repeat(7, 1fr);
}

/* 日期悬停效果增强 */
.grid > div:hover:not(.bg-blue-600) {
  transform: scale(1.05);
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
}
</style>
