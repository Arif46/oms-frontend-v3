<template>
    <section>
        <main-layout>
            <div class="breadcrumb-wrapper mb-2" style="margin-top:-.5rem;">
                <span class="text-dark text-bold-600">HR </span> <i class='bx bxs-right-arrow-alt'></i>
                <span class="text-dark text-bold-600">Employees /</span>
                <span class="text-secondary">Assets Allocation</span>
            </div>

            <div class="card mb-3 box-shadow-unset">
                <div class="card-body" style="padding: 0.9rem;border-radius: 5px; background:#EFEFEF">
                    <div class="form-row mt-1">

                        <div class="col-md-3 col-sm-6">
                            <treeselect class="mb-1" v-model="search.asset_type_ids" :options="treeselect_asset_types" placeholder="Select Asset Types" autocomplete="off" multiple/>
                            <span class="text-primary hand" v-on:click="manage_asset_types()">
                                Add asset type
                            </span>
                        </div>

                        <div class="col-md-3 col-sm-6">
                            <treeselect v-model="search.employee_id" :options="sort_alphabetical_employeeList" placeholder="Select Employee" autocomplete="off"/>
                        </div>

                        <div class="col-md-4"></div>

                        <div class="col-md-2 col-sm-6">
                            <div class="form-row">
                                <div class="col-md-6">
                                    <button class="btn btn-label-secondary btn-block btn-sm btn-sm-custom" @click="searchData()" style="background:#273144;color:#ffffff">
                                        <i class="fa fa-search"></i>
                                        Search
                                    </button>
                                </div>
                                <div class="col-md-6">
                                    <button class="btn btn-label-warning btn-block btn-sm btn-sm-custom"
                                        @click="clearSearchData()">Clear</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="card box-shadow-unset" style="background:#EFEFEF;padding:20px">
                <div class="card-body p-0">
                    <div class="form-row">
                        <div class="col-md-9">
                            <h5 class="card-header text-gradient text-bold-800" style="margin-left: -8px;">Employees Assets Allocation</h5>
                        </div>
                        <div class="col-md-3 text-right">
                            <button class="btn btn-label-secondary btn-sm btn-sm-custom mt-3" style="margin-right: 13px;" v-on:click="show_asset_allocation_form()">
                                <i class="fa fa-plus"></i> Allocate Asset
                            </button>
                        </div>
                    </div>
                </div>


                <div class="col-sm-12">
                    <table id="table-allocated-assets" class="table table-striped table-sm table-hover wait-me">
                        <thead>
                            <tr>
                                <th class="text-center" style="width:50px;">SL</th>
                                <th>Employee</th>
                                <th>Asset Type</th>
                                <th>Description</th>
                                <th class="text-center">Amount</th>
                                <th style="width:150px;">Actions</th>
                            </tr>
                        </thead>
                        <tbody class="table-border-bottom-0">
                            <tr v-if="listData === null">
                                <td class="text-center text-warning" colspan="6">
                                    <h6 class="my-1 text-secondary">Loading data...</h6>
                                </td>
                            </tr>
                            <tr v-else-if="listData && !listData.length">
                                <td class="text-center text-danger" colspan="6">
                                    <h6 class="my-1 text-danger">Found no data</h6>
                                </td>
                            </tr>
                            <tr v-else v-for="(item, index) in listData" :key="index">

                                <td class="align-middle text-center">
                                    <span class="d-font-size">
                                        {{index + pagination.slOffset}}
                                    </span>                                    
                                </td>

                                <td>

                                    <div class="d-flex justify-content-start align-items-center">

                                        <div class="avatar-wrapper">
                                            <div class="avatar avatar-sm me-2">                                         
                                                <img v-if="item.employee.avatar.exists" :src="item.employee.avatar.url" alt="Avatar" class="rounded-circle"/>
                                                <span v-else class="avatar-initial rounded-circle bg-label-info">{{ item.employee.avatar.ni }}</span>
                                            </div>
                                        </div>

                                        <div class="d-flex flex-column">

                                            <div class="hand text-truncate fw-semibold emp-detail-link">
                                                <span v-html="item.employee.first_name"></span>
                                                <span class="ms-1" v-if="item.employee.last_name" v-html="item.employee.last_name"></span>
                                                <span class="ms-1" v-if="item.employee.nickname">
                                                    ({{ item.employee.nickname }})
                                                </span>
                                            </div>


                                        </div>

                                    </div>

                                </td>
                                <!-- <td>
                                   {{item.total_amount ? item.total_amount : 0}}
                                </td> -->
                                <td class="align-middle">
                                    {{ item.asset_type.name }}
                                </td>

                                <td class="align-middle">
                                    {{ item.description }}
                                </td>

                                <td class="text-right">
                                    <span v-if="item.amount > 0">{{ item.amount }}/=</span>
                                </td>

                                <td class="align-middle" style="width: 175px;">

                                    <div class="icon-hover" v-on:click="editData(item)">
                                        <i class="fa fa-edit text-info"></i>
                                    </div>
                                    <div class="icon-hover" v-on:click="deleteData(item)">
                                        <i class="fa fa-trash-o text-danger"></i>
                                    </div>

                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div class="col-sm-12 mt-2">

                    <div class="dataTables_info" style="margin-top: 7px; position: absolute;">{{ pagination_str(listPaginateData) }}</div>

                    <b-pagination style="float:right;" size="sm" v-model="pagination.currentPage" pills
                    :per-page="pagination.perPage" :total-rows="pagination.totalRows" @input="searchData">
                    </b-pagination>

                </div>
            </div>

            <b-modal ref="modal_manage_asset_types" hide-footer>

                <template #modal-title>
                    Manage Asset Types
                </template>

                <div id="manage-asset-modal-wrapper">

                    <div class="form-row my-2 border rounded p-2 bg-light">
                        <div class="col-10">
                            <input type="text" class="form-control form-control-sm" placeholder="Add new asset type" v-model="form.manage_asset.name"/>
                        </div>
                        <div class="col-2">
                            <button class="btn btn-sm btn-primary btn-block" v-on:click="add_edit_asset_type()">
                                <span v-if="form.manage_asset.id">Update</span>
                                <span v-else>Add</span>
                            </button>
                        </div>
                    </div>

                    <table id="table-asset-types" class="table table-sm table-bordered">
                        <thead>
                            <tr>
                                <th class="text-white align-middle">Name</th>
                                <th class="text-white align-middle text-center" width="100">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-if="list.asset_types===null">
                                <td colspan="3" class="text-center">
                                    <h6 class="my-1 text-secondary">Loading Data...</h6>
                                </td>
                            </tr>
                            <template v-else-if="cn(list.asset_types, 'length', null)">
                                <tr v-for="row in list.asset_types">
                                    <td class="align-middle">
                                        {{ row.name }}
                                    </td>
                                    <td class="text-center align-middle">
                                        <div class="icon-hover" v-on:click="edit_asset_type(row)">
                                            <i class="fa fa-edit text-info"></i>
                                        </div>
                                        <div class="icon-hover" v-on:click="delete_asset_type(row)">
                                            <i class="fa fa-trash-o text-danger"></i>
                                        </div>
                                    </td>
                                </tr>
                            </template>
                            <tr v-else>
                                <td colspan="3" class="text-center">
                                    <h6 class="my-1 text-danger">
                                        Found no asset types
                                    </h6>                                
                                </td>
                            </tr>
                        </tbody>
                    </table>

                </div>

            </b-modal>

            <b-modal ref="modal_allocate_asset" hide-footer>

                <template #modal-title>
                    Asset Allocation Form
                </template>

                <div id="allocate-asset-modal-wrapper">

                    <div class="form-row border rounded p-2 bg-light">

                        <div class="col-6">
                            <treeselect class="mb-1" v-model="form.asset_allocation.asset_type_id" :options="treeselect_asset_types" placeholder="Select Asset Types" autocomplete="off"/>
                        </div>

                        <div class="col-6">
                            <treeselect class="mb-1" v-model="form.asset_allocation.emp_id" :options="sort_alphabetical_employeeList" placeholder="Select Employee" autocomplete="off"/>
                        </div>

                        <div class="col-12 mt-2">
                            <textarea class="form-control" v-model="form.asset_allocation.description" rows="4" placeholder="Description..."></textarea>
                        </div>

                        <div class="col-10 mt-2 text-end">
                            <input style="width: 124px;" type="text" class="form-control form-control-sm text-right" placeholder="Amount..." v-model="form.asset_allocation.amount"/>
                        </div>
                        <!-- <div class="col-7 mt-2"></div> -->
                        <div class="col-2 mt-2">
                            <button class="btn btn-sm btn-primary btn-block" v-on:click="add_edit_asset_allocation()">
                                <span v-if="form.asset_allocation.id">Update</span>
                                <span v-else>Submit</span>
                            </button>
                        </div>

                    </div>

                </div>

            </b-modal>

        </main-layout>
    </section>
