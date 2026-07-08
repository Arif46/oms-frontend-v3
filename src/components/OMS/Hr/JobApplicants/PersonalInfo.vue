<template>
    <section>
        <form>
            <div class="row">
                <div class="col-md-4">
                    <ValidationProvider name="First Name" vid="first_name" rules="required">
                        <div class="form-group" slot-scope="{ valid, errors }">
                            <label class="form-label" for="basic-default-phone">First Name <span class="text-danger">*</span></label>
                            <input
                                type="text"
                                id="basic-default-phone"
                                class="form-control phone-mask"
                                placeholder="Enter First Name"
                                v-model="personal_info.first_name"
                                :state="errors[0] ? false : (valid ? true : null)"
                                :class="errors[0] ? 'validation-border' : ''"
                            />
                        </div>
                    </ValidationProvider>
                </div>
                <div class="col-md-4">
                    <ValidationProvider name="Last Name" :vid="'last_name'" rules="required">
                        <div class="form-group" slot-scope="{ valid, errors }">
                            <label class="form-label" for="basic-default-phone">Last Name <span class="text-danger">*</span></label>
                            <input
                                type="text"
                                id="basic-default-phone"
                                class="form-control phone-mask"
                                placeholder="Enter Last Name"
                                v-model="personal_info.last_name"
                                :state="errors[0] ? false : (valid ? true : null)"
                                :class="errors[0] ? 'validation-border' : ''"
                            />
                        </div>
                    </ValidationProvider>
                </div>
                <div class="col-md-4">
                    <ValidationProvider name="Email" :vid="'email'" rules="required|email">
                        <div class="form-group" slot-scope="{ valid, errors }">
                            <label class="form-label" for="basic-default-phone">Email <span class="text-danger">*</span></label>
                            <input
                                type="email"
                                id="basic-default-phone"
                                class="form-control phone-mask"
                                placeholder="Enter Your Email"
                                v-model="personal_info.email"
                                :state="errors[0] ? false : (valid ? true : null)"
                                :class="errors[0] ? 'validation-border' : ''"
                            />
                        </div>
                    </ValidationProvider>
                </div>
            </div>
            <div class="row">
                <div class="col-md-3">
                    <div class="row">
                        <div class="col d-flex">
                            <vue-country-code
                            style="height: 26px; margin-top: 23px;"
                            @onSelect="onSelect($event)"
                            :defaultCountry="personal_info.primary_phone_country_id ? personal_info.primary_phone_country_id : 50"
                            :disabledFetchingCountry="true">
                            </vue-country-code>
                            
                            <div class="width-100">
                                <ValidationProvider name="Primary Phone" vid="primary_phone" rules="required">
                                    <div class="form-group" slot-scope="{ valid, errors }">
                                        <label class="form-label" for="basic-default-phone">Primary Phone <span class="text-danger">*</span></label>
                                        <input
                                            type="text"
                                            id="basic-default-phone"
                                            class="form-control phone-mask"
                                            placeholder="Enter Primary Phone"
                                            v-model="personal_info.primary_phone"
                                            :state="errors[0] ? false : (valid ? true : null)"
                                            :class="errors[0] ? 'validation-border' : ''"
                                        />
                                    </div>
                                </ValidationProvider>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="col-md-3">
                    <div class="row">
                        <div class="col d-flex">
                            <vue-country-code
                            style="height: 26px; margin-top: 23px;"
                            @onSelect="onSelectSecondary"
                            :defaultCountry="personal_info.secondary_phone_country_id ? personal_info.secondary_phone_country_id : 'BD'"
                            :disabledFetchingCountry="true">
                            </vue-country-code>
                            
                            <div class="width-100">
                                <ValidationProvider name="Secondary Phone" vid="secondary_phone" rules="required">
                                <div class="form-group" slot-scope="{ valid, errors }">
                                    <label class="form-label" for="basic-default-phone">
                                        Secondary Phone
                                    </label>
                                    <input
                                        type="text"
                                        id="basic-default-phone"
                                        class="form-control phone-mask"
                                        placeholder="Enter Secondary Phone"
                                        v-model="personal_info.secondary_phone"
                                        :state="errors[0] ? false : (valid ? true : null)"
                                        :class="errors[0] ? 'validation-border' : ''"
                                    />
                                </div>
                            </ValidationProvider>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="col-md-3">
                    <label class="form-label" for="basic-default-phone">Date Of Birth <span class="text-danger">*</span></label>
                    <div class="form-row">
                        
                        <div class="col-md-3">
                            <ValidationProvider name="Day" vid="day" rules="required|min_value:1|max_value:31">
                                <div class="form-group" slot-scope="{ valid, errors }">
                                    <input
                                        type="text"
                                        id="basic-default-phone"
                                        class="form-control phone-mask"
                                        placeholder="Day"
                                        v-model="personal_info.day"
                                        :state="errors[0] ? false : (valid ? true : null)"
                                        :class="errors[0] ? 'validation-border' : ''"
                                    />
                                </div>
                            </ValidationProvider>
                        </div>
                        <div class="col-md-5 form-group">
                            <treeselect
                                :options="months"
                                placeholder="Month"
                                v-model="personal_info.month_value"
                            />
                            <!-- <input type="month" v-model="personal_info.month_value"> -->
                        </div>
                        <div class="col-md-4">
                            <!-- <ValidationProvider name="Year" vid="year" rules="required|max_value:2022">
                                <div class="form-group" slot-scope="{ valid, errors }">
                                    <input
                                        type="text"
                                        id="basic-default-phone"
                                        class="form-control phone-mask"
                                        placeholder="Year"
                                        v-model="personal_info.year"
                                        :state="errors[0] ? false : (valid ? true : null)"
                                        :class="errors[0] ? 'validation-border' : ''"
                                    />
                                </div>
                            </ValidationProvider> -->
                            <treeselect
                                :options="list.years"
                                placeholder="Year"
                                v-model="personal_info.year"
                            />
                        </div>
                    </div>
                </div>
                <div class="col-md-3 form-group">
                    <label class="form-label" for="basic-default-fullname">Gender <span class="text-danger">*</span></label>
                    <treeselect
                        :options="gender"
                        placeholder="Select Gender"
                        v-model="personal_info.gender"
                    />
                </div>
            </div>
            <div class="row">
                <div class="col-md-3">
                    <ValidationProvider name="Religion" vid="religion" rules="required">
                        <div class="form-group" slot-scope="{ valid, errors }">
                            <label class="form-label" for="basic-default-phone">Religion <span class="text-danger">*</span></label>
                            <input
                                type="text"
                                id="basic-default-phone"
                                class="form-control phone-mask"
                                placeholder="Enter Your Religion"
                                v-model="personal_info.religion"
                                :state="errors[0] ? false : (valid ? true : null)"
                                :class="errors[0] ? 'validation-border' : ''"
                            />
                        </div>
                    </ValidationProvider>
                </div>
                <div class="col-md-3 form-group">
                    <label class="form-label">Nationality <span class="text-danger">*</span></label>
                    <treeselect
                        :options="countryDropdownList"
                        placeholder="Select Country"
                        v-model="personal_info.nationality_id"
                        :limit="3"
                    />
                </div>
                <div class="col-md-3">
                    <ValidationProvider name="NID" vid="nid" rules="required">
                        <div class="form-group" slot-scope="{ valid, errors }">
                            <label class="form-label" for="basic-default-phone">NID Number <span class="text-danger">*</span></label>
                            <input
                                type="text"
                                id="basic-default-phone"
                                class="form-control phone-mask"
                                placeholder="Enter Your NID Number"
                                v-model="personal_info.nid"
                                :state="errors[0] ? false : (valid ? true : null)"
                                oninput="this.value = this.value.replace(/[^0-9.]/g, '').replace(/(\..*?)\..*/g, '$1');"
                                :class="errors[0] ? 'validation-border' : ''"
                            />
                        </div>
                    </ValidationProvider>  
                </div>
                <div class="col-md-3 form-group">
                    <label class="form-label" for="basic-default-phone">Photo</label>

                    <my-upload field="avatar"
                        @crop-success="cropSuccess"
                        @crop-upload-success="cropUploadSuccess"
                        @crop-upload-fail="cropUploadFail"
                        v-model="showUploadComponent"
                        :width="200"
                        :height="200"
                        :url="photoUploadUrl"
                        :headers="headers"
                        langType="en"
                        img-format="png">
                    </my-upload>
                    <div @click="toggleUploadButton" class="choose-photo">
                        <p v-if="personal_info.avatar_id">Uploaded</p>
                        <p v-else>Choose Your Photo</p>
                    </div>
                    <i class="fa fa-camera" @click="toggleUploadButton"></i>
                </div>
            </div>
            <div class="row mt-3">
                <div class="col-md-12">
                    <div class="row">
                        <div class="col-md-11">
                            <h6 class="mb-1">Present Address <span class="text-danger">*</span></h6>
                        </div>
                        <div class="col-md-1 text-right">
                            <i class="fa fa-minus" v-if="present_expend" @click="expend('present hide')"></i>
                            <i class="fa fa-plus" v-else @click="expend('present')"></i>
                        </div>
                    </div>
                    <hr class="mt-0 mb-0">
                </div>
            </div>
            <div v-if="present_expend">
                <div class="row">
                    <div class="col-md-5">
                        <ValidationProvider name="Address" vid="address" rules="">
                            <div class="form-group" slot-scope="{ valid, errors }">
                                <label class="form-label" for="basic-default-phone">Present Address</label>
                                <textarea class="form-control" name="address" id="" rows="5" 
                                    style="height: 76px !important;"
                                    v-model="personal_info.present_address.address"
                                    placeholder="Enter Your Present Address">
                                    :class="errors[0] ? 'validation-border' : ''"
                                </textarea>
                            </div>
                        </ValidationProvider>
                    </div>
                    <div class="col-md-7">
                        <div class="row">
                            <div class="col-md-6">
                                <label class="form-label">Country <span class="text-danger">*</span></label>
                                <treeselect
                                    :options="countryDropdownList"
                                    placeholder="Select Country"
                                    v-model="personal_info.present_address.country_id"
                                />
                            </div>
                            <div class="col-md-6">
                                <label class="form-label">Division <span class="text-danger">*</span></label>
                                <treeselect
                                    :options="present_divisions"
                                    placeholder="Select Division"
                                    v-model="personal_info.present_address.state_id"
                                />
                            </div>
                        </div>
                        <div class="row">
                            <div class="col-md-4">
                                <label class="form-label">District <span class="text-danger">*</span></label>
                                <treeselect
                                    :options="present_districts"
                                    placeholder="Select District"
                                    v-model="personal_info.present_address.district_id"
                                    />
                                    <!-- @input="get_area_present(personal_info.present_address.district_id, 'input')" -->
                            </div>
                            <div class="col-md-4">
                                <label class="form-label">Area</label>
                                <treeselect
                                    :options="present_areas"
                                    placeholder="Select Area"
                                    v-model="personal_info.present_address.area_id"
                                />
                            </div>
                            <div class="col-md-4">
                                <ValidationProvider name="Postal Code" vid="postal_code" rules="required">
                                    <div class="form-group" slot-scope="{ valid, errors }">
                                        <label class="form-label" for="basic-default-phone">Postal Code <span class="text-danger">*</span></label>
                                        <input
                                            type="text"
                                            id="basic-default-phone"
                                            class="form-control phone-mask"
                                            placeholder="Enter Your Postal Code"
                                            v-model="personal_info.present_address.postal_code"
                                            :state="errors[0] ? false : (valid ? true : null)"
                                            :class="errors[0] ? 'validation-border' : ''"
                                        />
                                    </div>
                                </ValidationProvider>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="row mt-3">
                <div class="col-md-12">
                    <div class="row">
                        <div class="col-md-11 d-flex">
                            <h6 class="mb-1 mr-5">Permanent Address <span class="text-danger">*</span></h6>
                            <div style="margin-top: -4px;">
                                <input
                                class="form-check-input"
                                type="checkbox"
                                id="sameid"
                                @change="check_address($event)"
                                >
                                <label class="form-check-label ml-1" for="sameid">Same as present address</label>
                            </div>
                        </div>
                        <div class="col-md-1 text-right">
                            <i class="fa fa-minus" v-if="permanent_expend" @click="expend('permanent hide')"></i>
                            <i class="fa fa-plus" v-else @click="expend('permanent')"></i>
                        </div>
                    </div>
                    <hr class="mt-0 mb-0">
                </div>
            </div>
            <div v-if="permanent_expend">
                <div class="row">
                    <div class="col-md-5">
                        <ValidationProvider name="Permanent Address" vid="permanent_address" rules="">
                            <div class="form-group" slot-scope="{ valid, errors }">
                                <label class="form-label" for="basic-default-phone">Permanent Address</label>
                                <textarea class="form-control" name="address" id="" rows="5" 
                                    style="height: 76px !important;"
                                    v-model="personal_info.permanent_address.address"
                                    placeholder="Enter Your Permanent Address">
                                    :class="errors[0] ? 'validation-border' : ''"
                                </textarea>
                            </div>
                        </ValidationProvider>
                    </div>
                    <div class="col-md-7">
                        <div class="row">
                            <div class="col-md-6">
                                <label class="form-label">Country <span class="text-danger">*</span></label>
                                <treeselect
                                    :options="countryDropdownList"
                                    placeholder="Select Country"
                                    v-model="personal_info.permanent_address.country_id"
                                />
                            </div>
                            <div class="col-md-6">
                                <label class="form-label">Division <span class="text-danger">*</span></label>
                                <treeselect
                                    :options="permanent_divisions"
                                    placeholder="Select Division"
                                    v-model="personal_info.permanent_address.state_id"
                                />
                            </div>
                        </div>
                        <div class="row">
                            <div class="col-md-4">
                                <label class="form-label">District <span class="text-danger">*</span></label>
                                <treeselect
                                    :options="permanent_districts"
                                    placeholder="Select District"
                                    v-model="personal_info.permanent_address.district_id"
                                />
                            </div>
                            <div class="col-md-4">
                                <label class="form-label">Area</label>
                                <treeselect
                                    :options="permanent_areas"
                                    placeholder="Select Area"
                                    v-model="personal_info.permanent_address.area_id"
                                />
                            </div>
                            <div class="col-md-4">
                                <ValidationProvider name="Postal Code" vid="postal_code" rules="required">
                                    <div class="form-group" slot-scope="{ valid, errors }">
                                        <label class="form-label" for="basic-default-phone">Postal Code <span class="text-danger">*</span></label>
                                        <input
                                            type="text"
                                            id="basic-default-phone"
                                            class="form-control phone-mask"
                                            placeholder="Enter Your Postal Code"
                                            v-model="personal_info.permanent_address.postal_code"
                                            :state="errors[0] ? false : (valid ? true : null)"
                                            :class="errors[0] ? 'validation-border' : ''"
                                        />
                                    </div>
                                </ValidationProvider>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="row mt-2">
                <div class="col-md-4">
                    <button
                        v-if="tabId != 1"
                        @click="previous()"
                        type="button"
                        class="btn btn-light btn-xs"
                    >
                        <i class="fa fa-angle-left"></i>
                        Previous
                    </button>
                </div>
                <div class="col-md-4 offset-4">
                    <button
                        type="button"
                        @click="add_job_applicants('next')"
                        class="btn btn-success btn-xs btn-right"
                    >
                        Save & Next
                    </button>
                    <button
                        type="button"
                        @click="add_job_applicants('')"
                        class="btn btn-label-secondary btn-xs btn-left"
                    >
                        Save
                    </button>
                </div>
            </div>
        </form>
    </section>
