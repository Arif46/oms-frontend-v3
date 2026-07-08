<template>
    <section class="">
      <main-layout>
        <div class="row">
          <div class="col-md-12 breadcrumb-wrapper mb-3">
            <span class="text-secondary text-bold-600 pl-2"
              >Salary
              <i class="bx bx-chevron-right"></i>
            </span>
            <span class="text-dark">Payment Receipt</span>
          </div>
          <div class="card" style="background:#EFEFEF;padding:20px">
              <div class="row  mb-2">
                <!-- <div class="col-md-12" style="display:flex; justify-content:space-between;">
                  <h5 class="card-header text-gradient text-bold-800 pb-2 mt-2">
                    Payment List By Month
                  </h5>
                   <button
                  type="button"
                  class="btn btn-label-secondary btn-sm btn-sm-custom"
                  @click="createLastMonthRecord()"
                >
                  Create Last Month
                </button>
                </div> -->
                <div class="col-md-8">
                  <span class="font-size-16 text-bold-700 text-dark">Payment List By Month</span>
                </div>
                <!-- <div class="col-md-4 d-flex justify-content-end">
                    <button class="btn btn-sm btn-sm-custom btn-label-secondary mr-2" v-on:click="createLastMonthRecord()">
                      Create Last Month
                    </button>
                    <button class="btn btn-sm btn-sm-custom btn-label-secondary" v-on:click="sendAttendenceReportToHr()">
                      Send Attendance Report
                    </button>
                </div> -->
              </div>
              <div class="text-nowrap wait_me_list_data">
                <table class="table">
                  <thead class="table-light">
                    <tr>
                      <th>SL.</th>
                      <th>Year</th>
                      <th>Month</th>
                      <th>Payable</th>
                      <th>Paid</th>
                      <th>Due</th>
                      <th class="text-center">Details</th>
                    </tr>
                  </thead>
                  <tbody
                    class="table-border-bottom-0 d-font-size"
                    v-if="listData && listData.length > 0"
                  >
                    <tr v-for="(item, index) in listData" :key="index">
                      <td>{{ index + 1 }}</td>
                      <td>{{ item.year }}</td>
                      <td>{{ item.month }}</td>
                      <td>{{ parseFloat(item.total_payable_amount ? item.total_payable_amount: 0).toFixed(2) }}</td>
                      <td>{{ parseFloat(item.total_paid_amount ? item.total_paid_amount : 0).toFixed(2) }}</td>
                      <td>{{ parseFloat( dueAmount(item.total_payable_amount, item.total_paid_amount)).toFixed(2) }}</td>
                      <td class="text-center">
                        <router-link :to="`/settings/employee-salary-list/${item.month}/${item.year}`"><i class="fa fa-eye text-dark-blue"></i></router-link>
                      </td>
                    </tr>
                  </tbody>
                  <tbody v-else class="table-border-bottom-0">
                    <tr>
                      <th colspan="6" class="text-center">
                        <span v-if="listData === null">Processing...</span>
                        <span v-else class="text-danger">
                          <i class="fa fa-exclamation-triangle"></i>
                          Found no data.
                        </span>
                      </th>
                    </tr>
                  </tbody>
                </table>
              </div>
             
            </div>
        </div>
       
      </main-layout>
    </section>
  </template>
  <script>
  import MainLayout from "../../Partials/MainLayout.vue";
  import Treeselect from "@riophae/vue-treeselect";
  // import the styles
  import "@riophae/vue-treeselect/dist/vue-treeselect.css";
  import Swal from "sweetalert2";
  import { BFormCheckbox } from "bootstrap-vue";
  import SidebarModal from "../../SidebarModal.vue";
  export default {
    name: "PayrollHead",
    metaInfo: {
      titleTemplate: "%s | PayrollHead",
    },
    components: {
      MainLayout,
      Treeselect,
      BFormCheckbox,
      SidebarModal,
      
    },
    data() {
      return {
        listData: [],
         showFilter: true,
        flag: {
          show_new_role_form: false,
        },
        totalRowCount: "",
        payroll_head: {
          id: "",
          name: "",
        },
        search: {
          name: "",
        },
        active_status: false,
        gradeItem: null,
        gradeListData: null,
        totalGradeRowCount: "",
        grad_search: {
          name: "",
        },
       
      };
    },
    computed: {},
    methods: {
  
      //  createLastMonthRecord: async function (){
      //     let ref = this;
      //   let url = ref.apiUrl(
      //     "api/v1/client/ajax/create-last-month-record"
      //   );
      //   let jq = ref.jq();
      //   try {
      //     ref.wait_me(".wait_me_list_data");
          
      //     let res = await jq.post(url);
      //     ref.getListData();
      //       ref.alert(res.msg, 'success');
      //   } catch (error) {
      //     ref.alert(ref.err_msg(error), "error");
      //   } finally {
      //     ref.wait_me(".wait_me_list_data", "hide");
      //   }
      // },
  
  
      //   sendAttendenceReportToHr: async function (){
      //     let ref = this;
      //   let url = ref.apiUrl(
      //     "api/v1/client/ajax/attendance-report-summary"
      //   );
      //   let jq = ref.jq();
      //   try {
      //     ref.wait_me(".wait_me_list_data");
          
      //     let res = await jq.post(url);
      //       ref.alert(res.msg, 'success');
      //   } catch (error) {
      //     ref.alert(ref.err_msg(error), "error");
      //   } finally {
      //     ref.wait_me(".wait_me_list_data", "hide");
      //   }
      // },
  
  
      
      dueAmount(payable, paid){
        let paya = payable ? payable : 0;
        let pad = paid? paid : 0
        let payNow = paya - pad;
        return payNow < 1 ? 0 : payNow;
      },
      getListData: async function () {
        let ref = this;
        let url = ref.apiUrl(
          "api/v1/client/ajax/get-payment-list-montly-data"
        );
        let jq = ref.jq();
        try {
          ref.wait_me(".wait_me_list_data");
          
          let res = await jq.get(url);
          this.listData = res.data.data;
        } catch (error) {
          this.alert(ref.err_msg(error), "error");
        } finally {
          ref.wait_me(".wait_me_list_data", "hide");
        }
      },
  
  
    },
    created: function () {
      this.setup_urls();
    },
    mounted: function () {
      this.getListData();
    },
  };
  </script>
  <style scoped="scoped"></style>
  