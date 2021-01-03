<template>
  <div id="statisticalanalysis">
    <div class="sa-top">
      <div class="sa-top-title">KDLP00月工時分佈</div>
      <div class="sa-top-echarts">
        <bar-chart></bar-chart>
      </div>
    </div>
    <div class="sa-bottom">
      <div class="sa-bottom-title">工時佔比</div>
      <div class="sa-query">
        人員&nbsp;
        <el-select v-model="emp_name" clearable placeholder="Name">
          <el-option
            v-for="item in options"
            :key="item.value"
            :value="item.value"
            size="small"
          >
          </el-option>
        </el-select>
        &nbsp;&nbsp;&nbsp;&nbsp; 日期&nbsp;
        <el-date-picker
          v-model="date_start"
          type="date"
          placeholder="选择日期"
          size="small"
          style="width: 19%"
        >
        </el-date-picker>
        &nbsp;~&nbsp;
        <el-date-picker
          v-model="date_end"
          type="date"
          placeholder="选择日期"
          size="small"
          style="width: 19%"
        >
        </el-date-picker>
        &nbsp;&nbsp;&nbsp;&nbsp;
        <el-button type="primary" icon="el-icon-search" size="small"
          >搜索</el-button
        >
      </div>
      <div class="sa-bottom-echarts">
        <div class="total">
          <total-pie></total-pie>
        </div>
        <div class="allTypes">
          <div class="type" v-for="(type, i) in flag">
            <type-pie :order="i"></type-pie>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import BarChart from "../components/bar-chart/BarChart.vue";
import TotalPie from "../components/pie-chart/TotalPie.vue";
import TypePie from "../components/pie-chart/TypePie.vue";
export default {
  name: "StatisticalAnalysis",
  components: {
    BarChart,
    TotalPie,
    TypePie,
  },
  data() {
    return {
      emp_name: "",
      options: [
        {
          value: "选项1",
        },
        {
          value: "选项2",
        },
        {
          value: "选项3",
        },
        {
          value: "选项4",
        },
        {
          value: "选项5",
        },
      ],
      date_start: "",
      date_end: "",
      flag: [1, 2, 3, 4, 5, 6],
    };
  },
};
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>
#statisticalanalysis {
  width: 100%;
  height: 100%;
}
.sa-top {
  width: 96%;
  height: 40%;
  position: relative;
  top: 3%;
  left: 2%;
  border: 1px rgb(172, 172, 172) solid;
}
.sa-top-title {
  width: 100%;
  height: 15%;
  font-weight: bold;
  font-size: 1.4rem;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgb(224, 224, 224);
}
.sa-top-echarts {
  width: 100%;
  height: 85%;
  /* background: rgb(210, 250, 205); */
}
.sa-bottom {
  width: 96%;
  height: 50%;
  margin-left: 2%;
  margin-top: 3%;
  border: 1px rgb(172, 172, 172) solid;
}
.sa-bottom-title {
  width: 100%;
  height: 12%;
  font-weight: bold;
  font-size: 1.4rem;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgb(224, 224, 224);
}
.sa-query {
  width: 90%;
  height: 14%;
  margin-left: 2%;
  display: flex;
  align-items: center;
}
.el-button {
  font-size: 1rem;
  padding: 5px 10px;
}
/deep/ .sa-query .el-input__inner {
  height: 32px !important;
}
.sa-bottom-echarts {
  width: 100%;
  height: 74%;
  /* background-color: beige; */
}
.total {
  height: 100%;
  width: 26%;
  float: left;
}
.allTypes {
  height: 100%;
  float: left;
  width: 74%;
  display: flex;
  /* background-color: rgb(250, 186, 186); */
}
.type {
  flex: 1;
}
</style>