<template>
    <main-layout>
        <div class="breadcrumb-wrapper mb-3">
            <span class="text-secondary text-bold-600">Settings <i class="bx bx-chevron-right"></i></span>
            <!-- <span class="text-secondary">Organization <i class='bx bx-chevron-right'></i></span>
            <span class="text-primary">
                <router-link to="/hr/recruitments/jobs">Job Vacancy</router-link>
                <i class='bx bx-chevron-right'></i>
            </span> -->
            <span class="text-secondary text-bold-600">Company<i class='bx bxs-right-arrow-alt'></i></span>
            <span class="text-dark">Profile</span>
        </div>

        <div class="card">
            <div class="card-header border-bottom px-3 py-2">
                <span class="card-title text-gradient text-bold-800 font-size-16">Company</span>
            </div>

            <div class="card-body p-2 px-3">
                <div class="row">
                    <div class="col-2 border-right">
                        <div class="profile_pic">
                            <img :src="cn(companyInfo, 'logo_url')" alt="Avatar Image" class="" />
                            <i class="fa fa-camera" @click="toggleUploadButton"></i>
                        </div>
                        <crop-image-upload field="avatar" @crop-success="cropSuccess"
                            @crop-upload-success="cropUploadSuccess" @crop-upload-fail="cropUploadFail"
                            v-model="showUploadComponent" :width="200" :height="200" :url="photoUploadUrl"
                            :headers="headers" langType="en" img-format="png">
                        </crop-image-upload>
                    </div>

                    <div class="col">
                        <div class="row">
                            <div class="col-md-6">
                                <span class="font-size-16 text-bold-700 text-dark ">Basic Information</span>
                            </div>
                            <div class="col text-right" v-if="!editOption">
                                <button class="btn btn-sm btn-sm-custom btn-label-secondary" v-on:click="show_org_edit_form(true)">
                                    Edit
                                </button>
                            </div>

                            <div v-else class="col text-right">
                                <button class="btn btn-sm btn-sm-custom btn-light me-3" v-on:click="show_org_edit_form(false)">
                                    Back
                                </button>
                                <button class="btn btn-sm btn-sm-custom btn-label-secondary" v-on:click="update_company_info()">
                                    Save
                                </button>
                            </div>
                            
                        </div>

                        <hr class="mt-2"/>

                        <div class="row" v-if="!editOption">
                            <div class="col-md-6 form-group mb-1">
                                <span class="fw-semibold">Company Name: </span>
                                <span v-html="cn(org_info, 'company_name', null)"></span>
                            </div>
                            <div class="col-md-6 form-group mb-1">
                                <span class="fw-semibold">Company Type: </span>
                                <span v-html="cn(org_info, 'company_type.name', null)"></span>
                            </div>
                            <div class="col-md-6 form-group">
                                <span class="fw-semibold">Company Size: </span>
                                <span v-html="cn(org_info, 'company_size.name', null)"></span>
                            </div>
                            <div class="col-md-6 form-group">
                                <span class="fw-semibold">Admin User: </span>
                                <span v-html="cn(org_info, 'admin_user.name', null)"></span>
                            </div>
                            <div class="col-md-6 form-group">
                                <span class="fw-semibold">Employee Attendance Access Points: </span>
                                <span v-for="(entry_points, entryIndex) in org_info.attendance_entry_points" :key="entryIndex">
                                    <span class="badge rounded-pill bg-label-secondary mr-1" v-html="entry_points.name"></span>
                                </span>
                            </div>
                        </div>

                        <div class="row" v-else>
                            <div class="col-md-3 form-group mb-1">
                                <label class="mb-0 form-label">Company Type</label>

                                <treeselect :options="map_treeselect(list.company_types)"
                                    placeholder="Select Company Type" v-model="form.org.company_type_id" />
                            </div>
                            <div class="col-md-3 form-group mb-1">
                                <label class="mb-0 form-label">Company Name</label>
                                <input type="text" class="form-control form-control-sm"
                                    v-model="form.org.company_name" />
                            </div>

                            <div class="col-md-3 form-group">
                                <label class="mb-0 form-label">Company Size</label>
                                <treeselect :options="map_treeselect(list.company_sizes)"
                                    placeholder="Select Company Type" v-model="form.org.company_size_id" />
                            </div>
                            <div class="col-md-3 form-group">
                                <label class="mb-0 form-label">Admin User</label>
                                <treeselect :options="map_treeselect(list.company_users)"
                                    placeholder="Select Company Type" v-model="form.org.admin_user_id" />
                            </div>
                            <div class="col-md-3 form-group">
                                <label class="mb-0 form-label">Employee Attendance Access Points</label>
                                <treeselect multiple v-model="form.org.attendace_entry_point_ids" :options="attendanceEntryPointList"
                                    placeholder="Select Attendance Access Points" />
                            </div>
                            <div class="col-md-6 form-group">
                                <label for="mb-0 form-label">Google Review Link (Optional)</label>
                                <input
                                    type="text"
                                    class="form-control form-control-sm"
                                    placeholder="Type google review link here..."
                                    v-model="form.org.google_review_link"
                                />
                            </div>
                        </div>
                        <hr class="mt-2" />
                        <div class="row">
                            <div class="col-md-6">
                                <span class="card-title text-gradient text-bold-800">Sender Emails List</span>
                            </div>
                            <div class="col-md-6 text-right">
                                <button class="btn btn-label-secondary btn-sm btn-sm-custom mb-1" @click="addSenderEmailAddOrUpdateModal()" v-b-toggle.sidebar-backdrop>
                                <i class="fa fa-plus"></i>
                                Add New
                                </button>
                            </div>
                            <div class="text-nowrap wait_me_list_data">
                            <table class="table">
                                <thead class="table-light ">
                                <tr>
                                    <th>SL.</th>
                                    <th>Sender Name</th>
                                    <th>Sender Email</th>
                                    <th class="text-center">Verfied Status</th>
                                    <th class="text-center">Primary</th>
                                    <th class="text-center">Actions</th>
                                </tr>
                                </thead>
                                <tbody class="table-border-bottom-0 d-font-size" v-if="list.senderEmails && list.senderEmails.length > 0">
                                <tr v-for="(item, index) in list.senderEmails" :key="index">
                                    <td>{{ index + 1 }}</td>
                                    <td>{{ item.name }}</td>
                                    <td><span v-html="item.email"></span></td>
                                    <td class="text-center">
                                        <span class="badge rounded-pill bg-label-secondary" v-if="item.status == 'verified'">Verfied</span>
                                        <span class="badge rounded-pill bg-label-warning" v-else-if="item.status == 'pending'">Pending</span>
                                        <button class="btn btn-outline-danger btn-sm" v-else @click="verifiedSenderEmail(item)">Click to Verify</button>
                                    </td>
                                    <td class="text-center">
                                    <b-form-checkbox v-model="item.is_primary" v-on:change="updatePrimaryStatus(item)"
                                        :id="'switch-'+item.id" class="custom-control-success" name="check-button" switch />
                                    </td>
                                    <td class="text-center">
                                        <div class="icon-hover" v-on:click="editData(item)" v-b-toggle.sidebar-backdrop>
                                            <i class="fa fa-edit text-info"></i>
                                        </div>
                                        <div class="icon-hover" v-on:click="deleteData(item)">
                                            <i class="fa fa-trash-o text-danger"></i>
                                        </div>
                                    </td>
                                </tr>
                                </tbody>
                                <tbody v-else class="table-border-bottom-0">
                                <tr>
                                    <th colspan="6" class="text-center">
                                    <span v-if="list.senderEmails === null">Processing...</span>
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

                        <hr>

                        <div>
                            <span class="card-title text-gradient text-bold-800">Other Settings</span>
                            <div class="mt-2">
                                <strong class="mr-1 hand" v-on:click="toggle_2fA()">Two-Factor Authentication</strong>
                                <b-form-checkbox class="d-inline custom-control-success" v-model="form.two_factor_auth.active" v-on:change="confirm_update_2fa_auth()"
                                 name="check-button" switch />
                            </div>
                        </div>

                    </div>
                    <!-- <div class="col-5">

                        <div class="row">
                            <div class="col">
                                <span>Offices</span>
                            </div>
                            <div class="col text-right">
                                <button class="btn btn-sm btn-light">Add New</button>
                            </div>
                        </div>

                        <div class="row">
                            <table class="table table-sm mt-2">
                                <thead>
                                    <tr>
                                        <th>#</th>
                                        <th>Name</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>

                                </tbody>
                            </table>
                        </div>
                    </div> -->



                </div>
            </div>
        </div>

        <sidebar-modal ref="senderEmailAddOrUpdateModal" :title="senderEmail.id ? 'Update Sender Email' : 'Add New Sender Email'" :width="'500px'" >
            <div class="p-3 wait_me border-top">
                <div class="row">
                    <div class="col-md-6 form-group">
                        <label class="form-label" for="name">Sender Name <span class="text-danger">*</span></label>
                        <input type="text" v-model="senderEmail.name" placeholder="Enter Sender Name" id="name"
                        class="form-control" />
                    </div>
                    <div class="col-md-6 form-group">
                        <label class="form-label" for="email">Sender Email <span class="text-danger">*</span></label>
                        <input type="text" v-model="senderEmail.email" placeholder="Enter Sender Email" id="email"
                        class="form-control" />
                    </div>
                </div>
                <div class="row mt-1">
                    <div class="col text-right">
                    <button type="button" class="btn btn-primary btn-sm btn-sm-custom waves-effect waves-float waves-light"
                        v-if="senderEmail.id" v-on:click="updatedData()">Update</button>
                    <button type="button" class="btn btn-primary btn-sm btn-sm-custom waves-effect waves-float waves-light" v-else
                        v-on:click="storeData()">Save</button>
                    </div>
                </div>

            </div>
        </sidebar-modal>
    </main-layout>