</template>

<script>
import MainLayout from '../../Partials/MainLayout.vue';
import { BPagination, BDropdown, BDropdownItem, BModal } from "bootstrap-vue";
import Swal from 'sweetalert2'
import AppointmentLetterContent from './AppointmentLetterContent.vue';
import PdfContent from './PdfContent.vue';
import Treeselect from "@riophae/vue-treeselect";

export default {
    name: 'EmployeeList',
    metaInfo: {
        titleTemplate: '%s | Employees'
    },
    components: {
        MainLayout,
        BPagination,
        BDropdown,
        BDropdownItem,
        AppointmentLetterContent,
        PdfContent,
        Treeselect
    },
    data() {
        return {
            totalRowCount: 0,
            listData: null,
            employeeItemInfo: '',
            employeeList: [],
            search: {
                asset_type_ids: [],
                employee_id: null
            },
            listPaginateData: null,
            list:{
                asset_types: null
            },
            form:{
                manage_asset:{
                    id: null,
                    company_id: null,
                    name: ''
                },
                asset_allocation:{
                    id: null,
                    company_id: null,
                    emp_id: null,
                    asset_type_id: null,
                    description:'',
                    amount: ''
                }
            }
        }
    },
    computed: {
        sort_alphabetical_employeeList(){
            return this.employeeList.sort((a,b)=>{
                return a.label.localeCompare(b.label);
            })
        },
        treeselect_asset_types: function(){
            if(this.list.asset_types){
                return this.list.asset_types.map(i=>{
                    return {
                        id: i.id,
                        label: i.name
                    };
                })
            }else return [];
        }
    },
    created() {
        this.setup_urls();
    },
    mounted() {
        this.get_allocated_assets();
        this.getEmployees();
        this.get_asset_types();
    },
    methods: {
        searchData() {
            this.get_allocated_assets();
        },
        clearSearchData(){

            this.search = {
                asset_type_id: [],
                employee_id: null,
            };

            this.get_allocated_assets();

        },
        get_allocated_assets: async function () {

            let ref = this;
            let jq = ref.jq();

            try {

                ref.wait_me('#table-allocated-assets');

                const params = Object.assign(this.search, { page: this.pagination.currentPage, per_page: this.pagination.perPage });

                let res = await jq.get(ref.apiUrl('api/v1/client/ajax/get_emp_allocated_assets'), params);

                this.totalRowCount = res.data.totalRow
                this.listData = res.data.allocated_assets.data
                this.paginationData(res.data.allocated_assets)
                this.listPaginateData=res.data.allocated_assets;

            } catch (error) {
                this.alert(ref.err_msg(error), 'error')
            }
            finally {
                ref.wait_me('#table-allocated-assets', 'hide')
            }
        },
        getEmployees: async function () {
            let ref = this;
            let jq = ref.jq();

            try {
                let res = await jq.get(ref.apiUrl('api/v1/client/ajax/employee_list'));
                if (res.data.employees.length) {
                    this.employeeList = res.data.employees.map(item => {
                        return {
                            id: item.id,
                            label: `${item.first_name} ${item.last_name}`,
                        }
                    })
                }

            } catch (error) {
                this.alert(ref.err_msg(error), 'error')
            }
        },
        editData: function(item){

            let ref=this;

            let f=ref.form.asset_allocation;
            f.id=item.id;
            f.emp_id=item.emp_id;
            f.asset_type_id=item.asset_type_id;
            f.description=item.description;
            f.amount=item.amount;

            ref.$refs.modal_allocate_asset.show();
            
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
                title: 'Are you sure to delete?',
                text: "You won't be able to revert this!",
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
            let jq = ref.jq();
            try {
                let qstr = { id: item.id }
                let res = await jq.post(ref.apiUrl("api/v1/client/ajax/delete_emp_asset_allocation"), qstr);
                ref.alert(res.msg);
                this.get_allocated_assets();
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            }
            
        },
        reset_manage_asset_form: function(){

            let f=this.form.manage_asset;
            f.id=null;
            f.company_id=null;
            f.name='';

        },
        manage_asset_types: function(){

            let ref=this;
            ref.reset_manage_asset_form();
            ref.$refs.modal_manage_asset_types.show();
            ref.get_asset_types();

        },
        get_asset_types: async function(){

            let ref = this;
            let jq = ref.jq();
            let url=ref.apiUrl('api/v1/client/ajax/get_asset_types');

            //ref.list.asset_types=null;

            try {

                ref.wait_me('#table-asset-types');                

                let res = await jq.get(url);
                ref.list.asset_types=res.data.asset_types;

            }catch(error){
                this.alert(ref.err_msg(error), 'error');
            }finally{
                ref.wait_me('#table-asset-types', 'hide');
            }

        },
        add_edit_asset_type: async function(){

            let ref = this;
            let jq = ref.jq();
            let url=ref.apiUrl('api/v1/client/ajax/add_edit_asset_type');

            let f=ref.form.manage_asset;

            try {

                ref.wait_me('#manage-asset-modal-wrapper');
                let res = await jq.post(url, f);

                ref.get_asset_types();
                ref.reset_manage_asset_form();
                ref.alert(res.msg);

            }catch(error){
                this.alert(ref.err_msg(error), 'error');
            }finally{
                ref.wait_me('#manage-asset-modal-wrapper', 'hide');
            }

        },
        edit_asset_type: function (item){

            let f=this.form.manage_asset;
            f.id=item.id;
            f.name=item.name;
            
        },
        delete_asset_type: async function (item) {

            const swalWithBootstrapButtons = Swal.mixin({
                customClass: {
                    confirmButton: 'btn btn-success',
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
                    confirmButton: 'btn btn-success ml-3',
                    cancelButton: 'btn btn-danger'
                },
            }).then((result) => {
                if (result.isConfirmed) {
                    this.confirmed_delete_asset_type(item)
                }
            })
        },
        confirmed_delete_asset_type: async function (item){

            let ref = this;
            let jq = ref.jq();
            let url=ref.apiUrl("api/v1/client/ajax/delete_asset_type");

            try {
                let res = await jq.post(url, { id: item.id });
                ref.alert(res.msg);
                this.get_asset_types();
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            }

        },
        reset_asset_allocation_form: function(){

            let f=this.form.asset_allocation;
            f.id=null;
            f.company_id=null;
            f.emp_id=null;
            f.asset_type_id=null;
            f.description='';
            f.amount='';

        },
        show_asset_allocation_form: function(){
            let ref=this;
            ref.reset_asset_allocation_form();
            ref.$refs.modal_allocate_asset.show();
        },
        add_edit_asset_allocation: async function(){

            let ref = this;
            let jq = ref.jq();
            let url=ref.apiUrl('api/v1/client/ajax/add_edit_emp_asset_allocation');

            let f=ref.form.asset_allocation;

            try {

                ref.wait_me('#allocate-asset-modal-wrapper');
                let res = await jq.post(url, f);

                ref.$refs.modal_allocate_asset.hide();

                ref.get_allocated_assets();
                ref.reset_asset_allocation_form();
                ref.alert(res.msg);

            }catch(error){
                this.alert(ref.err_msg(error), 'error');
            }finally{
                ref.wait_me('#allocate-asset-modal-wrapper', 'hide');
            }

        }
    }
}
</script>

<style>
.ow {
  overflow-wrap: break-word;
  word-wrap: break-word;
  hyphens: auto;
}

.emp-detail-link{
    font-size: 12px;
}

.emp-detail-link:hover{
    color: blueviolet;
}
::placeholder, .box-shadow-unset , .vue-treeselect__placeholder{
    color: #2E4365!important;
}

table{
    background: #ffffff;
    border-radius: 10px;
}
</style>