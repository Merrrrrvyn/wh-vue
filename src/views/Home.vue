<template>
  <div id="home">
    <!-- 上邊工時填寫div -->
    <div class="top">
      <div class="top-title">工時填寫</div>
      <div class="top-content">
        <!-- 左邊填寫情況的表格 -->
        <div class="top-contnet-left">
          <table border="1">
            <tr v-for="(item, i) in flag">
              <td class="td1">星期 {{ i + 1 }}</td>
              <td v-if="flag[i] === 0">&nbsp;&nbsp;&nbsp;&nbsp;</td>
              <td v-if="flag[i] === 1">
                <i
                  class="el-icon-circle-close"
                  style="color: #52c41a; font-weight: bold"
                ></i>
              </td>
              <td v-if="flag[i] === 2">
                <i
                  class="el-icon-warning-outline"
                  style="color: rgb(218, 218, 0); font-weight: bold"
                ></i>
              </td>
              <td v-if="flag[i] === 3">
                <i
                  class="el-icon-circle-check"
                  style="color: red; font-weight: bold"
                ></i>
              </td>
            </tr>
          </table>
        </div>
        <!-- 右邊工時填寫 -->
        <div class="top-contnet-right">
          <div class="top-comtent-right-row">
            <el-input size="small" placeholder="ID" v-model="emp_id"></el-input>
            <el-input
              size="small"
              placeholder="Name"
              v-model="emp_name"
            ></el-input>
            <el-input
              size="small"
              placeholder="Department"
              v-model="emp_department"
            ></el-input>

            <el-select
              v-model="pro_leader"
              clearable
              placeholder="Project Leader"
            >
              <el-option
                v-for="item in projectLeaderOptions"
                :key="item.value"
                :value="item.value"
                size="small"
              >
              </el-option>
            </el-select>

            <el-select v-model="pro_code" clearable placeholder="Project Code">
              <el-option
                v-for="item in projectCodeOptions"
                :key="item.value"
                :value="item.value"
                size="small"
              >
              </el-option>
            </el-select>

            <el-select v-model="site" clearable placeholder="Site">
              <el-option
                v-for="item in siteOptions"
                :key="item.value"
                :value="item.value"
                size="small"
              >
              </el-option>
            </el-select>

            <el-date-picker
              v-model="date"
              type="date"
              placeholder="选择日期"
              size="small"
              style="width: 19%"
            >
            </el-date-picker>
          </div>

          <div class="top-comtent-right-row" style="margin-top: 1%">
            <el-input
              size="small"
              placeholder="Working Hours"
              v-model="working_hours"
            ></el-input>

            <el-input
              size="small"
              placeholder="Description"
              v-model="description"
              style="width: 28%"
            ></el-input>

            <el-select
              v-model="task_category"
              clearable
              placeholder="Task Category"
              @change="setTaskItem"
              ><el-option
                v-for="item in taskCategoryOptions"
                :key="item.value"
                :value="item.value"
                size="small"
              >
              </el-option>
            </el-select>

            <el-select v-model="task_item" clearable placeholder="Task Item">
              <el-option
                v-for="item in tsakItemOptions"
                :key="item.value"
                :value="item.value"
                size="small"
              >
              </el-option>
            </el-select>

            <el-select
              v-model="type"
              clearable
              placeholder="Type"
              @change="setSubProject"
            >
              <el-option
                v-for="item in typeOptions"
                :key="item.value"
                :value="item.value"
                size="small"
              >
              </el-option>
            </el-select>

            <el-select
              v-model="sub_project"
              clearable
              placeholder="Sub Project"
              style="width: 19%"
              ><el-option
                v-for="item in subProjectOpttions"
                :key="item.value"
                :value="item.value"
                size="small"
              ></el-option>
            </el-select>
          </div>

          <div class="addDocument">
            <el-button type="info" plain size="small" @click="submitTodolist">
              保存一條記錄
            </el-button>
          </div>
        </div>
      </div>
    </div>

    <!-- 下邊工時填寫記錄div -->
    <div class="bottom">
      <div class="bottom-title">今日工時</div>
      <div class="bottom-content">
        <div class="bottom-content-table">
          <el-table :data="showList" style="width: 100%" height="100%" border>
            <el-table-column prop="employeeId" label="EmployeeId" width="100">
            </el-table-column>
            <el-table-column prop="name" label="Name" width="80">
            </el-table-column>
            <el-table-column prop="department" label="Department" width="100">
            </el-table-column>
            <el-table-column
              prop="projectCode"
              label="Project Code"
              width="100"
            >
            </el-table-column>
            <el-table-column
              prop="projectLeader"
              label="Project Leader"
              width="120"
            >
            </el-table-column>
            <el-table-column
              prop="tsakCategory"
              label="Task Category"
              width="110"
            >
            </el-table-column>
            <el-table-column prop="tsakItem" label="Task Item" width="120">
            </el-table-column>
            <el-table-column prop="date" label="Date" width="100">
            </el-table-column>
            <el-table-column
              prop="workingHours"
              label="Working Hours"
              width="120"
            >
            </el-table-column>
            <el-table-column prop="description" label="Description" width="300">
            </el-table-column>
            <el-table-column prop="type" label="Type" width="90">
            </el-table-column>
            <el-table-column prop="site" label="Site" width="70">
            </el-table-column>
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
        <div class="bottom-content-submit">
          &nbsp;&nbsp;待提交工時數 {{ sumHours }} 小時
          <div class="blank"></div>
          <!-- <el-button type="success" plain size="small">提交工時</el-button> -->
          <el-popover placement="top" width="260" v-model="visible">
            <p>提交後將無法進行修改，確認是否提交？</p>
            <div style="text-align: right; margin: 0">
              <el-button size="mini" type="text" @click="unsubmit"
                >取消</el-button
              >
              <el-button type="primary" size="mini" @click="submit"
                >确定</el-button
              >
            </div>
            <el-button class="btn-submit" size="small" slot="reference"
              >提交工時</el-button
            >
          </el-popover>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { getSecondFieldData } from "../network/home-req.js";