</template>

<script>
import MainLayout from "../../Partials/MainLayout.vue";
import VueUploadAvatar from "../../Partials/VueUploadAvatar.vue";
import Treeselect from "@riophae/vue-treeselect";
import CropImageUpload from "vue-image-crop-upload/upload-2.vue";
import Swal from 'sweetalert2'
import { BFormCheckbox } from 'bootstrap-vue'
import SidebarModal from '../../SidebarModal.vue';

export default {
    name: "CompanyProfile",
    components: {
        MainLayout,
        VueUploadAvatar,
        Treeselect,
        CropImageUpload,
        BFormCheckbox,
        SidebarModal
    },
    data() {
        return {
            showUploadComponent: false,
            org_info: {},
            flag: {
                show_org_edit_form: false,
            },
            form: {
                org: {
                    name: "",
                    company_type_id: null,
                    company_size_id: null,
                    admin_user_id: null,
                    attendace_entry_point_ids: null,
                    google_review_link: ''
                },
                two_factor_auth:{
                    active: false
                }
            },
            list: {
                company_types: [],
                company_sizes: [],
                company_users: [],
                senderEmails: null,
            },
            info: {
                company_logo_url: null,
            },
            editOption: false,
            attendanceEntryPointList: [
                { id: 100, label: "Computer" },
                { id: 200, label: "Mobile" },
                { id: 300, label: "Tablet" },
            ],
            senderEditItem: '',
            senderEmail: {
                id: '',
                name: '',
                email: '',
            }
        };
    },
    computed: {
        treeselect_company_types: function () {
            return this.list.company_types.map((row) => {
                return {
                    id: row.id,
                    label: row.name,
                };
            });
        },
        photoUploadUrl: function () {
            return this.base_url + "/api/v1/client/ajax/upload_company_logo";
        },
        headers: function () {
            var headers = {
                Authorization: "Bearer " + this.api_token,
                "Access-Control-Allow-Origin": "*",
                "App-Url": this.base_url ? this.base_url : "#",
                // 'EmployeeId': this.jobApplicantInfo ? this.jobApplicantInfo.id : '',
            };
            return headers;
        },
        companyInfo: function () {
            return this.$store.state.site.company
        }
    },
    methods: {
        toggleUploadButton() {
            this.showUploadComponent = !this.showUploadComponent;
        },
        cropSuccess(imgDataUrl, field) {
            console.log("-------- crop success --------");
            this.imgDataUrl = imgDataUrl;
            console.log("field: " + field);
        },
        cropUploadSuccess(jsonData, field) {
            console.log("-------- upload success --------");
            if (jsonData.data.success) {
                this.toggleUploadButton();
                this.init_data();
            }
            console.log("field: " + field);
        },
        cropUploadFail(status, field) {
            console.log("-------- upload fail --------");
            console.log(status);
            console.log("field: " + field);
        },
        init_data: async function () {
            let ref = this;
            let url = ref.apiUrl("api/v1/client/ajax/org_settings_init_data");
            let jq = ref.jq();

            ref.wait_me(".org-basic-info");

            try {
                let res = await jq.get(url);
                ref.org_info = res.data.org_info;
                if (ref.org_info.attendance_entry_points.length) {
                    ref.org_info.attendance_entry_points.map(item => {
                        const entryPointObj = this.attendanceEntryPointList.find(data => data.id === item.entry_point_id)
                        item.name = entryPointObj ? entryPointObj.label : ''
                        return Object.assign(item)
                    })
                }

                console.log('ref.org_info', ref.org_info);

                ref.list.company_types = res.data.company_types;
                ref.list.company_sizes = res.data.company_sizes;
                ref.list.company_users = res.data.company_users;
                this.getAuthUserInfo();

                if(ref.org_info.two_factor_auth){
                    ref.form.two_factor_auth.active=true;
                }else ref.form.two_factor_auth.active=false;

            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            } finally {
                ref.wait_me(".org-basic-info", "hide");
            }
        },
        getSenderEmailList: async function () {
            let ref = this;
            let url = ref.apiUrl("api/v1/client/ajax/get_sender_email_list");
            let jq = ref.jq();

            try {
                let res = await jq.get(url);
                ref.list.senderEmails = res.data.senderEmails;
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            }
        },
        show_org_edit_form: function (show = false) {
            let ref = this;
            ref.editOption = show;

            if (!ref.editOption) {
                ref.reset_org_edit_form(false);
            } else {
                ref.reset_org_edit_form(true);
            }
        },
        reset_org_edit_form: function (reset = true) {
            let ref = this;
            let form = ref.form.org;

            if (reset) {
                let org = ref.org_info;

                form.company_name = org.company_name;
                form.company_type_id = org.company_type_id;
                form.company_size_id = org.company_size_id;
                form.admin_user_id = org.admin_user_id;
                form.attendace_entry_point_ids = org.attendace_entry_point_ids;
                form.google_review_link=org.google_review_link;

            } else {

                form.company_name = "";
                form.company_type_id = null;
                form.company_size_id = null;
                form.admin_user_id = null;
                form.attendace_entry_point_ids = null;
                form.google_review_link='';
                
            }

        },
        update_company_info: async function () {
            let ref = this;
            let jq = ref.jq();
            let url = ref.apiUrl("api/v1/client/ajax/update_company_info");

            ref.wait_me(".org-info-form");

            try {
                let res = await jq.post(url, ref.form.org);
                ref.alert(res.msg);
                ref.show_org_edit_form(false);
                ref.init_data();
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            } finally {
                ref.wait_me(".org-info-form", "hide");
            }
        },
        upload_company_logo: function (form_data) {
            var ref = this;

            var jq = ref.jq();
            var url = ref.apiUrl("api/v1/client/ajax/upload_company_logo");

            ref.wait_me(".company-logo-uploader");

            jq.ajax({
                url: url,
                data: form_data,
                processData: false,
                contentType: false,
                type: "POST",
                success: (res) => {
                    ref.info.company_logo_url = res.data.image_url;
                    ref.alert(res.msg);
                    // console.log('ref.form.email_settings.image_url', ref.form.email_settings.image_url);
                },
            })
                .fail((err) => ref.alert(ref.err_msg(err), "error"))
                .always(() => ref.wait_me(".company-logo-uploader", "hide"));
        },
        resetDeparment() {
            this.senderEmail = {
                name: '',
                email: '',
            }
        },
        hideAddOrUpdateModal() {
            this.resetDeparment()
            this.$refs.senderEmailAddOrUpdateModal.hideSidebar()
        },
        addSenderEmailAddOrUpdateModal() {
            this.resetDeparment()
        },
        editData(item) {
            this.addSenderEmailAddOrUpdateModal()
            this.senderEmail = JSON.parse(JSON.stringify(item))
        },
        storeData: async function () {

            let ref = this;
            let jq = ref.jq();

            try {
                let res = await jq.post(ref.apiUrl('api/v1/client/ajax/store_sender_email_data'), this.senderEmail);
                Swal.fire({
                    icon: 'success',
                    title: res.msg,
                    showConfirmButton: false,
                    timer: 1500
                })

                this.getSenderEmailList()
                this.hideAddOrUpdateModal()
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            }
        },
        updatedData: async function () {

            let ref = this;
            let jq = ref.jq();

            try {
                let res = await jq.post(ref.apiUrl('api/v1/client/ajax/update_sender_email_data'), this.senderEmail);
                Swal.fire({
                    icon: 'success',
                    title: res.msg,
                    showConfirmButton: false,
                    timer: 1500
                })
                this.getSenderEmailList()
                this.hideAddOrUpdateModal()
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            }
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
            let url = ref.apiUrl('api/v1/client/ajax/delete_sender_email_data_by_id');
            let jq = ref.jq();

            try {
                let res = await jq.post(url, { id: item.id });
                Swal.fire({
                    // position: 'top-end',
                    icon: 'success',
                    title: res.msg,
                    showConfirmButton: false,
                    timer: 1500
                })
                this.getSenderEmailList()
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            }
        },
        updatePrimaryStatus: async function (item) {
            const swalWithBootstrapButtons = Swal.mixin({
                customClass: {
                confirmButton: 'btn btn-success',
                cancelButton: 'btn btn-danger'
                },
                buttonsStyling: false
            })

            swalWithBootstrapButtons.fire({
                title: 'Prirmary Email',
                html: `Do you want to make <b>${item.email}</b> email as a primary email?`,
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
                    this.updatePrimaryStatusConfirmed(item)
                } else {
                    item.is_primary = !item.is_primary
                }
            })
        },
        updatePrimaryStatusConfirmed: async function (item) {
            let ref = this;
            let url = ref.apiUrl('api/v1/client/ajax/sender_email_data_make_primary_by_id');
            let jq = ref.jq();

            try {
                let res = await jq.post(url, { id: item.id });
                Swal.fire({
                    // position: 'top-end',
                    icon: 'success',
                    title: res.msg,
                    showConfirmButton: false,
                    timer: 1500
                })
                this.getSenderEmailList()
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            }
        },
        verifiedSenderEmail: async function (item) {
            const swalWithBootstrapButtons = Swal.mixin({
                customClass: {
                confirmButton: 'btn btn-success',
                cancelButton: 'btn btn-danger'
                },
                buttonsStyling: false
            })

            swalWithBootstrapButtons.fire({
                title: 'Verfy Email',
                html: `Are you sure to verify <b>${item.email}</b> for sender email?`,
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
                    this.verifiedSenderEmailConfirmed(item)
                }
            })
        },
        verifiedSenderEmailConfirmed: async function (item) {
            let ref = this;
            let jq = ref.jq();
            let url = ref.apiUrl("api/v1/client/ajax/verify_company_email_as_sender_email");

            try {
                ref.wait_me(".wait_me_list_data");
                let res = await jq.post(url, { id: item.id });
                ref.alert(res.msg);
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            } finally {
                ref.wait_me(".wait_me_list_data", 'hide');
            }
        },
        confirm_update_2fa_auth: async function () {

            let ref=this;

            const swalWithBootstrapButtons = Swal.mixin({
                customClass: {
                confirmButton: 'btn btn-success',
                cancelButton: 'btn btn-danger'
                },
                buttonsStyling: false
            })

            swalWithBootstrapButtons.fire({
                title: 'Two Factor Auth',
                html: `Do you want to update two factor autication for all user?`,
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
                    this.update_2fa_auth()
                } else {
                    ref.form.two_factor_auth.active=!ref.form.two_factor_auth.active
                }
            });

        },
        update_2fa_auth: async function () {

            let ref = this;
            let url = ref.apiUrl('api/v1/client/ajax/update_2fa_auth');
            let jq = ref.jq();
            let f=ref.form.two_factor_auth;

            try {

                let res = await jq.post(url, f);
                ref.alert(res.msg);


            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
                ref.form.two_factor_auth.active=!ref.form.two_factor_auth.active;
            }
            
        },
        toggle_2fA: function(){
            let ref=this;
            ref.form.two_factor_auth.active=!ref.form.two_factor_auth.active;
            ref.confirm_update_2fa_auth();
        }
    },
    mounted: function () {
        this.init_data();
        this.getSenderEmailList()
    },
    created: function () {
        this.setup_urls();
    },
};
</script>

<style>
.profile_pic {
    position: relative;
    width: 130px;
    height: 130px;
    margin: 0 auto;
}

.profile_pic img {
    width: 130px;
    height: 130px;
    border: 2px solid #000000;
    border-radius: 100%;
}

.profile_pic i {
    position: absolute;
    border-radius: 50%;
    background: #e7e7e7;
    color: black;
    right: 10px;
    bottom: 0;
    padding: 6px;
    font-size: 14px;
    cursor: pointer;
    border: 1px solid silver;
}

.profile_pic i:hover {
    color: #ff7f00 !important;
    transition: all 1s cubic-bezier(0.19, 1, 0.22, 1) 0s;
    border: 1px solid #ff7f00;
}
.text-primary {
    color: #35c322!important;
}
</style>