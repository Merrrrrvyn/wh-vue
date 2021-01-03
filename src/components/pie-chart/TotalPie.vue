<template>
  <div class="pie">
    <div class="pie-chart" ref="pie-chart"></div>
  </div>
</template>

<script>
var echarts = require("echarts");
export default {
  name: "TotalPie",
  data() {
    return {
      PieChart: {},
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
    this.getPieChart();
    window.onresize = () => this.PieChart.resize();
  },
  methods: {
    getPieChart() {
      this.PieChart = echarts.init(this.$el);
      this.PieChart.setOption({
        title: {
        //   text: this.title,
          text: "總工時",
          bottom: "3%",
          left: "20%",
          textStyle: {
            fontWeight: "normal",
            fontSize: 20
          },
        },
        tooltip: {
          trigger: "item",
          formatter: "{a} <br/>{b}: {c}h ({d}%)",
        },
        legend: {
          orient: "vertical",
          x: "left",
          left: "62%",
          top: "10%",
        //   data: this.items,
          data: ['Hauxi', 'DFI', 'I40', 'Logistics', 'Others']
        },
        grid: {
          left: "1%",
          right: "3%",
          bottom: "8%",
          containLabel: true,
        },
        series: [
          {
            name: "Type",
            type: "pie",
            radius: ["75%", "55%"],
            center: ["32%", "46%"],
            avoidLabelOverlap: false,
            label: {
              normal: {
                show: true,
                position: "center",
                formatter: "200" + "h",
                // formatter: this.allWorkingHours.toString() + "h",
                fontSize: "25",
              },
              emphasis: {
                show: true,
                textStyle: {
                  fontSize: "30",
                  fontWeight: "bold",
                  backgroundColor: "white",
                },
              },
            },
            labelLine: {
              normal: {
                show: false,
              },
            },
            // data: this.allDate,
            data: [
              {
                value: 335, name: 'Huaxi',
                // itemStyle:{color: 'yellow'}
              },
              { value: 310, name: 'DFI' },
              { value: 234, name: 'I40' },
              { value: 234, name: 'Logistics' },
              { value: 135, name: 'Others' }
            ]
          },
        ],
      });
    },
  },
};
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>
.pie {
  width: 100%;
  height: 100%;
}
.pie-chart {
  width: 100%;
  height: 100%;
}
</style>