import { loginreq } from "../network/login-req";
export default {
  name: "Home",

  data() {
    return {
      flag: [1, 2, 3, 3, 3, 3, 3],
      sumHours: 8,
      emp_id: "D19070071",
      emp_name: "葛鵬程",
      emp_department: "KDLP20",
      pro_leader: "",
      pro_code: "\\",
      site: "WCD",
      date: "",
      working_hours: 8,
      description: "",
      task_category: "",
      task_item: "",
      type: "",
      sub_project: "",
      visible: false,
      secondFieldData: {},
      projectCodeOptions: [],
      projectLeaderOptions: [],
      taskCategoryOptions: [],
      tsakItemOptions: [],
      typeOptions: [],
      subProjectOpttions: [],
      siteOptions: [],
      showList: [],
    };
  },

  computed: {
    listRecord() {
      return {
        employeeId: this.emp_id,
        name: this.emp_name,
        department: this.emp_department,
        projectCode: this.pro_code,
        projectLeader: this.pro_leader,
        tsakCategory: this.task_category,
        tsakItem: this.task_item,
        date: this.date,
        workingHours: this.working_hours,
        description: this.description,
        type: this.type,
        site: this.site,
        subProject: this.sub_project,
        id: new Date().getTime(),
      };
    },
  },

  methods: {
    submitTodolist() {
      console.log("listRecord:", this.listRecord);
      this.showList.push(this.listRecord);
      console.log("showList:", this.showList);
    },
    submit() {
      this.visible = false;
      alert("提交工時");
    },
    unsubmit() {
      this.visible = false;
      alert("取消提交");
    },
    setSelectValue() {
      this.projectCodeOptions = this.secondFieldData["Project Code"]; //
      this.projectLeaderOptions = this.secondFieldData["Project Leader"]; //
      this.taskCategoryOptions = this.secondFieldData["Task Category"]; //
      this.siteOptions = this.secondFieldData["Site"]; //
      this.typeOptions = this.secondFieldData["Type"]; //
      this.typeOptions = this.typeOptions.filter((io) => {
        return io["value"] !== "All";
      });
      this.setDefault();
    },
    async setDefault() {
      this.pro_leader = this.projectLeaderOptions[0].value;
      // this.listRecord['projectLeader'] = this.projectLeader[0]['value'];
      // this.todayDate = moment().format('YYYY-MM-DD');
      // this.listRecord['date'] = this.todayDate;
      // this.listRecord['site'] = "WCD";
      // this.listRecord['projectCode'] = this.selectedProjectCode.value;
      // 獲取當前用戶的部門編號
      // const userId = localStorage.getItem('$user$id')
      // this.department = await this.sourceService.getdepartment(userId);
      // this.listRecord['department'] = this.department[0]['DEPARTMENT'];
    },
    setTaskItem() {
      this.task_item = "";
      this.tsakItemOptions = this.secondFieldData[this.task_category];
    },
    setSubProject() {
      this.sub_project = "";
      this.subProjectOpttions = this.secondFieldData[this.type];
    },
  },

  created() {
    getSecondFieldData()
      .then((res) => {
        this.secondFieldData = res;
        console.log("secondFieldData:", this.secondFieldData);
        this.setSelectValue();
      })
      .catch((err) => console.log(err));

    loginreq()
      .then((res) => {
        console.log(res);
      })
      .catch((err) => console.log(err));
  },
};
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>
#home {
  width: 100%;
  height: 100%;
}
.top {
  width: 100%;
  height: 41%;
  background: rgb(235, 233, 233);
}
.top-title {
  width: 100%;
  height: 15%;
  font-size: 1.3rem;
  font-weight: bold;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgb(235, 233, 233);
}
.top-content {
  width: 99.8%;
  height: 85%;
  border: transparent 1px solid;
  background: rgb(248, 248, 248);
}
.top-contnet-left {
  width: 8%;
  height: 94%;
  float: left;
  margin-left: 1%;
  margin-top: 1%;
  font-size: 1rem;
  text-align: center;
}
.top-contnet-left table {
  width: 90%;
  height: 100%;
  font-size: 0.85rem;
  border: 1px rgb(197, 197, 197) solid;
}
.top-contnet-right {
  width: 90%;
  height: 95%;
  margin-top: 1%;
  margin-left: 9%;
}
.top-comtent-right-row {
  width: 100%;
  height: 20%;
  /* background-color: brown; */
}
.el-input {
  width: 14%;
  float: left;
}
.el-select {
  width: 13%;
  float: left;
}
/deep/ .top-comtent-right-row .el-input__inner {
  height: 32px !important;
}
.addDocument {
  width: 98%;
  height: 20%;
  /* border: 1px red solid; */
  margin-top: 4%;
  text-align: right;
}
.addDocument .el-button {
  font-size: 1rem;
  padding: 5px 10px;
}
.bottom {
  width: 100%;
  height: 56%;
  margin-top: 1%;
  /* border: 1px red solid; */
  background: rgb(235, 233, 233);
}
div.bottom-title {
  width: 100%;
  height: 11%;
  font-size: 1.3rem;
  font-weight: bold;
  display: flex;
  align-items: center;
  justify-content: center;
}
div.bottom-content {
  clear: both;
  width: 100%;
  height: 90%;
  /* background: aquamarine; */
  /* overflow: auto; */
}
.bottom-content-table {
  width: 100%;
  height: 80%;
  background-color: rgb(250, 201, 201);
}

.el-icon-edit:hover {
  color: rgb(0, 153, 255);
}
.el-icon-delete:hover {
  color: red;
}
.el-tooltip {
  cursor: pointer;
}
.bottom-content-submit {
  width: 99%;
  height: 10%;
  /* border: 1px red solid; */
  margin-top: 1%;
  display: flex;
  align-items: center;
}
.blank {
  width: 36%;
  height: 100%;
  /* background-color: red; */
  float: left;
}
.btn-submit {
  font-size: 1rem;
  padding: 5px 10px;
  float: left;
}
</style>