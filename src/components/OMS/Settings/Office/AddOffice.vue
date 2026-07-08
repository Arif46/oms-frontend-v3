<template>
    <section>
        <main-layout>
            <div class="row">
                <div class="col-md-12 breadcrumb-wrapper mb-3">
                    <span class="text-secondary text-bold-600">Settings<i class='bx bxs-right-arrow-alt'></i></span>
                    <span class="text-primary"><router-link to="/settings/office">Office List</router-link><i class='bx bxs-right-arrow-alt'></i></span>
                    <span class="text-dark">{{ $route.params.id ? 'Update' : 'Add New' }} Office</span>
                </div>
                <div class="card card-add-office">
                    <div class="card-body" v-if="office">
                        <form id="formAuthentication" class="mb-3" action="index.html" method="POST">
                            <!-- <div class="row">
                                <div class="col-12 d-flex">
                                    <div class="col-3 col-3-width d-flex form-check custom-option custom-option-basic radio-btn-margin" v-for="(item, index) in officeTypeList" :key="index">
                                        <label class="form-check-label custom-option-content" :for="'customRadioTemp1'+index">
                                            <input
                                                name="customRadioTemp"
                                                class="form-check-input"
                                                type="radio"
                                                @input="get_office_type(item)"
                                                :id="'customRadioTemp1'+index"
                                                :checked="item && office.office_type_id === item.id ? 'checked' : ''"
                                            />
                                            <span class="custom-option-header">
                                                <span class="h6 mb-0">{{item ? item.name : ''}}</span>
                                            </span>
                                        </label>
                                    </div>
                                </div>
                            </div> -->
    
                            <div class="row mb-2">
                                <div class="col-md-12">
                                    <div class="bg-label-primary p-2">
    
                                        <div class="row">
                                            <div class="col">
                                                <strong v-html="office_type.label"></strong>                                            
                                            </div>
                                        </div>
    
                                        <!-- <div class="row" v-for="(item, index) in officeTypeList" :key="index">
                                            <div class="col-md-1"><h6 class="mb-0">Office</h6></div>
                                            <div class="col-md-3">
                                                <div style="margin-top: -2.5px;position: absolute;">
                                                    <input
                                                        name="customRadioTemp"
                                                        class="form-check-input"
                                                        type="radio"
                                                        @input="get_office_type(item)"
                                                        :id="'customRadioTemp1'+index"
                                                        :checked="item && office.office_type_id === item.id ? 'checked' : ''"
                                                    />
                                                    <label class="form-check-label ml-1" for="sameid">{{item ? item.name : ''}}</label>
                                                </div>
                                            </div>
                                        </div> -->
    
                                    </div>
                                </div>
                            </div>
    
    
                            <div class="row g-3">
                                <div class="col-3 form-group">
                                    <label class="form-label" for="basic-default-fullname">Office Name <span class="text-danger">*</span></label>
                                    <input type="text" class="form-control" id="basic-default-fullname" v-model="office.name"
                                        placeholder="Enter Your Office Name" />
                                </div>
                                <div class="col-3 form-group">
                                    <label class="form-label" for="basic-default-phone">Phone No <span class="text-danger">*</span></label>
                                    <input
                                        type="text"
                                        id="basic-default-phone"
                                        class="form-control phone-mask"
                                        v-model="office.address.phone"
                                        placeholder="Enter Your Phone"
                                    />
                                </div>
                                <div class="col-3 form-group">
                                    <label class="form-label">Country <span class="text-danger">*</span></label>
                                    <treeselect
                                        :options="countryList"
                                        placeholder="Select Your Country"
                                        v-model="office.address.country_id"
                                    />
                                </div>
                                <div class="col-3">
                                    <label class="form-label" for="basic-default-phone">State / Division <span class="text-danger">*</span></label>
                                    <treeselect
                                        :options="divisions"
                                        placeholder="Select Division"
                                        v-model="office.address.state_id"
                                    />
                                </div>
                            </div>
    
                            <div class="row g-3" style="margin-top:-30px;">
                                <div class="col-3 mb-3">
                                    <label class="form-label" for="basic-default-phone">District <span class="text-danger">*</span></label>
                                    <treeselect
                                        :options="getDistrictList"
                                        v-model="office.address.district_id"
                                        placeholder="Select District"
                                    />
                                </div>
                                <div class="col-3 mb-3">
                                    <label class="form-label" for="basic-default-phone">Area</label>
                                    <treeselect
                                        :options="getAreaList"
                                        v-model="office.address.area_id"
                                        placeholder="Select Area"
                                    />
                                </div>
                                <div class="col-3 mb-3">
                                    <label class="form-label" for="basic-default-phone">Postal Code <span class="text-danger">*</span></label>
                                    <input
                                        type="text"
                                        id="basic-default-phone"
                                        class="form-control phone-mask"
                                        v-model="office.address.postal_code"
                                        placeholder="Enter Your Postal Code"
                                    />
                                </div>
                                <div class="col-md-3 form-group">
                                    <label class="form-label">Timezone <span class="text-danger">*</span></label>
                                    <treeselect
                                        :options="time_zones"
                                        placeholder="Select Timezone"
                                        v-model="office.address.timezone"
                                    />
                                </div>
                            </div>
                            <div class="row g-3"  style="margin-top:-30px;">
                                <div class="col-6 mb-3">
                                    <label class="form-label" for="basic-default-phone">Latitude <span class="text-danger"></span></label>
                                    <input type="text" v-model="office.address.gmap_latitude" class="form-control" placeholder="Enter Google map Latitude"/>
                                </div>
                                <div class="col-6 mb-3">
                                    <label class="form-label" for="basic-default-phone">Longitude <span class="text-danger"></span></label>
                                    <input type="text" v-model="office.address.gmap_longitude" class="form-control" placeholder="Enter Google map Longitude"/>
                                </div>
                            </div>
                            <div class="row g-3" style="margin-top:-30px;">
                                <div class="col-12">
                                    <label class="form-label" for="basic-default-message">Address <span class="text-danger">*</span></label>
                                    <textarea
                                        rows="3"
                                        id="basic-default-message"
                                        class="form-control text-area"
                                        v-model="office.address.address"
                                        placeholder="Enter Your Address"
                                    ></textarea>
                                </div>
                            </div>
                            <div class="row mt-3">
                                <div class="col-12">
                                    <!-- <GmapMap
                                        :center="center"
                                        :zoom="7"
                                        map-type-id="roadmap"
                                        style="height: 300px"
                                        >
                                        <GmapMarker
                                            :position="center"
                                            :draggable="true"
                                            @drag="mark"
                                        />
                                    </GmapMap> -->
                                    <div v-if="office.address && office.address.gmap_latitude && office.address.gmap_longitude">
                                        <MapModal :latitude="office.address.gmap_latitude" :longitude="office.address.gmap_longitude"/>
                                    </div>
                                </div>
                                <div class="col-md-12 mb-2 mt-2">
                                    <div class="bg-label-primary p-2">
                                        <h6 class="mb-0 text-white">Office Weekends</h6>
                                    </div>
                                </div>
                                <div class="col-12">
                                    <div class="col-12">
                                        <div class="row">
                                            <div class="col-1 form-check" v-for="(item, index) in office_weekends" :key="index">
                                                <input type="checkbox" @change="select_weekends(item, $event)" class="form-check-input" :id="'weekends'+item.day">
                                                <label class="form-check-label" :for="'weekends'+item.day">{{item.name}}</label>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
    
                            <div class="row mb-2 mt-2">
                                <div class="col-md-12">
                                    <div class="bg-label-primary p-2">
                                        <div class="row">
                                            <div class="col-md-2"><h6 class="mb-0 text-white">Has Office Shift</h6></div>
                                            <div class="col-md-6">
                                                <div style="margin-top: -2.5px;position: absolute;">
                                                    <div class="row">
                                                        <div class="col-6 form-check">
                                                            <input
                                                                name="default-radio-1"
                                                                class="form-check-input"
                                                                type="radio"
                                                                :value="1"
                                                                id="defaultRadio1"
                                                                v-model="office.has_shift"
                                                            />
                                                            <label class="form-check-label" for="defaultRadio1">Yes</label>
                                                        </div>
                                                        <div class="col-6 form-check">
                                                            <input
                                                                name="default-radio-1"
                                                                class="form-check-input"
                                                                type="radio"
                                                                :value="0"
                                                                id="defaultRadio2"
                                                                v-model="office.has_shift"
                                                            />
                                                            <label class="form-check-label" for="defaultRadio2">No</label>
    
                                                            <!-- <div class="form-check mt-3">
                                                                <input name="default-radio-1" class="form-check-input" type="radio" value="" id="defaultRadio1">
                                                                <label class="form-check-label" for="defaultRadio1">
                                                                Unchecked
                                                                </label>
                                                            </div> -->
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            
                                            
                                        </div>
                                    </div>
                                </div>
                            </div>
    
    
                            <div class="row">
                                <!-- <div class="col-3 shift-width">
                                    <label class="form-check-label" for="defaultRadio1">Has Office Shift <span class="text-danger">*</span></label>
                                    <div class="row">
                                        <div class="col-6">
                                            <input
                                                style="margin-left: 0px !important;"
                                                name="default-radio-1"
                                                class="form-check-input"
                                                type="radio"
                                                :value="1"
                                                id="defaultRadio1"
                                                v-model="office.has_shift"
                                            />
                                            <label class="form-check-label ml-4" for="defaultRadio1">Yes</label>
                                        </div>
                                        <div class="col-6">
                                            <input
                                                name="default-radio-1"
                                                class="form-check-input"
                                                type="radio"
                                                :value="0"
                                                id="defaultRadio2"
                                                v-model="office.has_shift"
                                            />
                                            <label class="form-check-label" for="defaultRadio2">No</label>
                                        </div>
                                    </div>
                                </div> -->
                                <div class="col-12 mb-3" v-if="!office.has_shift">
                                    <div class="row">
                                        <div class="col-4">
                                            <label class="form-label">Start Time <span class="text-danger">*</span></label>
                                            <treeselect
                                                :options="times"
                                                placeholder="Enter Start Time"
                                                v-model="office.start_time"
                                            />
                                        </div>
                                        <div class="col-4">
                                            <label class="form-label">Delay Start Time <span class="text-danger">*</span></label>
                                            <treeselect
                                                :options="delayStartTimeList"
                                                placeholder="Enter Start Time"
                                                v-model="office.delay_start_time"
                                            />
                                        </div>
                                        <div class="col-4">
                                            <label class="form-label">End Time <span class="text-danger">*</span></label>
                                            <treeselect
                                                :options="endTimeList"
                                                placeholder="Enter End Time"
                                                v-model="office.end_time"
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div class="col-12" v-if="office.has_shift">
                                    <div class="row g-3" v-for="(item, index) in office_shifts" :key="index">
                                        <div class="col-md-3">
                                            <label class="form-label" for="office-shift">Office Shift Name <span class="text-danger">*</span></label>
                                            <input
                                                type="text"
                                                class="form-control"
                                                id="office-shift"
                                                name="office-shift-name"
                                                v-model="item.shift_name"
                                                placeholder="Enter Office Shift Name"
                                            />
                                        </div>
                                        <div class="col-md-3">
                                            <label class="form-label">Start Time <span class="text-danger">*</span></label>
                                            <treeselect
                                                :options="times"
                                                placeholder="Enter Start Time"
                                                v-model="item.start_time"
                                            />
                                        </div>
                                        <div class="col-md-3">
                                            <label class="form-label">Delay Start Time <span class="text-danger">*</span></label>
                                            <treeselect
                                                :options="delayStartTimeListByIndex(item, index)"
                                                placeholder="Enter Start Time"
                                                v-model="item.delay_start_time"
                                            />
                                        </div>
                                        <div class="col-md-2">
                                            <label class="form-label">End Time <span class="text-danger">*</span></label>
                                            <treeselect
                                                :options="endTimeListByIndex(item, index)"
                                                placeholder="Enter End Time"
                                                v-model="item.end_time"
                                            />
                                        </div>
                                        <!-- <div class="col-width">
                                            <label class="form-label">Early End Time <span class="text-danger">*</span></label>
                                            <treeselect
                                                :options="times"
                                                placeholder="Enter End Time"
                                                v-model="item.early_end_time"
                                            />
                                        </div> -->
    
                                        <div class="col-md-1">
                                            <div class="form-row">
                                                <div class="col-md-6">
                                                    <button
                                                        v-if="office_shifts.length > 1"
                                                        @click="remove(item)"
                                                        type="button"
                                                        title="Remove"
                                                        class="btn btn-danger btn-block btn-sm btn-sm-custom mr-2"
                                                        style="margin-top: 22px;">
                                                        <i class="fa fa-times"></i>
                                                    </button>
                                                </div>
                                                <div class="col-md-6">
                                                    <button
                                                        @click="add_more()"
                                                        type="button"
                                                        title="Add"
                                                        class="btn btn-label-secondary btn-block btn-sm btn-sm-custom"
                                                        style="margin-top: 22px;">
                                                        <i class="fa fa-plus"></i>
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
    
                                    </div>
                                </div>
                            </div>
    
                            <div class="row">
                                <div class="col-md-12 mb-2 mt-2">
                                    <div class="bg-label-primary p-2">
                                        <h6 class="mb-0 text-white">Social Media Links</h6>
                                    </div>
                                </div>
                            </div>
                            <div class="row mb-2">
                                <div class="col-md-12" v-for="(item, index) in social_medias" :key="index">
                                    <div class="row g-3">
                                        <div class="col-md-5">
                                            <label class="form-label" for="office-shift">Social Media Type</label>
                                            <treeselect
                                                :options="social_media_types"
                                                placeholder="Select Social Media Type"
                                                v-model="item.social_media_type"
                                            />
                                        </div>
                                        <div class="col-md-6">
                                            <label class="form-label">Social Media Link / ID</label>
                                            <input
                                                type="text"
                                                class="form-control"
                                                id="social-link"
                                                name="social-link"
                                                v-model="item.social_media_id"
                                                placeholder="Enter Social Media Link or ID"
                                            />
                                        </div>
                                        <div class="col-md-1">
                                            <div class="form-row">
                                                <div class="col-md-6">
                                                    <button
                                                v-if="social_medias.length > 1"
                                                @click="social_media_remove(item)"
                                                type="button"
                                                title="Remove"
                                                class="btn btn-danger btn-block btn-sm btn-sm-custom mr-2" style="margin-top: 22px;">
                                                <i class="fa fa-times"></i>
                                            </button>
                                                </div>
                                                <div class="col-md-6">
                                                    <button
                                                        @click="add_more_social_media()"
                                                        type="button"
                                                        title="Add"
                                                        class="btn btn-label-secondary btn-block btn-sm btn-sm-custom" style="margin-top: 22px;">
                                                        <i class="fa fa-plus"></i>
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="row mt-3">
                                <div class="col-md-4 offset-8 text-end">
                                    <router-link
                                        to="/settings/office"
                                        class="btn btn-light btn-sm btn-sm-custom mr-3">
                                        <i class="fa fa-angle-left"></i>
                                        Back
                                    </router-link>
                                        <button
                                        @click="add_office()"
                                        type="button"
                                        class="btn btn-label-secondary btn-sm btn-sm-custom btn-right">
                                        Submit
                                    </button>
                                </div>
                            </div>
                        </form>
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
import Vue from 'vue'
import * as VueGoogleMaps from 'vue2-google-maps'
import MapModal from './MapModal'
 
