<template>
    <section>
      <main-layout>
        <div class="breadcrumb-wrapper mb-2" style="margin-top:-.5rem;">
          <span class="text-secondary text-bold-600">Settings<i class='bx bxs-right-arrow-alt'></i></span>
          <span class="text-dark">Survey View</span>
        </div>

  
        <div class="card" style="background:#EFEFEF;padding:20px">
          <div class="form-row">
            <div class="col-md-9">
              <h5 class="card-header text-gradient text-bold-800" style="margin-left: -18px;"><span>{{ survey_name }}</span> / Participant List</h5>
            </div>
          </div>
          <div class="text-nowrap wait_me_list">
            <table class="table">
              <thead>
                <tr>
                  <th>SL#</th>
                  <th class="text-left">Name</th>
                  <th class="text-left">Email</th>
                  <th class="text-left">Sent Time</th>
                  <th class="">Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr v-if="listData === null">
                  <td class="text-center text-warning" colspan="5">Loading data...</td>
                </tr>
                <tr v-else-if="listData && !listData.length">
                  <td class="text-center text-danger" colspan="5">Found no data</td>
                </tr>
                <tr v-else v-for="(item, index) in listData" :key="index">
                  <td>{{index+1}}</td>
                  <td class="text-left">
                    <span class="text-body text-truncate fw-semibold" v-html="cn(item, 'lead.company_name', 'N/A')"></span>
                  </td>
                  <td class="text-left">
                    <span class="text-body text-truncate fw-semibold" v-html="item.email"></span>
                  </td>
                  <td class="text-left">
                    <span v-if="item.sent_at" class="text-body text-truncate fw-semibold">{{ dDateTime(item.sent_at) }}</span>
                  </td>
                  <td>
                    <div class="d-inline-block text-nowrap">

                      <button v-if="item.start_time" @click="viewDetails(item)" v-tooltip="'View Details'" class="btn rounded-pill btn-icon btn-sm btn-label-blue mr-1">
                        <i class="fa fa-eye"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
            <div class="col-sm-12">
              <div class="dataTables_info" style="margin-top: 7px; position: absolute;" v-html="pagination_str(listPagination)">
              </div>
              <b-pagination style="float:right;" size="sm" v-model="pagination.currentPage" pills
                :per-page="pagination.perPage" :total-rows="pagination.totalRows" @input="searchData">
              </b-pagination>
            </div>
        </div>
  
        <add-survey-modal ref="AddSurveyModal" v-on:getListData="getListData" />
  
        <b-modal ref="surveyDetailsModal" size="lg" hide-footer>

              <div class="row wait_me_details">
                  <div class="col">
                    <p class="text-bold-500">Survey Details</p>
                    <div class="table-responsive text-nowrap load">
                      <table class="table">
                        <thead>
                          <tr>
                            <th class="text-white">SL#</th>
                            <th class="text-white" width="50%">Title</th>
                            <th class="text-white">Weight</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr v-if="detailsItem && !detailsItem.survey_feedbacks.length">
                            <td class="text-center text-danger" colspan="6">Found no data</td>
                          </tr>
                          <template v-else v-for="(item, index) in detailsItem.survey_feedbacks">
                            <tr :key="index" v-if="!detailsEditItemIndex || index.toString() != detailsEditItemIndex">
                              <td>{{index+1}}</td>
                              <td>
                                <span class="text-body text-truncate fw-semibold" v-html="cn(item,'survey_detail.title','')"></span>
                              </td>
                              <td>
                                <span class="text-body text-truncate fw-semibold" v-html="cn(item,'survey_detail.weight','')"></span>
                                <span class="text-body text-truncate fw-semibold" v-if="cn(item,'survey_detail.weight','')">/</span>
                                <span class="text-body text-truncate fw-semibold" v-html="item.survey_details_response"></span>
                              </td>
                            </tr>
                          </template>
                        </tbody>
                      </table>
                    </div>
                  </div>
              </div>
              <div class="row mt-1">
                  <div class="col text-right">
                      <button type="button" class="btn btn-danger btn-sm waves-effect waves-float waves-light mr-2" v-on:click="$refs.surveyDetailsModal.hide()">Close</button>
                  </div>
              </div>
          </b-modal>
      </main-layout>
    </section>
  </template>
  
  <script>
  import MainLayout from '../../Partials/MainLayout.vue';
  import { BPagination, BDropdown, BDropdownItem, BSidebar, VBModal } from "bootstrap-vue";
  import AddSurveyModal from './AddSurveyModal.vue';
  import Treeselect from '@riophae/vue-treeselect'
  import Swal from 'sweetalert2'
  import Vue from "vue";
  import vSelect from "vue-select";
  
  Vue.component("v-select", vSelect);
  import "vue-select/dist/vue-select.css";
  
  export default {
    name: 'LeadView',
    metaInfo: {
      titleTemplate: '%s | Survey List'
    },
    components: {
      MainLayout,
      BPagination,
      BDropdown,
      BDropdownItem,
      AddSurveyModal,
      Treeselect,
      BSidebar,
      VBModal
    },
    data() {
      return {
        listPagination:null,
        listData: null,
        showFilter: true,
        detailsItem: '',
        detailsEditMode: false,
        detailsEditItem: '',
        detailsEditItemIndex: '',
        surveyItem: '',
        editItem: '',
        searchItems: {
          survey_name: '',
        },
        // leadNameList: [],
        leadNameList: [],
        lead: {
          lead_id: []
        },
        leadNameError: '',
        defaultNull: '',
        leadSearch: {
          name: '',
          email: '',
        },
        checkAll: false,
        checkAllLead: false,
        mailBoxShow: false,
        mailContent: 'Thank you for being valued customer. Your opinion is very important to us and would like to get your feedback how we are doing. The information you provide will help us to improve our customer experience for you and entire application users. Please take 2 mins for oms application survey.',
        survey_id:0,
        survey_name:'',
      }
    },
    computed: {
      checkedEmailCount: function () {
        const filteredLeads = this.leadNameList.filter(item => item.batch_checked == true)
          return filteredLeads.length
      },
    },
    methods: {
      clearSearchData() {
        this.searchItems = {
          survey_name: '',
        }
        this.searchData()
      },
      searchData() {
        this.getListData();
      },
      getListData: async function () {
        let ref = this;
        let jq = ref.jq();
        try {
          ref.wait_me('.wait_me_list')
          const params = { page: this.pagination.currentPage, per_page: this.pagination.perPage, survey_id:this.survey_id};
          let res = await jq.get(ref.apiUrl('api/v1/client/ajax/lead_view'), params);
          ref.listPagination=res.data.list;
          this.listData = res.data.list.data
          this.survey_name = res.data.survey_name
  
          this.paginationData(res.data.list);
  
        } catch (error) {
          this.alert(ref.res_msg(error), 'error')
        }
        finally {
          ref.wait_me('.wait_me_list', 'hide')
        }
      },
      editData: function (item) {
        this.$refs.AddSurveyModal.setData(item)
      },
      openAddSurveyModal: function () {
        this.$refs.AddSurveyModal.setData()
      },
      deleteData: async function (item) {
  
        const swalWithBootstrapButtons = Swal.mixin({
          customClass: {
            confirmButton: 'btn btn-primary',
            cancelButton: 'btn btn-danger'
          },
          buttonsStyling: false
        })
  
        swalWithBootstrapButtons.fire({
          title: 'Are you sure to delete?',
          text: "You won't be able to revert this!",
          icon: 'warning',
          showCancelButton: true,
          confirmButtonText: 'Yes',
          cancelButtonText: 'No',
          reverseButtons: true,
          customClass: {
            confirmButton: 'btn btn-primary ml-3',
            cancelButton: 'btn btn-danger'
          },
        }).then((result) => {
          if (result.isConfirmed) {
            this.deleteDataConfirmed(item)
          }
        })
      },
      deleteDataConfirmed: async function (item) {
        let ref = this;
        let jq = ref.jq();
  
        try {
          let res = await jq.post(ref.apiUrl('api/v1/client/ajax/delete_company_survey_data'), { id: item.id });
          Swal.fire({
            // position: 'top-end',
            icon: 'success',
            title: res.msg,
            showConfirmButton: false,
            timer: 1500
          })
          this.getListData()
        } catch (err) {
          ref.alert(ref.err_msg(err), "error");
        }
      },
      editSurveyData: function (item) {
        this.$refs.surveyDetailsModal.hide()
        this.$refs.AddSurveyModal.setData(item)
      },
      viewDetails: function (item) {
        this.detailsItem = item.lead
        this.cancelDetailsEditData()
        this.$refs.surveyDetailsModal.show()
      },
      detailsEditData: function (item, index) {
        this.detailsEditMode = true
        this.detailsEditItem = item
        this.detailsEditItemIndex = index.toString()
      },
      cancelDetailsEditData: function () {
        this.detailsEditMode = false
        this.detailsEditItem = ''
        this.detailsEditItemIndex = ''
      },
      deleteSurveyDetailData: async function (item, index) {
        let ref = this;
        let jq = ref.jq();
  
        try {
          ref.wait_me('wait_me_details')
          let res = await jq.post(ref.apiUrl('api/v1/client/ajax/delete_company_survey_detail_data'), { id: item.id });
          this.detailsItem.survey_details.splice(index, 1)
          this.getListData()
        } catch (err) {
          ref.alert(ref.err_msg(err), "error");
        } finally {
          ref.wait_me('wait_me_details', 'hide')
        }
      },
      updateSurveyDetailData: async function () {
          let ref = this;
          let jq = ref.jq();
          try {
              ref.wait_me('wait_me_details')
              let res = await jq.post(ref.apiUrl('api/v1/client/ajax/update_company_survey_detail_data'), this.detailsEditItem);
              this.cancelDetailsEditData()
              this.getListData()
          } catch (error) {
              this.alert(ref.err_msg(error), 'error')
          } finally {
            ref.wait_me('wait_me_details', 'hide')
          }
      },
      clearLeadSearch() {
        this.leadSearch = {
          name: '',
        }
        this.leadSearchData()
      },
      leadSearchData() {
        this.getLeadListData();
      },
      viewLeadList: function (item) {
        this.surveyItem = item
        this.$refs.leadListModal.show()
        this.getLeadListData()
      },
      getLeadListData: async function () {
        let ref = this;
        let jq = ref.jq();
        try {
          ref.wait_me('.wait_me_leadlist')
          let res = await jq.get(ref.apiUrl('api/v1/client/ajax/get_lead_name_list'), this.leadSearch);
          ref.leadNameList=res.data.list;
  
        } catch (error) {
          this.alert(ref.res_msg(error), 'error')
        }
        finally {
          ref.wait_me('.wait_me_leadlist', 'hide')
        }
      },
      leadItemChecked: async function (item) {
          item.batch_checked != item.batch_checked
      }
    },
    created: function () {
      this.setup_urls()
      
    },
    mounted: function () {
        if (this.$route.params.id) {
            this.survey_id = this.hash_id(this.$route.params.id, false)[0];
            this.getListData();
        }
    },
  }
  </script>
  <style>
  .page-item.active .page-link, .page-item.active .page-link:hover, .page-item.active .page-link:focus, .pagination li.active > a:not(.page-link), .pagination li.active > a:not(.page-link):hover, .pagination li.active > a:not(.page-link):focus {
      background-color: #2CA01C;
      border-color: #2CA01C;
      color: #fff;
      box-shadow: 0 0.125rem 0.25rem rgb(147 158 170 / 40%);
  }
  .page-item:not(.first, .last, .next, .prev, .previous) {
      background-color: #d8f7d4;
  }
  /* button */
  .btn-primary{
      color:#fff;
      background-color: #35c322!important;
      border-color: #35c322!important;
      box-shadow:unset;
  }
  .shepherd-element .shepherd-button:not(:disabled).btn-primary:hover{
      color:#fff !important;
      background-color: #35c322!important;
      border-color: #35c322!important;
      box-shadow:unset;
  }
  .btn-check:focus+.shepherd-element .shepherd-button:not(:disabled).btn-primary,.shepherd-element .shepherd-button:not(:disabled).btn-primary:focus,.shepherd-element .shepherd-button:not(:disabled).btn-primary.focus{
      color:#fff;
      background-color: #35c322!important;
      border-color: #35c322!important;
      box-shadow:unset;
  }
  .btn-check:checked+.shepherd-element .shepherd-button:not(:disabled).btn-primary,.btn-check:active+.shepherd-element .shepherd-button:not(:disabled).btn-primary,.shepherd-element .shepherd-button:not(:disabled).btn-primary:active,.shepherd-element .shepherd-button:not(:disabled).btn-primary.active,.shepherd-element .shepherd-button:not(:disabled).btn-primary.show.dropdown-toggle,.show>.shepherd-element .shepherd-button:not(:disabled).btn-primary.dropdown-toggle{
      color:#fff !important;
      background-color: #35c322!important;
      border-color: #35c322!important;
  }
  .btn-check:checked+.shepherd-element .shepherd-button:not(:disabled).btn-primary:focus,.btn-check:active+.shepherd-element .shepherd-button:not(:disabled).btn-primary:focus,.shepherd-element .shepherd-button:not(:disabled).btn-primary:active:focus,.shepherd-element .shepherd-button:not(:disabled).btn-primary.active:focus,.shepherd-element .shepherd-button:not(:disabled).btn-primary.show.dropdown-toggle:focus,.show>.shepherd-element .shepherd-button:not(:disabled).btn-primary.dropdown-toggle:focus{
      box-shadow:unset;
  }
  .shepherd-element .shepherd-button:not(:disabled).btn-primary.disabled,.shepherd-element .shepherd-button:not(:disabled).btn-primary:disabled{
      color:#fff !important;
      background-color: #35c322!important;
      border-color: #35c322!important;
      box-shadow:unset;
  }
  
  /* button  */
  /* treeselect */
  .vue-treeselect--single .vue-treeselect__option--selected {
      background: #2CA01C!important;
      font-weight: 400!important;
  
  }
  .vue-treeselect__option--highlight {
      background: #2CA01C!important;
  }
  .vue-treeselect__option--highlight .vue-treeselect__label-container .vue-treeselect__label{
    color: white!important;
  }
  .vue-treeselect--single .vue-treeselect__option--selected .vue-treeselect__label-container .vue-treeselect__label{
    color: white!important;
  }
  /* treeselect */
  label.vue-treeselect__label {
    color: black;
  }
  .text-body {
      color: rgb(65, 65, 65)!important;
      font-size: 12px !important;
  }
  .vue-treeselect__control {
      padding: 3px !important;
  }
  .vs__dropdown-toggle {
    height: 27px !important;
  }
  .vs__selected {
    margin: 1px 2px !important;
    padding: 0px 9px !important;
    font-size: 12px !important;
    height: 23px !important;
  }
  .vs__search {
    color: #ababab !important;
    font-size: 12px !important;
  }
  .table > tbody > tr > td {
      padding: 5px 10px !important;
  }
  .table > thead > tr > th {
      padding: 5px 10px !important;
  }
  </style>
  