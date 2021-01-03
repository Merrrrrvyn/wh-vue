<template>
  <div class="bar">
    <div class="bar-chart" ref="bar-chart"></div>
  </div>
</template>

<script>
var echarts = require("echarts");
export default {
  name: "BarChart",
  data() {
    return {
        BarChart: {}
    };
  },
  props: {
    // data: {
    //   type: Object,
    //   default() {
    //     return {};
    //   },
    // },
  },
  mounted() {
    this.getBarChart();
    window.onresize = () => this.BarChart.resize();
  },
  methods: {
    getBarChart() {
      this.BarChart = echarts.init(this.$el);
      this.BarChart.setOption({
        tooltip: {
          trigger: "axis",
          axisPointer: {
            // 坐标轴指示器，坐标轴触发有效
            type: "shadow", // 默认为直线，可选为：'line' | 'shadow'
          },
        },
        legend: {
          data: ["Study", "Coding", "Others", "IT_Operation"],
          orient: "vertical",
          left: "left",
          top: "22%",
        },
        grid: {
          top: "10%",
          left: "11%",
          right: "2%",
          bottom: "5%",
          containLabel: true,
        },
        xAxis: [
          {
            type: "category",
            data: [
              "1月份",
              "2月份",
              "3月份",
              "4月份",
              "5月份",
              "6月份",
              "7月份",
              "8月份",
              "9月份",
              "10月份",
              "11月份",
              "12月份",
            ],
          },
        ],
        yAxis: [
          {
            type: "value",
          },
        ],
        series: [
          {
            name: "Study",
            type: "bar",
            barWidth: 30,
            stack: "工時統計",
            // data: this.studyData,
            data: [1,2,3,4,5,6,7,8,9,10,11,12],
            label: {
              show: true,
              position: "inside",
            },
          },
          {
            name: "Coding",
            type: "bar",
            stack: "工時統計",
            // data: this.codingData,
            data: [1,2,3,4,5,6,7,8,9,10,11,12],
            label: {
              show: true,
              position: "inside",
            },
          },
          {
            name: "Others",
            type: "bar",
            stack: "工時統計",
            // data: this.othersData,
            data: [1,2,3,4,5,6,7,8,9,10,11,12],
            label: {
              show: true,
              position: "inside",
            },
          },
          {
            name: "IT_Operation",
            type: "bar",
            stack: "工時統計",
            // data: this.issueData,
            data: [1,2,3,4,5,6,7,8,9,10,11,12],
            label: {
              show: true,
              position: "inside",
            },
          },
        ],
      });
    },
  },
};
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>
.bar {
  width: 100%;
  height: 100%;
}
.bar-chart {
  width: 100%;
  height: 100%;
  border: 1px red solid;
}
</style>