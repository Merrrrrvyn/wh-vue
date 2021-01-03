<template>
  <div class="pie">
    <div class="pie-chart" ref="pie-chart"></div>
  </div>
</template>

<script>
var echarts = require("echarts");
export default {
  name: "TypePie",
  data() {
    return {
      PieChart: {},
      colorList: [
        "#c23531",
        "#2f4554",
        "#61a0a8",
        "#d48265",
        "#91c7ae",
        "#749f83",
        "#ca8622",
        "#bda29a",
        "#6e7074",
        "#546570",
        "#c4ccd3",
      ],
      colorList2: [
        "#ffe4e3",
        "#e1f3ff",
        "#ddfbff",
        "#ffe8e0",
        "#e1f3ff",
        "#e1f3ff",
        "#e1f3ff",
        "#ddfbff",
        "#ffe8e0",
        "#e1f3ff",
      ],
    };
  },
  props: {
    order: {
      type: Number,
      default() {
        return {};
      },
    },
  },
  mounted() {
    this.getPieChart();
    window.onresize = () => this.PieChart.resize();
  },
  methods: {
    getPieChart() {
        console.log(`order:${this.order}`);
      this.PieChart = echarts.init(this.$el);
      this.PieChart.setOption({
        title: {
          //   text: this.title,
          text: "分工時",
          bottom: "5%",
          left: "30%",
          textStyle: {
            fontWeight: "normal",
            color: this.colorList[this.order],
            fontSize: 18
          },
        },
        grid: {
          top: "10%",
          left: "8%",
          right: "3%",
          bottom: "5%",
          containLabel: true,
        },
        tooltip: {
          trigger: "item",
          //   formatter: this.allDate[i].value + "h",
          formatter: "50" + "h",
        },
        series: [
          {
            name: "Type",
            type: "pie",
            radius: ["60%", "70%"],
            avoidLabelOverlap: false,
            label: {
              normal: {
                show: true,
                position: "center",
                // formatter: percnet + "%",
                formatter: "10" + "%",
                fontSize: "25",
                color: this.colorList[this.order],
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
            // data: [
            //   {
            //     value: this.allDate[i].value,
            //     name: this.allDate[i].name,
            //     itemStyle: { color: this.colorList[i] },
            //   },
            //   {
            //     value: this.allWorkingHours - this.allDate[i].value,
            //     itemStyle: { color: this.colorList2[i] },
            //   },
            // ],
            data: [
              {
                value: 10,
                name: "Huaxi",
                itemStyle: { color: this.colorList[this.order] },
              },
              {
                value: 90,
                name: "issue",
                itemStyle: { color: this.colorList2[this.order] },
              },
            ],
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