</template>
<script>
import Treeselect from "@riophae/vue-treeselect";
// import the styles
import "@riophae/vue-treeselect/dist/vue-treeselect.css";
//import { ASYNC_SEARCH } from '@riophae/vue-treeselect'
import myUpload from 'vue-image-crop-upload/upload-2.vue';

export default {
    name: "PersonalInfo",
    props: ['tabId', 'jobApplicantInfo', 'job_vacancy_id'],
    components: {
        Treeselect,
        myUpload,
    },
    data() {
        return {
            showUploadComponent: false,
            present_expend: false,
            permanent_expend: false,
            same_address: false,
            primary_iso2: "",
            secondary_iso2: "",
            personal_info:{
                id: "",
                first_name: "",
                last_name: "",
                avatar: "",
                photo: [],
                avatar_id: null,
                email: "",
                iso_3166_2: "",
                primary_phone_country_id: '',
                primary_phone: "",
                secondary_phone_country_id: '',
                secondary_phone: "",
                dob: "",
                gender: null,
                religion: "",
                nationality_id: 50,
                nid: "",
                present_address_id: null,
                permanent_address_id: null,
                month_value: null,
                day: null,
                year: null,
                present_address:{
                    state_id: null,
                    district_id: null,
                    area_id: null,
                    postal_code: "",
                    country_id: null,
                    address: "",
                },
                permanent_address:{
                    state_id: null,
                    district_id: null,
                    area_id: null,
                    postal_code: "",
                    country_id: null,
                    address: ""
                }
            },
            gender:[
                {id: "Female", label: "Female"},
                {id: "Male", label: "Male"}
            ],
            months:[
                {id: 1, label: 'Jan'}, {id: 2, label: 'Feb'}, {id: 3, label: 'Mar'}, {id: 4, label: 'Apr'}, {id: 5, label: 'May'}, {id: 6, label: 'Jun'}, {id: 7, label: 'Jul'}, {id: 8, label: 'Aug'}, {id: 9, label:'Sep'}, {id: 10,label: 'Oct'}, {id: 11, label: 'Nov'}, {id: 12, label: 'Dec'}
            ],
            countries: [],
            present_divisions:[],
            present_districts:[],
            permanent_divisions:[],
            permanent_districts:[],
            present_areas:[],
            permanent_areas:[],
            job_vacancy:[],
            country_list: [],
            imgDataUrl: "",
            list:{
                years:[]
            }
        };
    },
    created: function () {
        this.setup_urls();
    },
    mounted: function(){
        this.get_auth_user_applicant_init_data();
        // if (this.$route.name === 'EditApplicant') {
        //     this.get_applicant_by_id();
        // }else if(this.$route.name === 'AddApplicant'){
        //     this.personal_info.job_vacancy_id = this.hash_id(this.$route.params.id, false)[0]
        // }

        if (this.jobApplicantInfo) {
            this.personal_info = this.jobApplicantInfo.employee
            this.expend('present')
            this.expend('permanent')
            this.personal_info.year = this.jobApplicantInfo.employee.dob.split('-')[0]
            this.personal_info.month_value = parseInt(this.jobApplicantInfo.employee.dob.split('-')[1])
            this.personal_info.day = this.jobApplicantInfo.employee.dob.split('-')[2]
        }
    },
    watch: {
        'personal_info.present_address.state_id': function(newVal, oldVal){
            this.get_district_present(newVal);
        },
        'personal_info.present_address.district_id': function(newVal, oldVal){
            if (this.$route.params.id) {
                this.get_area_present(newVal, 'input');
            }else{
                this.get_area_present(newVal, '');
            }
        },
        'personal_info.permanent_address.state_id': function(newVal, oldVal){
            // this.personal_info.permanent_address.district_id = null
            // this.personal_info.permanent_address.area_id = null
            // this.get_district_permanent(newVal, '');
            this.get_district_permanent(newVal);
        },
        'personal_info.permanent_address.district_id': function(newVal, oldVal){
            // this.personal_info.permanent_address.area_id = null
            // this.get_area_permanent(newVal, '');
            if (this.$route.params.id) {
                this.get_area_permanent(newVal, 'input');
            }else{
                this.get_area_permanent(newVal, '');
            }
        }
    },
    computed:{
        photoUploadUrl: function () {
            return this.base_url + '/api/v1/client/ajax/upload_applicant_photo';
        },
        headers: function() {
            var headers={
                'Authorization': 'Bearer '+ this.api_token,
                'Access-Control-Allow-Origin' : '*',
                'App-Url': this.base_url ? this.base_url: '#',
                'EmployeeId': this.jobApplicantInfo && this.jobApplicantInfo.employee ? this.jobApplicantInfo.employee.id : '',
            };
            return headers
        },
        dropdowns: function () {
            return this.$store.state.dropdowns
        },
        countryDropdownList: function () {
            return this.cn(this.dropdowns, 'countries', []).map((item)=>{
                return {
                    id: item.id,
                    label: item.name
                }
            })
        },
        area_maps_data: function () {
            return this.dropdowns.areaMap
        }
    },
    methods: {
        getTabIndex(value) {
            this.tab = value;
        },
        onSelect: function(event) {
            //this.personal_info.primary_phone_country_code = event.iso2
        },
        onSelectSecondary(event){
            //this.personal_info.secondary_phone_country_id = event.iso2
        },
        expend(val){
            if (val === 'present') {
                this.present_expend = true;
            }else if(val === 'permanent'){
                this.permanent_expend = true;
            }else if(val === 'present hide'){
                this.present_expend = false;
            }else if(val === 'permanent hide'){
                this.permanent_expend = false;
            }
        },
        cropSuccess(imgDataUrl, field){
            this.imgDataUrl = imgDataUrl;
        },
        cropUploadSuccess(jsonData, field){
            this.personal_info.avatar_id = jsonData.data.avatar_id
            if (jsonData.data.success) {
                this.toggleUploadButton()
            }
        },
        cropUploadFail(status, field){
            console.log(status);
            console.log('field: ' + field);
        },
        toggleUploadButton() {
            this.showUploadComponent = !this.showUploadComponent;
        },
        get_district_present: async function(id) {
            const objData = this.area_maps_data.filter(item => item.parent_id == id)
            const tmpList = objData.map((obj, index) => {
                return { id: obj.id, label: obj.name }
            })
            this.present_districts = tmpList
        },
        get_area_present: async function(id, val) {
            if (this.$route.params.id && val === 'input') {
                const objData = this.area_maps_data.find(item => item.parent_id == id)
                this.personal_info.present_address.area_id = objData != undefined ? objData.id : null
            }
            const objData = this.area_maps_data.filter(item => item.parent_id == id)
            const tmpList = objData.map((obj, index) => {
                return { id: obj.id, label: obj.name }
            })
            this.present_areas = tmpList
        },
        get_district_permanent: async function(id) {
            if (id) {
                const objData = this.area_maps_data.filter(item => item.parent_id == id)
                const tmpList = objData.map((obj, index) => {
                    return { id: obj.id, label: obj.name }
                })
                this.permanent_districts = tmpList
            } else {
                this.permanent_districts = []
            }
        },
        get_area_permanent: async function(id, val) {
            if (this.$route.params.id && val === 'input') {
                const objData = this.area_maps_data.find(item => item.parent_id == id)
                this.personal_info.permanent_address.area_id = objData != undefined ? objData.id : null
            }
            const objData = this.area_maps_data.filter(item => item.parent_id == id)
            const tmpList = objData.map((obj, index) => {
                return { id: obj.id, label: obj.name }
            })
            this.permanent_areas = tmpList
        },
        get_auth_user_applicant_init_data: async function(){
            let ref=this;
            let url=ref.apiUrl('api/v1/client/ajax/job_applicant_init_data');
            let jq=ref.jq();
            try {
                
                let res=await jq.get(url);
                this.time_zones = res.data.time_zones
                this.country_list = res.data.country_list
                this.list.years=res.data.years;

                res.data.vacancys.map((item)=>{
                    let obj = {
                        id: item.id,
                        label: item.job_title
                    }
                    this.job_vacancy.push(obj);
                })
                this.countries = res.data.country_list.map((item)=>{
                    return {
                        id: item.id,
                        label: item.name
                    }
                })
                res.data.area_maps.forEach((item)=>{
                    if (item.parent_id === null) {
                        this.present_divisions.push({
                            id: item.id,
                            label: item.name
                        })
                        this.permanent_divisions.push({
                            id: item.id,
                            label: item.name
                        })
                    }
                })
            } catch (error) {
            }
        },
        add_job_applicants: async function (val) {
            let ref = this;
            let url = ref.apiUrl("api/v1/client/ajax/add_applicant");
            let jq = ref.jq();
            this.personal_info.dob = this.personal_info.year+'-'+this.personal_info.month_value+'-'+this.personal_info.day
            try {
                const params = Object.assign(this.personal_info, { job_vacancy_id: this.job_vacancy_id })
                let res = await jq.post(url, params);
                ref.alert(res.msg);
                if (val === 'next' && this.tabId < 5) {
                    this.$store.commit('siteInfo', { key: 'jobApplicantId', val: res.data.jobApplicantId });
                    this.$emit('tabIndex', { tabId: this.tabId + 1, id: res.data.jobApplicantId })
                }else{
                    this.$store.commit('siteInfo', { key: 'jobApplicantId', val: '' });
                    this.$router.push({ name: 'JobApplicants', params: { job_id: this.hash_id(this.job_vacancy_id) } });
                }
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            } finally {
            }
        },
        previous(){
            this.tabId = this.tabId - 1;
        },
        check_address(event){
            this.permanent_expend = true
            if (event.target.checked === true) {
                    this.personal_info.permanent_address.phone = this.personal_info.present_address.phone
                    this.personal_info.permanent_address.state_id = this.personal_info.present_address.state_id
                    this.personal_info.permanent_address.district_id = this.personal_info.present_address.district_id
                    this.personal_info.permanent_address.area_id = this.personal_info.present_address.area_id
                    this.personal_info.permanent_address.postal_code = this.personal_info.present_address.postal_code
                    this.personal_info.permanent_address.country_id = this.personal_info.present_address.country_id
                    this.personal_info.permanent_address.address = this.personal_info.present_address.address
            }else{
               this.personal_info.permanent_address.phone = ""
                this.personal_info.permanent_address.state_id = null
                this.personal_info.permanent_address.district_id = null
                this.personal_info.permanent_address.area_id = null
                this.personal_info.permanent_address.postal_code = ""
                this.personal_info.permanent_address.country_id = null
                this.personal_info.permanent_address.address = ""
            }
        }
    }
};
</script>
<style scoped>
    .btn-right {
        float: right;
    }
    .btn-left{
        float: right;
        margin-right: 5px;
    }
    .step{
        color: #5a8dee !important;
    }
    .step-icon{
        font-size: 20px !important;
        padding: 0 10px 10px 0px;
    }
    .step-hr{
        border: 2px solid #ddd;
        width: 80%;
        margin-top: 0px !important;
    }
    .step-hr-Employment{
        border: 2px solid #ddd !important;
        width: 53%;
        margin-top: 0px !important;
    }
    .step-hr-other{
        border: 2px solid #ddd !important;
        width: 71%;
        margin-top: 0px !important;
    }
    .text-area{
        height: 100px !important;
    }
    .border-bottom{
         border: 2px solid #5656 !important;
    }
    .vue-treeselect__control{
        height: 32px !important;
    }
    .text-right{
        text-align: right !important;
    }
    .fa-minus{
        cursor: pointer;
    }
    .fa-plus{
        cursor: pointer;
    }
    .choose-photo{
        border: 1px solid #ddd;
        padding: 4px;
        border-radius: 2px;
        height: 27px;
        cursor:pointer;
        position: relative;
        line-height: 1.4;
        font-size: 13px;
    }
    .fa-camera{
        cursor:pointer;
        position: absolute;
        right: 20px;
        top: 27px;
        font-size: 22px;
    }
    .validation-border{
        border: 2px solid red;
    }
    .form-control {
        padding: 0 0 0 8px !important;
        font-size: 0.8rem !important;
        height: 26px !important;
        line-height: 3;
    }
    .row-height{
        height: 56px !important;
    }
    .card-header{
        padding-bottom: 0px !important;
        padding-top: 10px !important;
        height: 35px !important;
    }
    .tab-row-height{
        height: 40px !important;
    }
    .card-body{
        padding-bottom: 10px !important;
    }
    
    .form-group {
        margin-bottom: 10px !important;
    }
</style>
