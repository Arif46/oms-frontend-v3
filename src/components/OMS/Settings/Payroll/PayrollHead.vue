<template>
    <section class="">
        <main-layout>
            <div class="row">
                <div class="col-md-12 ml-3 mr-2 breadcrumb-wrapper mb-3">
                    <span class="text-secondary text-bold-600 pl-2">Settings
                       <i class='bx bxs-right-arrow-alt'></i>
                    </span>
                    <span class="text-dark">Payroll Head</span>
                </div>
                <div class="col-md-6">
                    <div class="card mb-3" style="background:#EFEFEF">
                        <div class="card-body">
                            <div class="form-row mt-1">
                                <div class="col-md-6 col-sm-6">
                                    <input
                                        type="text"
                                        v-model="search.name"
                                        class="form-control"
                                        id="name"
                                        placeholder="Enter Payroll Head Name">
                                </div>
                                <div class="col-md-6 col-sm-6">
                                    <div class="form-row">
                                        <div class="col-md-6">
                                            <button
                                                class="btn btn-label-secondary btn-block btn-sm btn-sm-custom"
                                                @click="searchData()">
                                                <i class="fa fa-search"></i>
                                                Search</button>
                                        </div>
                                        <div class="col-md-6">
                                            <button
                                                class="btn btn-label-warning btn-block btn-sm btn-sm-custom"
                                                @click="clearSearchData()">Clear</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="col-md-6">
                    <div class="card mb-3" style="background:#EFEFEF;margin-right: -28px;">
                        <div class="card-body">
                            <div class="form-row mt-1">
                                <div class="col-md-6 col-sm-6">
                                    <input
                                        type="text"
                                        v-model="grad_search.name"
                                        class="form-control"
                                        id="name"
                                        placeholder="Enter Payroll Grade Name">
                                </div>
                                <div class="col-md-6 col-sm-6">
                                    <div class="form-row">
                                        <div class="col-md-6">
                                            <button
                                                class="btn btn-label-secondary btn-block btn-sm btn-sm-custom"
                                                @click="searchGradeData()">
                                                <i class="fa fa-search"></i>
                                                Search</button>
                                        </div>
                                        <div class="col-md-6">
                                            <button
                                                class="btn btn-label-warning btn-block btn-sm btn-sm-custom"
                                                @click="clearSearchGradeData()">Clear</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="col-md-6">
                    <div class="card" style="background:#EFEFEF;padding:20px">
                        <div class="row">
                            <div class="col-md-6">
                                <h5 class="text-gradient text-bold-800">Payroll Head List</h5>
                            </div>
                        </div>
                        <div class="text-nowrap wait_me_list_data">
                            <table class="table">
                                <thead class="table-light">
                                    <tr>
                                        <th>SL.</th>
                                        <th>Name</th>
                                        <th class="text-center">Active</th>
                                    </tr>
                                </thead>
                                <tbody class="table-border-bottom-0 d-font-size" v-if="listData && listData.length > 0">
                                    <tr v-for="(item, index) in listData" :key="index">
                                        <td>{{ index + 1 }}
                                        </td>
                                        <td>{{ item.name }}</td>
                                        <td class="text-center">
                                            <b-form-checkbox
                                                @change="statusChange(item)"
                                                :id="'switch-'+item.id"
                                                class="custom-control-success"
                                                name="check-button"
                                                switch="switch"
                                                :checked="cn(item,'company_p_head.status',0) == 1 ? true : false"/>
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
                        <div class="col-sm-12 mb-3 mt-2">
                            <div class="dataTables_info ml-1" style="margin-top: 7px;position: absolute;">Showing 1 to 7 of
                                {{ totalRowCount }}
                                entries</div>
                            <b-pagination
                                class="mr-1"
                                style="float:right;"
                                size="sm"
                                v-model="pagination.currentPage"
                                pills="pills"
                                :per-page="pagination.perPage"
                                :total-rows="pagination.totalRows"
                                @input="searchData"></b-pagination>
                        </div>
                    </div>
                </div>
                <div class="col-md-6">
                    <div class="card" style="background:#EFEFEF;margin-right: -28px;padding:20px">
                        <div class="d-flex justify-content-between align-items-center ">
                            <h5 class="text-gradient m-0">Payroll Grade List</h5>
                            <button class="btn btn-label-secondary btn-sm m-2 float-right" @click="addGradeAddOrUpdateModal()" style="height:27px">
                                <i class="fa fa-plus"></i>
                                Add Grade
                            </button>
                        </div>
                        <div class="text-nowrap wait_me_list_data">
                            <table class="table">
                                <thead class="table-light">
                                    <tr>
                                        <th>SL.</th>
                                        <th>Name</th>
                                        <th class="text-center">Active</th>
                                    </tr>
                                </thead>
                                <tbody class="table-border-bottom-0 d-font-size" v-if="gradeListData && gradeListData.length > 0">
                                    <tr v-for="(item, index) in gradeListData" :key="index">
                                        <td>{{ index + 1 }}</td>
                                        <td>{{ item.name }}</td>
                                        <td class="text-center">
                                            <div class="icon-hover" @click="addOrUpdateGradeStructureModal(item.id)">
                                                <i class="tf-icons bx bx-plus" title=" Grade Structure"></i>
                                            </div>
                                            <div class="icon-hover" @click="editData(item)">
                                                <i class="fa fa-edit text-info"></i>
                                            </div>
                                            <div class="icon-hover" @click="deleteData(item)">
                                                <i class="fa fa-trash-o text-danger"></i>
                                            </div>
                                        </td>
                                    </tr>
                                </tbody>
                                <tbody v-else class="table-border-bottom-0">
                                    <tr>
                                        <th colspan="6" class="text-center">
                                            <span v-if="gradeListData === null">Processing...</span>
                                            <span v-else class="text-danger">
                                                <i class="fa fa-exclamation-triangle"></i>
                                                Found no data.
                                            </span>
                                        </th>
                                    </tr>
                                </tbody>
                            </table>

                        </div>
                        <div class="col-sm-12 mb-3 mt-2">
                            <div class="dataTables_info ml-1" style="margin-top: 7px;position: absolute;">Showing 1 to 7 of
                                {{ totalGradeRowCount }}
                                entries</div>
                            <b-pagination
                                class="mr-1"
                                style="float:right;"
                                size="sm"
                                v-model="pagination.currentPage"
                                pills="pills"
                                :per-page="pagination.perPage"
                                :total-rows="pagination.totalRows"
                                @input="searchGradeData"></b-pagination>
                        </div>
                    </div>
                </div>
            </div>
         
            <add-or-update-grade ref="addOrUpdateGradeComponent" v-on:getGradeListData="getGradeListData"/>
            <add-or-update-grade-structure ref="addOrUpdateGradeStructureComponent"/>
        </main-layout>
    </section>
