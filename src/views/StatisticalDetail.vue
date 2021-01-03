<template>
  <div id="statisticaldetail">
    <div class="sd-title">工時統計詳情</div>
    <div class="sd-query">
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
    <div class="sd-table">
      <el-table :data="showList" style="width: 100%" height="100%" border>
        <el-table-column prop="employeeId" label="EmployeeId" width="100">
        </el-table-column>
        <el-table-column prop="name" label="Name" width="80"> </el-table-column>
        <el-table-column prop="department" label="Department" width="100">
        </el-table-column>
        <el-table-column prop="projectCode" label="Project Code" width="100">
        </el-table-column>
        <el-table-column
          prop="projectLeader"
          label="Project Leader"
          width="120"
        >
        </el-table-column>
        <el-table-column prop="tsakCategory" label="Task Category" width="110">
        </el-table-column>
        <el-table-column prop="tsakItem" label="Task Item" width="120">
        </el-table-column>
        <el-table-column prop="date" label="Date" width="100">
        </el-table-column>
        <el-table-column prop="workingHours" label="Working Hours" width="120">
        </el-table-column>
        <el-table-column prop="description" label="Description" width="300">
        </el-table-column>
        <el-table-column prop="type" label="Type" width="90"> </el-table-column>
        <el-table-column prop="site" label="Site" width="70"> </el-table-column>
        <el-table-column prop="subProject" label="Sub Project" width="150">
        </el-table-column>
        <el-table-column prop="" label="Action" width="80" fixed="right">
          <template slot-scope="scope">
            &nbsp;
            <el-tooltip
              class="item"
              effect="dark"
              content="編輯"
              placement="top-end"
            >
              <i class="el-icon-edit"></i>
            </el-tooltip>
            &nbsp;
            <el-tooltip
              class="item"
              effect="dark"
              content="刪除"
              placement="top-end"
            >
              <i class="el-icon-delete"></i>
            </el-tooltip>
          </template>
        </el-table-column>
      </el-table>
    </div>
    <div class="sd-download">
      <el-button type="success" plain>Download</el-button>
    </div>
  </div>
</template>

<script>
export default {
  name: "StatisticalDetail",
  data() {
    return {
      emp_name: "葛鵬程",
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
      listRecord: {
        employeeId: "D19070071",
        name: "葛鵬程啊",
        department: "KDLP20",
        projectCode: "I40",
        projectLeader: "Hart Huang",
        tsakCategory: "IT_Dev",
        tsakItem: "Coding",
        date: "2020012-24",
        workingHours: 8,
        description: "jfjirfnjdsfsjsgeogndjndjfhhjjjfrjncvc.refqjv",
        type: "I40",
        site: "WCD",
        subProject: "EPM 3.0",
        id: "1608795261000",
      },
    };
  },
  computed: {
    showList() {
      let array = [];
      for (let i = 0; i < 13; i++) {
        array.push(this.listRecord);
      }
      return array;
    },
  }
};
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>
#statisticaldetail {
  width: 100%;
  height: 100%;
}
.sd-title {
  width: 100%;
  height: 7%;
  /* background-color: beige; */
  font-weight: bold;
  font-size: 1.4rem;
  display: flex;
  align-items: center;
  justify-content: center;
}
.sd-query {
  width: 90%;
  height: 8%;
  margin-left: 2%;
  display: flex;
  align-items: center;
  /* background-color: red; */
}
.el-button {
  font-size: 1rem;
  padding: 5px 10px;
}
/deep/ .sd-query .el-input__inner {
  height: 32px !important;
}
.sd-table {
  width: 100%;
  height: 75%;
  background-color: yellow;
}
.el-icon-edit:hover {
  color: rgb(0, 153, 255);
}
.el-icon-delete:hover {
  color: red;
}
.sd-download {
  width: 95%;
  height: 5%;
  margin-top: 1%;
  text-align: right;
  /* border: 1px red solid; */
}
</style>