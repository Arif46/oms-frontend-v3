<template>
    <section class="">
      <main-layout>
        <div class="row">
          <div class="col-md-12 breadcrumb-wrapper mb-3">
            <span class="text-secondary text-bold-600 pl-2"
              >Salary
              <i class="bx bx-chevron-right"></i>
            </span>
              <span class="text-primary"><router-link to="/settings/payment-receipt">Payment Receipt</router-link><i class='bx bxs-right-arrow-alt'></i></span>
            <span class="text-dark">Employee Salary List</span>
          </div>
          <div class="card" style="background:#EFEFEF; padding:20px; ">
            <div class="card-header" style="margin-left: -18px;">
                 <h5 class="text-gradient text-bold-800 pb-0 mt-2">
                  Employee Salary List
                </h5>
                <div v-if="total_d" style="display:flex; gap:30px; margin-top:10px; ">
                  <h6>Total Payable: {{total_d.totalPayableAmount}}</h6>
                <h6>Total Paid: {{total_d.totalPaidAmount}}</h6>
                <h6>Total Payable: {{total_d.totalDue}}</h6>
                <h6>Month: {{total_d.month}}</h6>
                <h6>Year: {{total_d.year}}</h6>
                </div>
            </div>
            <div class="text-nowrap wait_me_list_data">
              <table class="table" style="font-size:14px">
                <thead class="table-light">
                  <tr>
                    <th>SL.</th>
                    <th>Employee Name</th>
                    <th>Month/Year</th>
                    <th>Salary</th>
                    <th>Extras.</th>
                    <th>Tax</th>
                    <th>Payable</th>
                    <th>Paid</th>
                    <th>Due</th>
                    <th>Status</th>
                    <th class="text-center">Action</th>
                  </tr>
                </thead>
                <tbody
                  class="table-border-bottom-0"
                  v-if="listData && listData.length > 0"
                >
                  <tr v-for="(item, index) in listData" :key="index">
                    <td>{{ index + 1 }}</td>
                    <td>{{ item.employee.first_name }} {{item.employee.last_name}}</td>
                    <td>{{ item.month }}/{{ item.year }}</td>
                    <td>{{ parseFloat(item.amount).toFixed(2) }} </td>
                    <td> <span title="Bonus" style="cursor:pointer;">{{ bonusMethod(item.extra_amount) }}</span> / <span style="cursor:pointer;" title="Penalties Amount">{{ penaltiesMethod(item.penalties_amount) }}</span> </td>
                    
                    <td>{{ taxDeduction(item.tax_deduction) }}</td>
                    <!-- <td>{{ parseFloat(item.payable_amount ? item.payable_amount: 0).toFixed(2)}}</td> -->
                      <!-- Payable Amount (inline editable) -->
                    <td v-if="editId === item.id">
                      <input
                        type="number"
                        step="0.01"
                        class="form-control form-control-sm text-right"
                        v-model.number="draft.payable"
                        @keydown.enter.prevent="saveRow(item)"
                        @keydown.esc.prevent="cancelEdit"
                      />
                    </td>
                    <td v-else>{{ n2(item.payable_amount || 0) }}</td>
                    <!-- <td>{{ item.total_paid ? parseFloat(item.total_paid).toFixed(2) : 0}}</td> -->
                    <!-- Paid Amount (inline editable) -->
                    <td v-if="editId === item.id">
                      <input
                        type="number"
                        step="0.01"
                        class="form-control form-control-sm text-right"
                        v-model.number="draft.paid"
                        @keydown.enter.prevent="saveRow(item)"
                        @keydown.esc.prevent="cancelEdit"
                      />
                    </td>
                    <td v-else>{{ n2(item.total_paid || 0) }}</td>
                    <!-- <td>{{ totalDue(item.payable_amount,item.total_paid)}}</td> -->
                    <td>
                      <span v-if="editId === item.id">
                        {{ n2(Math.max((draft.payable || 0) - (draft.paid || 0), 0)) }}
                      </span>
                      <span v-else>
                        {{ totalDue(item.payable_amount, item.total_paid) }}
                      </span>
                    </td>
                    <!-- <td>{{ item.payable_amount + parseFloat(item.extra_amount ? item.tax_deduction: 0) - parseFloat(item.penalties_amount ? item.penalties_amount : 0)- parseFloat(item.tax_deduction ? item.tax_deduction : 0)  }}</td> -->
                    <td>{{ item.payment_status }}</td>
                    
                    <td class="text-center">
                          <div class="icon-hover" @click="editId === item.id ? null : openSalaryModal(item.id, item.employee_id, item.payment_status)">
                              <i class="fa fa-eye text-blue"></i>
                          </div>
                          <div class="icon-hover" v-if="editId !== item.id" @click="startEdit(item)">
                              <i class="fa fa-edit text-info"></i>
                          </div>
                          <div v-else class="btn-group btn-group-sm">
                              <div class="icon-hover"  @click="saveRow(item)">
                              <i class="fa fa-check text-info"></i>
                          </div>
                          <div class="icon-hover" @click="cancelEdit">
                              <i class="fa fa-times text-info"></i>
                          </div>
                          </div>
                          <div class="icon-hover" @click="deleteRow(item)">
                              <i class="fa fa-trash-o text-danger"></i>
                          </div>
                          <div class="icon-hover">
                            <router-link :to="`/settings/penalty-bonus/${item.employee_id}/${item.month}/${item.year}`" :class="{ disabled: editId === item.id }">
                              
                              <i class="fa fa-eraser text-warning" title="Penalty and Bonus"></i>
                            </router-link>
                          </div>
                    
                    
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
  
        <b-modal size="lg" ref="salaryModel">
          <template #modal-title>
            <span class="text-primary"> Employee Details</span>
          </template>
  
          <div class="row">
            <div class="col-md-12">
             <table class="table">
              <thead class="table-light">
                  <tr>
                    <th style="color:white">Employee ID</th>
                    <td>{{employee.employee_code}}</td>
                  </tr>
                  
                  <tr>
                    <th style="color:white">Employee Name</th>
                    <td>{{employee.first_name}} {{employee.last_name}}</td>
                  </tr>
  
                  <tr>
                    <th style="color:white">Joining Date</th>
                    <td>{{dateFormate(employee.joining_date)}}</td>
                  </tr>
                    <tr>
                      <th style="color:white">Grade</th>
                      <td>{{grade.name}}</td>
                    </tr>
                    <tr>
                      <th style="color:white">Position</th>
                      <td> <span v-if="employee.designation">{{employee.designation.name}}</span> </td>
                    </tr>
                </thead>
             </table>
            </div>
            <!-- <div class="col-md-6">
              <table class="table">
                <thead class="table-light">
                    <tr>
                      <th>Position</th>
                      <td>{{employee.id}}</td>
                    </tr>
                    
                    <tr>
                      <th>Grade</th>
                      <td>{{grade.name}}</td>
                    </tr>
  
                    
                  </thead>
              </table>
            </div> -->
            <div class="col-md-12" style="margin-top: 10px">
  
              <table class="table">
                <thead class="table-light">
                  <tr>
                    <th style="color:white">SL.</th>
                    <th style="color:white">Payroll name</th>
                    <th class="text-right" style="color:white">Amount</th>
                  </tr>
                </thead>
                <tbody
                  class="table-border-bottom-0"
                  v-if="
                    payrollList && payrollList.length > 0
                  "
                >
                  <tr
                    v-for="(item, index) in payrollList"
                    :key="index"
                  >
                    <td>{{ index + 1 }}</td>
                    <td>{{ item.payroll_head_name }}</td>
                    <td class="text-right">
                      {{item.amount}}
                      <!-- <input
                        type="number"
                        v-model="item.amount"
                        @input="calculateTotal"
                        placeholder="Enter Amount"
                        class="form-control"
                      /> -->
                    </td>
                  </tr>
                </tbody>
                <tbody v-else class="table-border-bottom-0">
                  <tr>
                    <th colspan="3" class="text-center">
                      <span v-if="payrollList === null"
                        >Processing...</span
                      >
                      <span v-else class="text-danger">
                        <i class="fa fa-exclamation-triangle"></i>
                        Found no data.
                      </span>
                    </th>
                  </tr>
                </tbody>
                <tfoot>
                  <tr>
                    <th colspan="2" >Total Amount</th>
                    <th class="text-right">{{ totalAmount }}</th>
                  </tr>
  
                  <tr>
                    <th>Add</th>
                    <td class="text-right"> <input
                      type="text"
                      v-model="form.add_remarks"
                      placeholder="Remarks"
                      class="form-control"
                    />
                    </td>
                    <td class="text-right"><input
                      type="number"
                      v-model="form.add_amount"
                       @input="calculatePayableAmount"
                      placeholder="Enter Amount"
                      class="form-control"
                    /></td>
                  </tr>
                  <tr>
                    <th>Penalty</th>
                    <td class="text-right"> <input
                      type="text"
                      v-model="form.penalty_remarks"
                      placeholder="Penalty Remarks"
                      class="form-control"
                    />
                    </td>
                    <td class="text-right"><input
                      type="number"
                      v-model="form.penalty_amount"
                      @input="calculatePayableAmount"
                      placeholder="Enter Amount"
                      class="form-control"
                    /></td>
                  </tr>
                  <tr>
                    <th></th>
                    <td class="text-right"> Tax Deduction
                    </td>
                    <td class="text-right"><input
                      type="number"
                      v-model="form.tax_amount"
                      @input="calculatePayableAmount"
                      placeholder="Enter Amount"
                      class="form-control"
                    /></td>
                  </tr>
  
                   <tr v-if="partialPaid && paymentStatus == 'Partial-paid'">
                    <th colspan="2">Partial Paid Amount</th>
                    <th class="text-right">{{ partialPaid }}</th>
                  </tr>
  
                   <tr>
                    <th colspan="2">Payable Amount</th>
                    <th class="text-right">{{ parseFloat(payableAmount).toFixed(2) < 1 ? 0 : parseFloat(payableAmount).toFixed(2) }}</th>
                  </tr>
  
                </tfoot>
              </table>
            </div>
            <div class="col-md-12" style="margin-top: 10px;    display: flex; justify-content: space-between;">
              <button
                  type="button"
                  class="btn btn-success btn-sm waves-effect waves-float waves-light"
                  v-if="paymentStatus == 'Paid' || paymentStatus == 'Partial-paid'"
                  @click="viewPaymentHistory()"
                >
                  Payment History
                </button>
  
              <button
                  type="button"
                  class="btn btn-success btn-sm waves-effect waves-float waves-light"
                   v-if="paymentStatus == 'Due' || paymentStatus == 'Partial-paid'"
                   @click="addPaymentShowNow"
                >
                  Pay Now
                </button>
            </div>
  
  
            <div class="col-md-12" style="margin-top: 10px" v-if="add_payment_show" >
              <div class="row">
                <div class="col-md-6">
                  <div class="form-group">
                <label for="amount">Amount <span class="text-danger">*</span></label>
                <input
                      type="number"
                      v-model="form.pay_amount"
                      placeholder="Enter Amount"
                      class="form-control"
                      id="amount"
                    />
              </div>
                </div>
                <div class="col-md-6">
                   <div class="form-group">
                  <label class="form-label">Payment From <span class="text-danger">*</span></label>
                      <treeselect v-model="form.payment_from" :options="accountHeadType"
                          placeholder="Select Company Type" />
              </div>
                </div>
              </div>
              
  
              <div class="form-group">
                <label for="remarks">Remarks</label>
                <input
                      type="text"
                      v-model="form.pay_remarks"
                      placeholder="Remarks"
                      class="form-control"
                    />
              </div>
  
              <div class="form-group">
                <label for="file-upload">file Upload</label>
                <input
                      type="file"
                      placeholder="file"
                      class="form-control"
                       @change="getAttachments($event)"
                       accept="image/*, .pdf"
                    />
              </div>
              <div class="form-group">
                 <button
                  type="button"
                  class="btn btn-success btn-sm waves-effect waves-float waves-light"
                  v-on:click="paymentPaid()"
                  style="float:right;"
                >
                  Pay
                </button>
              </div>
            </div>
            <div class="col-md-12" style="margin-top: 10px;" v-if="payment_history_show">
               <table class="table">
                <thead class="table-light">
                  <tr>
                    <th style="color:white;">SL.</th>
                    <th style="color:white;">Date</th>
                    <th style="color:white;">Remarks</th>
                    <th style="color:white;">amount</th>
                    <th style="color:white;">Attachment</th>
                  </tr>
                </thead>
                <tbody
                  class="table-border-bottom-0"
                  v-if="
                    payment_history && payment_history.length > 0
                  "
                >
                  <tr
                    v-for="(item, index) in payment_history"
                    :key="index"
                  >
                    <td>{{ index + 1 }}</td>
  
                    <td > {{dateFormate(item.created_at)}}</td>
                    <td > {{item.remarks}}</td>
                    <td>{{ item.amount }}</td>
  
                    <td>
                      <!-- <img :src="item.image_url" alt="" style="width: 100px; height: 100px;"> -->
                      <a :href="item.image_url" download="download" target="_blank"><i class="fa fa-file-image-o" aria-hidden="true"></i></a>
                    </td>
                  </tr>
                </tbody>
                <tbody v-else class="table-border-bottom-0">
                  <tr>
                    <th colspan="3" class="text-center">
                      <span v-if="payment_history == []"
                        >Processing...</span
                      >
                      <span v-else class="text-danger">
                        <i class="fa fa-exclamation-triangle"></i>
                        Found no data.
                      </span>
                    </th>
                  </tr>
                </tbody>
                <tfoot>
                </tfoot>
              </table>
            </div>
  
          </div>
  
          <template #modal-footer>
            <div class="row mt-1">
              <!-- <div class="col text-right">
                <button
                  type="button"
                  class="btn btn-danger btn-sm waves-effect waves-float waves-light mr-2"
                  v-on:click="$refs.salaryModel.hide()"
                >
                  Cancel
                </button>
             
                <button
                  type="button"
                  class="btn btn-success btn-sm waves-effect waves-float waves-light"
                  v-on:click="storeData()"
                >
                  Save
                </button> -->
              <!-- </div> -->
            </div>
          </template>
        </b-modal>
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
  import moment from 'moment';
  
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
        editId: null,
        draft: { payable: 0, paid: 0 },
        totalPayableAmountforAdjust:0,
        totalAmountforAdjust:0,
        adjust_ayable_mount: 0,
        adjust_paid_amount: 0,
        listData: [],
        payment_head:[],
        total_d:null,
        payment_history: [],
        employee: [],
        grade: [],
        payrollList: [],
        attachments: [],
        totalAmount:0,
        payableAmount:0,
        partialPaid:0,
        payment_history_show:false,
        add_payment_show:false,
        paymentStatus: '',
        id: null,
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
        form:{
          add_remarks: "",
          add_amount: this.payableAmount,
          penalty_remarks: "",
          penalty_amount: '',
          tax_amount: '',
          pay_amount:'',
          pay_remarks: '',
          id: '',
          payment_from:null
        },
        extra_pay:{
          add_amount:0,
          penalty_amount: 0,
          tax_amount: 0
        }
      };
    },
    computed: {
        accountHeadType: function () {
        
              if (this.payment_head && this.payment_head.length) {
                  return this.payment_head.map(item => {
                      return {
                          id: item.id,
                          label: item.ac_head_title,
                      }
                  })
              } else {
                  return []
              }
          },
        totalAmountEmployee: function(){
          let amount = 0;
          this.payrollList.forEach((item) =>{
              amount += parseInt(item.amount)
          })
          return amount;
        }
    },
  
    watch: {
      'form.pay_amount'(newValue) {
        const maxAmount = parseFloat(this.payableAmount).toFixed(2);
        if (parseFloat(newValue) > maxAmount) {
          this.form.pay_amount = maxAmount;
        }
      }
    },
  
    //  watch: {
    //   // Watch for changes in the selected grade ID
    //   "form.add_amount"(newVal, oldvalue) {
    //       // if(newVal != this.form.grade.selected_payroll){
    //           // this.payableAmount = parseFloat(this.payableAmount) + (parseFloat(newVal) - parseFloat(oldvalue));
    //           console.log(newVal, oldvalue);
    //       // }
    //   },
    // },
  
  
  
    methods: {
        deleteRow: function(item){
  
          Swal.fire({
              title: 'Confirmation!',
              text: `Are you sure you want to  delete the salary record for ${item.employee.first_name} ${item.employee.last_name}? This action cannot be undone.`,
              icon: 'warning',
              showCancelButton: true,
              confirmButtonText: 'Confirm',
              cancelButtonText: 'Cancel',
              reverseButtons: true,
              buttonsStyling: false,
              customClass: {
                  confirmButton: 'btn btn-sm btn-success ml-3',
                  cancelButton: 'btn btn-sm btn-danger'
              },
          }).then((result) => {
  
              if (result.isConfirmed) {
                  this.delete_emp_month_salary(item);
              }
  
          });
  
        },
        delete_emp_month_salary: async function(item){
  
            let ref=this;
            let jq=ref.jq();
            let url=ref.apiUrl('api/v1/client/ajax/delete-employee-salary');
  
            let form_data={
                id: item.id,
                employeeId: item.employee_id,
                month: item.month,
                year: item.year
            }
  
            try{
  
                let res=await jq.post(url, form_data);
                ref.alert(res.msg);
                ref.getListData(ref.$route.params.month, ref.$route.params.year);
  
            }catch(error){
                ref.alert(ref.err_msg(error), 'error');
            }finally{
            }
  
        },
      n2(v) {
        const n = parseFloat(v || 0);
        return isNaN(n) ? '0.00' : n.toFixed(2);
      },
  
      startEdit(item) {
        this.editId = item.id;
        this.draft = {
          payable: Number(item.payable_amount || 0),
          paid: Number(item.total_paid || 0),
        };
      },
  
      cancelEdit() {
        this.editId = null;
        this.draft = { payable: 0, paid: 0 };
      },
  
      async saveRow(item) {
        const ref = this;
  
        // draft values from inline inputs
        let payable = Number(ref.draft.payable || 0);
        let paid     = Number(ref.draft.paid || 0);
  
        // basic guards (tweak if you want to allow 0)
        if (payable <= 0) {
          ref.alert('Please fill a valid Payable Amount', 'error');
          return;
        }
        if (paid < 0) {
          ref.alert('Amount cannot be negative', 'error');
          return;
        }
        // Optional: prevent paid > payable
        if (paid > payable) {
          ref.alert('Paid Amount cannot be greater than Payable Amount', 'error');
          paid = payable;
          return;
        }
  
        try {
          ref.wait_me('.wait_me_list_data');
  
          const payload = new FormData();
          // IMPORTANT: keep the exact backend field name you used (typo included)
          payload.append('adjust_ayable_mount', payable);
          payload.append('id', item.id);
          payload.append('employeeId', item.employee_id);
  
          // If backend supports editing paid too, send it. (Safe to keep—ignored if unused.)
          payload.append('adjust_paid_amount', paid);
  
          const jq = ref.jq();
          await jq.ajax({
            url: ref.base_url + '/api/v1/client/ajax/adjust-employee-payment-paid',
            data: payload,
            cache: false,
            contentType: false,
            processData: false,
            type: 'POST',
            success(res) {
              ref.alert(res.msg);
  
              // Option A (recommended): re-fetch from server to ensure totals/status are correct
              ref.getListData(ref.$route.params.month, ref.$route.params.year);
  
              // Option B (instant UX): also update local row for snappy feel
              item.payable_amount = payable;
              item.total_paid = paid;
              const due = Math.max(payable - paid, 0);
              item.payment_status = due <= 0.0001 ? 'Paid' : 'Due';
  
              // exit edit mode
              ref.cancelEdit();
            },
            error(xhr) {
              ref.alert(ref.err_msg(xhr), 'error');
            },
            complete() {
              ref.wait_me('.wait_me_list_data', 'hide');
            },
          });
        } catch (e) {
          ref.alert(ref.err_msg(e), 'error');
          ref.wait_me('.wait_me_list_data', 'hide');
        }
      },
      
      totalDue(payable, paid) {
        const p = Number(payable || 0);
        const d = Number(paid || 0);
        return this.n2(Math.max(p - d, 0));
      },
  
      taxDeduction(data){
        return data ? parseFloat(data).toFixed(2) : '-';
      },
      bonusMethod(data){
        return data ? parseFloat(data).toFixed(2) : '-';
      },
      
      penaltiesMethod(data){
        return data ? parseFloat(data).toFixed(2) : '-';
      },
  
      dateFormate(data){
        return moment(data).format('DD MMMM YYYY');
      },
  
      totalDue(pay_amount, total_paid_amount){
        let paid = total_paid_amount ? total_paid_amount : 0;
        return pay_amount - parseFloat(paid);
      },
       getAttachments(e) {
        // console.log('e.target.files', e.target.files)
        const attachtedData = e.target.files;
        for (let i = 0; i < attachtedData.length; i++) {
          const fileObj = {
            name: attachtedData[i].name,
            file: attachtedData[i],
          };
          this.attachments.push(fileObj);
          // console.log('attachtedData[i].type', attachtedData[i].type)
          // if (
          //   attachtedData[i].type === "image/jpeg" ||
          //   attachtedData[i].type === "image/png"
          // ) {
          //   let reader = new FileReader();
          //   reader.onload = () => {
          //     // console.log('reader.result', reader.result)
          //     this.attachmentImages.push({
          //       name: attachtedData[i].name,
          //       file: reader.result,
          //     });
          //     // this.$refs.attachmentImage[i].src = reader.result;
          //     // this.attachmentImages = reader.result;
          //   };
          //   reader.readAsDataURL(attachtedData[i]);
          //   // this.attachmentImages.push(attachtedData[i])
          // } else {
          //   this.attachmentFiles.push(fileObj);
          // }
        }
      },
      addPaymentShowNow(){
         this.form.pay_amount = this.payableAmount;
        this.add_payment_show = true;
        this.payment_history_show = false;
       
      },
     calculatePayableAmount() {
        const addAmount = parseFloat(this.form.add_amount) || 0;
        const penaltyAmount = parseFloat(this.form.penalty_amount) || 0;
        const taxAmount = parseFloat(this.form.tax_amount) || 0;
        let pay = parseFloat(this.totalAmount) - parseFloat(this.partialPaid);
        // if(taxAmount >= this.extra_pay.tax_amount){
        //   let tax_pay = parseFloat(taxAmount)- parseFloat(this.extra_pay.tax_amount);
        //   this.payableAmount = (pay + parseFloat(addAmount)) - (parseFloat(penaltyAmount) + parseFloat(tax_pay));
        // }else{
        //   this.payableAmount = (pay + parseFloat(addAmount)) - (parseFloat(penaltyAmount) + parseFloat(taxAmount));
        // }
        this.payableAmount = (pay + parseFloat(addAmount)) - (parseFloat(penaltyAmount) + parseFloat(taxAmount));
        
      },
  
        calculateTotal() {
        let amount = 0;
        for (let i = 0; i < this.payrollList.length; i++) {
          amount += parseFloat(this.payrollList[i].amount || 0);
        }
        this.totalAmount = parseFloat(amount).toFixed(2);
      },
  
      openSalaryModal: async function (id, employeeId, payment_status) {
        let ref = this;
        let url = ref.apiUrl(
          "api/v1/client/ajax/get-payment-details-with-employee-data"
        );
        let jq = ref.jq();
        try {
          ref.wait_me(".wait_me_list_data");
          const params = {
            id: id,
            employeeId: employeeId,
          };
          let res = await jq.get(url, params);
          this.employee = res.data.employee;
          this.grade = res.data.grade;
          this.payrollList = res.data.payrollList;
          this.partialPaid = res.data.partialPaid;
          let paynow =  res.data.epay
          // if(res.data.epay){
          //   this.form.add_amount = res.data.epay.extra_amount;
          //   this.form.add_remarks = res.data.epay.e_reason;
          //   this.form.penalty_amount = res.data.epay.penalties_amount;
          //   this.form.penalty_remarks = res.data.epay.p_reason;
          //   this.form.tax_amount = res.data.epay.tax_deduction;
          //   this.extra_pay.penalty_amount = res.data.epay.penalties_amount;
          //   this.extra_pay.add_amount = res.data.epay.extra_amount;
          //   this.extra_pay.tax_amount = res.data.epay.tax_deduction;
          // }
         
        
          if(res.data.partialPaid){
            let pAmount = 0;
            res.data.partialPaid.map((item) => {
            pAmount += parseFloat(item.amount);
          });
          this.partialPaid = pAmount;
          }
  
           let amount = 0;
            this.payrollList = res.data.payrollList.map((item) => {
            amount += parseFloat(item.amount);
            return {
              id: item.id,
              payroll_head_name: item.payroll_head.name,
              payroll_head_id: item.payroll_head_id,
              cps_id: item.cps_id,
              amount: item.amount,
            };
          });
           this.totalAmount = parseFloat(amount).toFixed(2);
           this.payableAmount = parseFloat(paynow.amount ? paynow.amount : 0) +  parseFloat(paynow.extra_amount ? paynow.extra_amount : 0) - parseFloat(paynow.penalties_amount ? paynow.penalties_amount : 0) - parseFloat(paynow.tax_deduction ? paynow.tax_deduction : 0)- parseFloat(this.partialPaid? this.partialPaid : 0);
           this.paymentStatus = payment_status;
           this.form.id = id;
          this.$refs.salaryModel.show();
        } catch (error) {
          this.alert(ref.err_msg(error), "error");
        } finally {
          ref.wait_me(".wait_me_list_data", "hide");
        }
      },
  
  
      viewPaymentHistory: async function () {
        let ref = this;
        let url = ref.apiUrl(
          "api/v1/client/ajax/get_all_transaction_details"
        );
        let jq = ref.jq();
        try {
          ref.wait_me(".wait_me_list_data");
          const params = {
            id: this.form.id,
          };
          let res = await jq.get(url, params);
          this.payment_history = res.data.data;
          this.payment_history_show = true;
           this.add_payment_show = false;
           
        } catch (error) {
          this.alert(ref.err_msg(error), "error");
        } finally {
          ref.wait_me(".wait_me_list_data", "hide");
        }
      },
  
      paymentPaid: async function () {
        let ref = this;
        // let url = ref.apiUrl(
        //   "api/v1/client/ajax/employee-payment-paid"
        // );
        // let jq = ref.jq();
        try {
          ref.wait_me(".wait_me_list_data");
           let payload = new FormData();
           if(this.form.payment_from == null){
              this.alert('Please Fill the Payment form', "error");
           }else{
             if(this.attachments.length > 0){
                payload.append("file", this.attachments[0].file);
              }else{
                 payload.append("file", '');
              }
              payload.append("employeeId", this.employee.id);
              payload.append("amount", this.form.pay_amount);
              payload.append("remarks", this.form.pay_remarks);
              payload.append("id", this.form.id);
              payload.append("payable_amount", this.payableAmount);
              payload.append("add_remarks", this.form.add_remarks);
              payload.append("add_amount", this.form.add_amount);
              payload.append("penalty_remarks", this.form.penalty_remarks);
              payload.append("penalty_amount", this.form.penalty_amount);
              payload.append("tax_amount", this.form.tax_amount);
              payload.append("payment_from", this.form.payment_from);
  
          
  
  
         let jq = ref.jq();
  
        ref.wait_me(".attachment-upload-section");
        jq.ajax({
          url: this.base_url + "/api/v1/client/ajax/employee-payment-paid",
          data: payload,
          cache: false,
          contentType: false,
          processData: false,
          type: "POST",
          success: function (res) {
            ref.alert(res.msg);
            ref.getListData(ref.$route.params.month, ref.$route.params.year);
            ref.add_payment_show = false;
           ref.$refs.salaryModel.hide();
          },
        });
           }
             
        //  this.getListData(this.id);
        //  this.$refs.salaryModel.hide();
        //  this.add_payment_show = false;
        } catch (error) {
          this.alert(ref.err_msg(error), "error");
        } finally {
          ref.wait_me(".wait_me_list_data", "hide");
        }
      },
  
  
  
  
      getListData: async function (month, year) {
        let ref = this;
        let url = ref.apiUrl(
          "api/v1/client/ajax/get-payment-list-montly-record-data"
        );
        let jq = ref.jq();
        try {
          ref.wait_me(".wait_me_list_data");
          const params = {
            month: month,
            year: year
          };
  
          let res = await jq.get(url, params);
          this.listData = res.data.data;
          this.payment_head = res.data.payment_head;
          this.total_d = res.data.total
          console.log('total', res.data);
          
        } catch (error) {
          this.alert(ref.err_msg(error), "error");
        } finally {
          ref.wait_me(".wait_me_list_data", "hide");
        }
      },
  
      getGradeListData: async function () {
        let ref = this;
        let url = ref.apiUrl("api/v1/client/ajax/get_grade_list_with_pagination");
        let jq = ref.jq();
        try {
          ref.wait_me(".wait_me_list_data");
          const params = Object.assign(this.grad_search, {
            page: this.pagination.currentPage,
            per_page: this.pagination.perPage,
          });
          let res = await jq.get(url, params);
          this.totalGradeRowCount = res.data.totalGradeRowCount;
  
          if (res.data.data.data.length) {
            this.gradeListData = res.data.data.data.map((item) => {
              return Object.assign(item);
            });
          } else {
            this.gradeListData = [];
          }
          this.paginationData(res.data.data);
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
      if (this.$route.params.month && this.$route.params.year) {
        // this.id = this.hash_id(this.$route.params.id, false)[0];
        this.getListData(this.$route.params.month, this.$route.params.year);
      }
    },
  };
  </script>
  <style scoped="scoped"></style>
  