</template>
<script>
    import MainLayout from '../../Partials/MainLayout.vue';
    import Treeselect from '@riophae/vue-treeselect'
    // import the styles
    import '@riophae/vue-treeselect/dist/vue-treeselect.css'
    import Swal from 'sweetalert2'
    import {BFormCheckbox} from 'bootstrap-vue'
    import SidebarModal from '../../SidebarModal.vue';
    import AddOrUpdateGrade from './AddOrUpdateGrade.vue';
    import AddOrUpdateGradeStructure from './AddOrUpdateGradeStructure.vue';

    export default {
        name: 'PayrollHead',
        metaInfo: {
            titleTemplate: '%s | PayrollHead'
        },
        components: {
            MainLayout,
            Treeselect,
            BFormCheckbox,
            SidebarModal,
            AddOrUpdateGrade,
            AddOrUpdateGradeStructure
        },
        data() {
            return {
                listData: null,
                showFilter: true,
                flag: {
                    show_new_role_form: false
                },
                totalRowCount: '',
                payroll_head: {
                    id: '',
                    name: ''
                },
                search: {
                    name: ''
                },
                active_status: false,
                gradeItem: null,
                gradeListData: null,
                totalGradeRowCount: '',
                grad_search: {
                    name: ''
                },
            }
        },
        computed: {},
        methods: {
            searchData() {
                this.getListData();
            },
            clearSearchData() {
                this.search = {
                    name: ''
                }
                this.getListData();
            },
            clearSearchGradeData() {
                this.grad_search = {
                    name: ''
                }
                this.getGradeListData();
            },
            resetDeparment() {
                this.payroll_head = {
                    id: '',
                    name: ''
                }
            },
            getListData: async function () {

                let ref = this;
                let url = ref.apiUrl(
                    "api/v1/client/ajax/get_payroll_head_list_with_pagination"
                );
                let jq = ref.jq();
                try {

                    ref.wait_me('.wait_me_list_data')
                    const params = Object.assign(this.search, {
                        page: this.pagination.currentPage,
                        per_page: this.pagination.perPage
                    })
                    let res = await jq.get(url, params);
                    this.totalRowCount = res.data.totalRowCount

                    if (res.data.data.data.length) {
                        this.listData = res
                            .data
                            .data
                            .data
                            .map(item => {
                                if (item.company_p_head) {
                                    item.company_p_head.active_status = item.company_p_head.status == 1
                                        ? true
                                        : false
                                }
                                return Object.assign(item)
                            })
                    } else {
                        this.listData = []
                    }
                    this.paginationData(res.data.data)

                } catch (error) {
                    this.alert(ref.err_msg(error), 'error')
                } finally {
                    ref.wait_me('.wait_me_list_data', 'hide')
                }

            },
            getGradeListData: async function () {

                let ref = this;
                let url = ref.apiUrl(
                    "api/v1/client/ajax/get_grade_list_with_pagination"
                );
                let jq = ref.jq();
                try {

                    ref.wait_me('.wait_me_list_data')
                    const params = Object.assign(this.grad_search, {
                        page: this.pagination.currentPage,
                        per_page: this.pagination.perPage
                    })
                    let res = await jq.get(url, params);
                    this.totalGradeRowCount = res.data.totalGradeRowCount

                    if (res.data.data.data.length) {
                        this.gradeListData = res.data.data.data.map(item => {
                                return Object.assign(item)
                        })
                    } else {
                        this.gradeListData = []
                    }
                    this.paginationData(res.data.data)

                } catch (error) {
                    this.alert(ref.err_msg(error), 'error')
                } finally {
                    ref.wait_me('.wait_me_list_data', 'hide')
                }

            },
            getCommonDropdownList: async function () {

                let ref = this;
                let url = `${this.base_url}/api/v1/get_common_dropdown_list`;
                let jq = ref.jq();

                try {
                    let res = await jq.get(url);
                    this
                        .$store
                        .commit('setDropdowns', res.data);
                } catch (error) {
                    this.alert(ref.err_msg(error), 'error')
                }
            },
            statusChange: async function (item) {
                let ref = this;
                let url = ref.apiUrl('api/v1/client/ajax/payroll_head_active_status_change');
                let jq = ref.jq();
                let status = null;
                try {
                    let res = await jq.post(url, {
                        id: ref.cn(item, 'company_p_head.id', null),
                        parent_id: item.id,
                        payroll_head_id: ref.cn(item, 'company_p_head.payroll_head_id', null)
                    });
                    Swal.fire(
                        {icon: 'success', title: res.msg, showConfirmButton: false, timer: 1500}
                    )

                    this.getCommonDropdownList()
                    this.getListData()
                } catch (err) {
                    ref.alert(ref.err_msg(err), "error");
                }
            },
            addGradeAddOrUpdateModal() {
                this.$refs.addOrUpdateGradeComponent.addGradeAddOrUpdateModal()
            },
                editData(item) {
                this.$refs.addOrUpdateGradeComponent.editData(item)
            },
            addOrUpdateGradeStructureModal(item) {
                this.$refs.addOrUpdateGradeStructureComponent.addOrUpdateGradeStructureModal(item)
            },
            searchGradeData() {
                this.getGradeListData();
            },
            clearSearchGradeData() {
                this.grad_search = {
                    name: ''
                }
                this.getGradeListData();
            },
            deleteData: async function (item) {
                const swalWithBootstrapButtons = Swal.mixin({
                    customClass: {
                        confirmButton: 'btn btn-success',
                        cancelButton: 'btn btn-danger'
                    },
                    buttonsStyling: false
                })

                swalWithBootstrapButtons.fire({
                    title: `Delete Confirmtion`,
                    html: `Are you sure to delete this Grade <b>${item.name}</b>? You won't be able to revert this!`,
                    icon: 'warning',
                    showCancelButton: true,
                    confirmButtonText: 'Yes',
                    cancelButtonText: 'No',
                    reverseButtons: true,
                    customClass: {
                        confirmButton: 'btn btn-success ml-3',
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
                let url = ref.apiUrl('api/v1/client/ajax/delete_grade_data');
                let jq = ref.jq();

                try {
                    let res = await jq.post(url, { id: item.id });
                    Swal.fire({
                        icon: 'success',
                        title: res.msg,
                        showConfirmButton: false,
                        timer: 1500
                    })
                    this.getGradeListData()
                } catch (err) {
                    ref.alert(ref.err_msg(err), "error");
                }
            },  
        },
        created: function () {
            this.setup_urls();
        },
        mounted: function () {
            this.getListData();
            this.getGradeListData();
        }
    }
</script>
<style scoped="scoped"></style>