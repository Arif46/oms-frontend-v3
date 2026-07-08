<template>
<section class="region-list">
    <main-layout>
        <div class="col-md-12 breadcrumb-wrapper mb-3">
            <span class="text-secondary text-bold-600">CMR<i class='bx bxs-right-arrow-alt'></i></span>
            <span class="text-primary"><router-link to="/crm/lead/list">Leads</router-link><i class='bx bxs-right-arrow-alt'></i></span>
            <span class="text-dark">Import Leads</span>
        </div>

        <div class="row" v-if="this.editItem">
            <div class="col-md-6"></div>
            <div class="col-md-6">
                <sidebar-form
                    :show_sidebar="show_modal_form"
                    v-on:toggle-sidebar="toggle_modal_form()"
                    title="Edit Student"
                    >
                    <div class="mb-1">
                        <h5 class="">
                            <span class="align-middle">Edit Student</span>
                        </h5>
                    </div>
                    <div class="flex-grow-1 wait_me_edit_form">
                        <div class="row">
                            <div class="col-12">
                                <div class="form-group">
                                    <label for="student_id"><b>Student ID</b> <span class="text-danger">*</span></label>
                                    <input type="text" v-model="editItem.student_id" class="form-control" id="student_id" placeholder="Enter student ID">
                                </div>
                            </div>

                            <!-- <div class="col-12">
                                <div class="form-group">
                                    <label for="intake_id">Intake <span class="text-danger">*</span></label>
                                    <treeselect v-model="editItem.intake_id" :options="intakeList" placeholder="Select Intake" id="intake_id" autocomplete="off"/>
                                </div>
                            </div> -->

                            <div class="col-12">
                                <button type="button" class="btn btn-success mr-1" @click.prevent="updateFormData()">Update</button>
                            </div>
                        </div>
                    </div>
                </sidebar-form>
            </div>
        </div>

        <div class="content-body font-size-14">
                <!-- Dropzone section start -->
            <section id="dropzone-examples">

                <div class="row">
                    <div class="col-12">
                        <div class="card" v-show="!excelFileImported">
                            <div class="card-header">
                                <h4 class="card-title">Import Leads Through EXCEL File Upload</h4>
                            </div>
                            <div class="card-body">
                                <div class="row">

                                    <div class="col-6 guideline_div">
                                        <div class="row">
                                            <div class="card">
                                                <div class="card-body">
                                                    <h4 class="card-title m-0">Guidelines:</h4>
                                                </div>
                                                <div class="card-body">
                                                    <p class="card-text">1.<a :href="apiUrl('static/lead_upload_file_sample.xlsx')"> Click here to download the sample excel file</a>.</p>
                                                    <p class="card-text">2. Please don't remove the header section in the excel.</p>
                                                    <p class="card-text">3. The example data is dummy for your understanding. This is just to guide you how to fill up the form. Please remove that example data.</p>
                                                    <p class="card-text">4. Fill up the file</p>
                                                    <p class="card-text">5. Reupload the completed file</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div class="col-6 dropzone-section">
                                        <button @click="clearDropzone()" id="clear-dropzone" class="btn btn-outline-primary mb-1">
                                            <i data-feather="trash" class="mr-25"></i>
                                            <span class="align-middle">Clear Dropzone</span>
                                        </button>
                                        <vue-dropzone
                                            ref="employee_attendance_upload_dropzone"
                                            class="dropzone dropzone-area"
                                            id="dpz-remove-all-thumb"
                                            @vdropzone-success="vsuccess"
                                            @vdropzone-error="verror"
                                            :uploadMultiple=false
                                            :duplicateCheck=false
                                            :useCustomSlot=true
                                            :options="dropzone_configs"
                                            v-on:vdropzone-sending="sendingEvent"
                                            >
                                            <div class="dropzone-custom-content">
                                                <h1 class="dropzone-custom-title text-primary">Click to upload.</h1>
                                                <h2 class="dropzone-custom-title text-primary">Maximum 2000 rows</h2>
                                            </div>
                                        </vue-dropzone>
                                    </div>

                                </div>

                            </div>
                        </div>
                        <div class="card wait_me_to_process" v-show="excelFileImported">
                            <!-- <div class="card-header">
                                <h4 class="card-title">Email already exist</h4>
                            </div> -->
                            <div class="card-body">
                                <!-- <div v-for="(item, index) in importedList" :key="index">
                                    <p><span class="badge badge-dark" v-if="item.duplicate_item == 1">{{ item.email }}</span></p>
                                </div> -->
                                <div class="row">
                                    <div class="col-md-12 text-right">
                                        <span class="mr-1" v-if="duplicateEmailLineNumbers.length">Already Exist Email Line Numbers: {{ duplicateEmailLineNumbers }}</span>
                                        <span class="mr-1" v-if="blankCompanyNameLineNumbers.length">Blank Company Name Line Numbers: {{ blankCompanyNameLineNumbers }}</span>
                                        <!-- <span class="mr-1" v-if="blankFirstNameLineNumbers.length">Blank First Name Line Numbers: {{ blankFirstNameLineNumbers }}</span> -->
                                        <span class="mr-1" v-if="blankEmailLineNumbers.length">Blank Email Line Numbers: {{ blankEmailLineNumbers }}</span>
                                        <button @click="remove_and_re_upload()" class="btn btn-danger btn-sm btn-sm-custom mb-3  mr-3">Remove All Data</button>

                                        <button @click="processToUploadData(importedList)" class="btn btn-primary btn-sm btn-sm-custom mb-3 pull-right">Process To Upload Data</button>
                                    </div>
                                </div>

                                <div class="table-responsive">
                                    <table class="table table-hover" id="uni_agent_multiple_student_upload">
                                        <thead class="table-light">
                                            <tr>
                                                <th>#</th>
                                                <th>Company Name</th>
                                                <!-- <th>First Name</th>
                                                <th>Last Name</th> -->
                                                <th>Email</th>
                                                <th>Phone</th>
                                                <th>Company Type</th>
                                                <th>Action</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr v-for="(item, index) in importedList" :key="index">
                                                <td v-html="index + 1"></td>
                                                <td>
                                                    <span v-html="item.company_name"></span>
                                                </td>
                                                <!-- <td>
                                                    <span v-html="item.first_name"></span>
                                                </td>
                                                <td>
                                                    <span v-html="item.last_name"></span>
                                                </td> -->
                                                <td :class="!item.email ? 'bg-danger' : 'bg-success'">
                                                    <span v-html="item.email"></span>
                                                    <i v-if="item.duplicate_email == 1" class="fa fa-exclamation-triangle text-warning" v-tooltip="'Duplicate email'"></i>
                                                </td>
                                                <td>
                                                    <span v-html="item.phone"></span>
                                                </td>
                                                <td>
                                                    <span v-html="item.company_type"></span>
                                                </td>
                                                <td>
                                                    <!-- <button @click="editData(item)" class="btn btn-outline-info btn-sm mr-1">
                                                        <i v-tooltip="'Edit'" class="fa fa-pencil" aria-hidden="true"></i>
                                                    </button> -->
                                                    <button @click="deleteItem(index)" class="btn btn-outline-danger btn-sm">
                                                        <i v-tooltip="'Delete'" class="fa fa-trash" aria-hidden="true"></i>
                                                    </button>
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                    <!-- <button @click="processToUploadData(importedList)" class="btn btn-success mb-2 pull-right">Process To Upload Data</button> -->
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </section>
        </div>
    </main-layout>