Vue.use(VueGoogleMaps, {
  load: {
    key: 'AIzaSyCRm9K5vCf_eMicAsJi74AL2e2mErI32Lo',
    libraries: 'places'
  },
})

export default {
    name: "AddOffice",
    components: {
        MainLayout,
        Treeselect,
        MapModal
    },
    data() {
        return {
            areas:[],
            times: [],
            options: [],
            divisions:[],
            districts:[],
            time_zones: [],
            office_types: [],
            area_maps_data:[],
            selected_weekends: [],
            center: { lat: 23.810331, lng: 90.412521 },
            headOffice: '',
            office: {
                office_id: null,
                office_type_id: null,
                name: "",
                has_shift: 0,
                start_time: null,
                delay_start_time: null,
                end_time: null,
                early_end_time: null,
                address:{
                    phone: "",
                    state_id: null,
                    district_id: null,
                    city: "",
                    area_id: null,
                    postal_code: "",
                    country_id: null,
                    timezone: "Asia/Dhaka",
                    address: "",
                    gmap_latitude: "",
                    gmap_longitude: ""
                }
            },
            office_shifts:[
                {
                    id: "",
                    office_id: "",
                    shift_name: "",
                    start_time: null,
                    delay_start_time: null,
                    end_time: null,
                    early_end_time: null,
                }
            ],
            office_weekends:[
                {
                    day: "Saturday",
                    name:"Sat"
                },
                {
                    day: "Sunday",
                    name:"Sun"
                },
                {
                    day: "Monday",
                    name:"Mon"
                },
                {
                    day: "Tuesday",
                    name:"Tue"
                },
                {
                    day: "Wednesday",
                    name:"Wed"
                },
                {
                    day: "Thursday",
                    name:"Thu"
                },
                {
                    day: "Friday",
                    name:"Fri"
                }
            ],
            social_medias:[
                {
                    social_media_type: null,
                    social_media_id: null
                }
            ],
            social_media_types:[
                {
                    id: 1,
                    label: "Facebook"
                },
                {
                    id: 2,
                    label: "Twitter"
                },
                {
                    id: 3,
                    label: "Linkedin"
                },
                {
                    id: 4,
                    label: "Pinterest"
                },
                {
                    id: 5,
                    label: "Instagram"
                },
                {
                    id: 6,
                    label: "Youtube"
                }
            ],
            offices:[]
        };
    },
    watch: {
        // 'office.address.state_id': function(newVal, oldVal){
        //     // this.office.address.district_id = null
        //     // this.office.address.area_id = null
        //     this.districts = this.get_district(newVal);
        // },
        // 'office.address.district_id': function(newVal, oldVal){
        //     this.office.address.area_id = null
        //     this.get_area(newVal, '');
        // }
    },
    computed: {
        getDistrictList: function () {
            if (this.office.address.state_id) {
                const objData = this.area_maps_data.filter(item => item.parent_id === this.office.address.state_id)
                const tmpList = objData.map((obj, index) => {
                    return { id: obj.id, label: obj.name }
                })
                return tmpList
            } else {
                return []
            }
            
        },
        getAreaList: function () {
            if (this.office.address.district_id) {
                const objData = this.area_maps_data.filter(item => item.parent_id === this.office.address.district_id)
                const tmpList = objData.map((obj, index) => {
                    return { id: obj.id, label: obj.name }
                })
                return tmpList
            } else {
                return []
            }
        },
        officeTypeList: function () {
            let officeTypes = []
            if (this.headOffice) {
                if (this.office.office_type_id === 15) {
                    officeTypes = [this.office_types[0]];
                } else {
                    officeTypes = [this.office_types[1]];
                }
            } else {
                officeTypes = this.office_types;
            }
            return officeTypes
        },
        delayStartTimeList: function () {
            if (this.office.start_time) {
                const objectIndex = this.times.findIndex(object => object.id === this.office.start_time);
                return this.times.filter((item, index) => index >  objectIndex)
            } else {
                return this.times;
            }
        },
        endTimeList: function () {
            if (this.office.start_time) {
                const objectIndex = this.times.findIndex(object => object.id === this.office.start_time);
                return this.times.filter((item, index) => index >  objectIndex)
            } else {
                return this.times;
            }
        },
        office_type: function(){

            let ref=this;

            let result={
                label: 'Loading...',
                id: 0
            }

            if(ref.offices.length && ref.office_types.length){

                let office_type=ref.office_types.find(function(row){
                    return row.code=='office_type_branch_office';
                });

                result.label=office_type.name;
                result.id=office_type.id;

            }else if(ref.office_types.length){

                let office_type=ref.office_types.find(function(row){
                    return row.code=='office_type_head_office';
                });

                result.label=office_type.name;
                result.id=office_type.id;

            }

            if(!ref.cn(ref.office, 'office_type_id', null)){
                ref.office.office_type_id=result.id;
            }

            return result;

        }
    },
    methods: {
        // mark(event) {
        //     this.office.address.gmap_latitude = event.latLng.lat()
        //     this.office.address.gmap_longitude = event.latLng.lng()
        // },
        
        delayStartTimeListByIndex: function (item, index) {
            if (item.start_time) {
                const objectIndex = this.times.findIndex(object => object.id === item.start_time);
                return this.times.filter((item, index) => index >  objectIndex)
            } else {
                return this.times;
            }
        },
        endTimeListByIndex: function (item, index) {
            if (item.start_time) {
                const objectIndex = this.times.findIndex(object => object.id === item.start_time);
                return this.times.filter((item, index) => index >  objectIndex)
            } else {
                return this.times;
            }
        },
        getAuthUserCompanyHeadOfficeCheck: async function(){

            let ref=this;
            let jq=ref.jq();

            try {
                let res = await jq.get(ref.apiUrl('api/v1/client/ajax/auth_user_company_head_office_check'));
                this.headOffice = res.data.headOffice
            } catch (error) {
                this.alert(this.err_msg(error), 'danger')
            }
        },
        get_auth_user_office_types: async function(){

            let ref=this;
            let url=ref.apiUrl('api/v1/client/ajax/office_types');
            let jq=ref.jq();

            try {

                let res=await jq.get(url);
                this.office_types = res.data.office_types;
                this.times = res.data.times
                this.time_zones = res.data.time_zones
                this.area_maps_data = res.data.area_maps
                this.options = [];
                this.offices=res.data.offices;

                res.data.country_list.map((item)=>{
                    let obj = {
                        id: item.id,
                        label: item.nicename
                    }
                    this.options.push(obj);
                });

                res.data.area_maps.forEach((item)=>{
                    if (item.parent_id === null) {
                        this.divisions.push({
                            id: item.id,
                            label: item.name
                        })
                    }
                });

            } catch (error) {
                this.alert(this.err_msg(error), 'danger')
            }
        },
        get_office_by_id: async function() {
            let ref=this;
            let qstr = {
                id: this.$route.params.id
            };
            let url=ref.apiUrl('api/v1/client/ajax/office_by_id');
            let jq=ref.jq();

            try {
                let res=await jq.get(url, qstr);
                this.office = res.data.office
                this.center = { lat: parseFloat(this.office.address.gmap_latitude), lng: parseFloat(this.office.address.gmap_longitude) }
                if (res.data.office.office_shifts.length > 0) {
                    this.office_shifts = res.data.office.office_shifts
                }
                this.office_weekends.forEach((item)=>{
                    res.data.office.office_weekends.forEach((ele)=>{
                        if (item.day === ele.day) {
                            this.selected_weekends.push({
                                day: ele.day,
                                name: ele.day
                            })
                            document.getElementById("weekends"+item.day).checked = true;
                        }
                    })
                })
                // this.office_types.forEach((item)=>{
                //     if (item.id === res.data.office.office_type_id) {
                //         this.office.office_type_id = item.id;
                //         document.getElementById("customRadioTemp1"+item.id).checked = true;
                //     }
                // })
                this.social_medias = [];
                res.data.office.social_medias.forEach(ele => {
                    this.social_media_types.forEach((item)=>{
                        if (ele.social_media_type === item.label) {
                            this.social_medias.push({
                                social_media_type: item.id,
                                social_media_id: ele.social_media_id
                            })
                        }
                    })
                });

            } catch (error) {
                this.alert(ref.err_msg(error), 'error')
            }
        },
        add_office: async function () {

            let ref = this;
            let url = ref.apiUrl("api/v1/client/ajax/add_office_data");
            let jq = ref.jq();
            this.office.office_id = this.office.id;

            ref.wait_me('.card-add-office');

            try {

                // console.log('this.office_shifts', this.office_shifts)
                const params = {...this.office, ...this.office.address, selected_weekends: this.selected_weekends, office_shifts: this.office_shifts, social_medias: this.social_medias}
                let res = await jq.post(url, params);
                ref.alert(res.msg);
                ref.$router.push('/settings/office');

            }catch(err){
                ref.alert(ref.err_msg(err), "error");
            }finally{
                ref.wait_me('.card-add-office', 'hide');
            }

        },
        add_more: async function() {
            this.office_shifts.push({
                id: "",
                office_id: "",
                shift_name: "",
                start_time: null,
                delay_start_time: null,
                end_time: null,
                early_end_time: null,
            })
        },
        remove: async function(item) {
            const index = this.office_shifts.indexOf(item);
            this.office_shifts.splice(index, 1)
        },
        add_more_social_media: async function() {
            this.social_medias.push({
                social_media_type: null,
                social_media_id: null
            })
        },
        social_media_remove: async function(item) {
            const index = this.social_medias.indexOf(item);
            this.social_medias.splice(index, 1)
        },
        get_office_type: async function(item) {
            this.office.office_type_id = item.id;
        },
        select_weekends: async function(item, event){
            if (event.target.checked) {
                this.selected_weekends.push({
                    day: item.day
                }) 
            }else{
                this.selected_weekends.map((ele)=>{
                    if (ele.day === item.day) {
                        const index = this.selected_weekends.indexOf(ele);
                        this.selected_weekends.splice(index, 1)
                    }
                })
            }
        }
    },
    created: function () {
        this.setup_urls();
        this.getAuthUserCompanyHeadOfficeCheck()
    },
    mounted: function(){
        this.get_auth_user_office_types();
        if (this.$route.params.id != undefined) {
            this.get_office_by_id();
        }
    }
};
</script>
<style scoped>
    .btn-right {
        float: right;
    }
    .remove-btn-margin{
        margin-right: 5px;
        height: 20px;
        margin-top: 35px;
    }
    .add-item-btn{
        height: 20px;
        margin-top: 35px;
    }
    .margin-right{
        margin-right: 5px;
    }
    .card-style{
        border: 1px solid #5656;
        box-shadow: none !important;
    }
    .padding{
        padding-left: 14px;
        padding-right: 14px;
    }
    .text-right{
        text-align: right;
    }
    .add-more-btn{
        margin-left: -80%
    }
    .radio-btn-margin{
        margin-right: 10px;
    }
    .col-width{
        width: 23% !important;
    }
    .card-body{
        position: relative;
    }
    .btn-position{
        position: absolute;
        right: 25px;
        top: 5px;
    }
    .card-header{
        padding-bottom: 5px !important;
    }
    .col-3-width{
        width: 23.8% !important;
    }
    .col-2 {
        width: 11.666667% !important;
    }
    .form-check-input[type=radio] {
        margin-right: 7px !important;
    }
    /* .form-check-label {
        margin-bottom: 10px !important;
    } */
    .shift-width{
        width: 18% !important;
    }
    /* .col-9-width{
        width: 82% !important;
    } */
    .map-card{
        height: 155px !important;
        margin-bottom: 10px !important;
    }
    /* .text-area{
        height: 107px !important;
    }
    .form-control {
        padding: 0 0 0 8px !important;
        font-size: 0.8rem !important;
        height: 26px !important;
        line-height: 3;
    } */
    .card-header {
        padding: 10px 0px 0px 23px !important;
    }
</style>