</section>
</template>

<script>

import vue2Dropzone from 'vue2-dropzone'
import 'vue2-dropzone/dist/vue2Dropzone.min.css'
import MainLayout from '../../Partials/MainLayout.vue';
// import swal from 'bootstrap-sweetalert';
import SidebarForm from '../../SidebarForm';
// import flatPickr from 'vue-flatpickr-component';
import Treeselect from '@riophae/vue-treeselect';
import Swal from 'sweetalert2';
// import moment from 'moment';

export default{
    name: 'ImportEmployeeAttendance',
    metaInfo: {
        titleTemplate: '%s | Import Employee Attendance'
    },
    components:{
        MainLayout,
        vueDropzone: vue2Dropzone,
        SidebarForm,
        // flatPickr,
        Treeselect
    },
    data:()=>{
        return {
            blankCompanyNameLineNumbers: [],
            blankFirstNameLineNumbers: [],
            blankEmailLineNumbers: [],
            duplicateEmailLineNumbers: [],
            saveData: true,
            excelFileImported: false,
            success: false,
            importedList: [],
            dropzone_configs: {},
            show_modal_form: false,
            editItem: {},
            configs: {
                flatpickr: {
                    dateFormat: 'd M Y',
                    maxDate: new Date()
                },
                flatpickr2: {
                    dateFormat: 'd M Y',
                    mode: "range"
                }
            },
            colSpanCount: 0,
            colSpanEmployeeCode: '',
        };
    },
    created () {
        this.setup_urls();
        this.dropzoneOptions()
    },
    methods:{
        sendingEvent (file, xhr, formData) {
            // formData.append('intake_id', this.hash_id(this.$route.params.intake_id, false)[0]);
        },
        dropzoneOptions: function () {
            var ref = this;
            ref.dropzone_configs = {
                url: ref.apiUrl('api/v1/client/ajax/lead_excel_file_import'),
                thumbnailWidth: 200,
                addRemoveLinks: true,
                multipleUpload: false,
                maxFiles: 1,
                acceptedFiles: '.xls,.xlsx',
                headers: this.fileHeaders
            }
        },
        vsuccess: function (file, response) {
            // swal(response.msg, "", "success")
            this.duplicateEmailLineNumbers = []
            this.blankCompanyNameLineNumbers = []
            this.blankFirstNameLineNumbers = []
            this.duplicateEmailLineNumbers = []
            this.importedList = response.data.imported_list.map((item, index) => {
                if (!item.email) {
                    this.blankEmailLineNumbers.push(index+1)
                }
                if (!item.company_name) {
                    this.blankCompanyNameLineNumbers.push(index+1)
                }
                if (!item.first_name) {
                    this.blankFirstNameLineNumbers.push(index+1)
                }
                if (item.duplicate_email) {
                    this.duplicateEmailLineNumbers.push(index+1)
                }
                const mapData = {
                    index: index
                }
                return Object.assign({}, item, mapData)
            });
            // console.log('importedList', this.importedList)
            this.$refs.employee_attendance_upload_dropzone.removeAllFiles();
            this.excelFileImported = true;
        },
        verror: function (file, response) {
            // swal(response.msg, "", "danger")
            this.alert(response.msg, 'error')
        },
        clearDropzone: function () {
            this.$refs.employee_attendance_upload_dropzone.removeAllFiles();
        },
        deleteItem: function (index) {
            this.swalPopup.fire({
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
                    this.importedList.splice(index, 1)
                }
            })
        },
        toggle_modal_form: function(){
            this.show_modal_form = !this.show_modal_form;
        },
        editData: function (item) {
            // console.log(item);
            this.editItem = JSON.parse(JSON.stringify(item))
            // this.editItem.dob = moment(this.editItem.dob).format("DD MMM YYYY");
            this.show_modal_form = !this.show_modal_form;
        },
        updateFormData: async function () {
            var ref=this;
            var jq=ref.jq();

            try{
                ref.wait_me('.wait_me_to_process');
                var res = await jq.get(ref.apiUrl('api/v1/uclan/ajax/agent_student_duplicate_check'), this.editItem);

                const importedListCopy = this.importedList.map(item => item.index === this.editItem.index ? {...this.importedList, ...this.editItem} : item );
                this.importedList = importedListCopy

                const objIndex = this.importedList.findIndex((item => item.index === this.editItem.index))

                this.importedList[objIndex].duplicate_student_id = res.data.duplicate_student_id
                this.importedList[objIndex].match_agent_banner_code = res.data.match_agent_banner_code
                this.importedList[objIndex].agent_company_name = res.data.agent_company_name
                this.importedList[objIndex].nationality = res.data.nationality
                this.importedList[objIndex].course_level = res.data.course_level
                this.importedList[objIndex].domicile = res.data.domicile

                this.show_modal_form = !this.show_modal_form;
                Swal.fire({
                    position: 'top-center',
                    icon: 'success',
                    title: 'Data updated successfully!',
                    showConfirmButton: false,
                    timer: 1500
                });

                ref.check_duplicate_exists();

            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
            }
            finally {
                ref.wait_me('.wait_me_to_process', 'hide');
            }
        },
        processToUploadData: async function (importedList) {

            var ref=this;
            var jq=ref.jq();

            /* 
            const duplicateItem = importedList.find(item => item.duplicate_email == 1)

            if (duplicateItem) {
                ref.alert('Please remove duplicate email before process to upload', 'error');
                return;
            }
            */

            try{
                const params = {
                    importedList: importedList
                }
                ref.wait_me('.wait_me_to_process');
                var res = await jq.post(ref.apiUrl('api/v1/client/ajax/process_imported_lead_data'), params);
                ref.alert(res.msg);
                this.$router.push('/crm/lead/list')

            } catch (err) {
                ref.alert(ref.err_msg(err), 'error');
            }
            finally {
                ref.wait_me('.wait_me_to_process', 'hide');
            }
        },
        remove_and_re_upload: function(){

            const swalWithBootstrapButtons = Swal.mixin({
                customClass: {
                confirmButton: 'btn btn-success',
                cancelButton: 'btn btn-danger'
                },
                buttonsStyling: false
            })

            swalWithBootstrapButtons.fire({
                title: 're you sure you want to remove the data?',
                // text: "Press Yes to Confirm or Cancel",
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
                    this.excelFileImported = false;
                }
            })

        },
    },
    mounted: async function(){
    }
}
</script>

<style>
    /* @import '../../../static/vuexy/app-assets/vendors/css/file-uploaders/dropzone.min.css';
    @import '../../../static/vuexy/app-assets/css/plugins/forms/form-file-uploader.css'; */

    #uni_agent_multiple_student_upload tr td{
        margin: 0;
        padding: 5px 0px;
        text-align: center;
    }
    #uni_agent_multiple_student_upload tr th{
        margin: 0;
        text-align: center;
        padding: 10px 5px;
    }
    /* .guideline_div {
        border: 2px dashed rgb(4, 126, 175) !important;
    } */
    /* .dropzone-area {
        height: 300px;
    } */
</style>
