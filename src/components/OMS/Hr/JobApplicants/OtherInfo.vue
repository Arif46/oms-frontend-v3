<template>
    <div class="wait_otherInfo">
        <form>

            <div class="row mt-2 mb-2">
                <div class="col-md-12 bg-label-primary">
                    <h6 class="mb-2 mt-2">Language Proficiency</h6>
                </div>
            </div>
            <div class="row" v-for="(item, index) in languages" :key="'languages' + index">
                <div class="col-md-11">
                    <div class="row">

                        <div class="col-md-3">
                            <ValidationProvider name="Language" vid="language" rules="required">
                                <div class="form-group" slot-scope="{ valid, errors }">
                                    <label class="form-label">Language <span class="text-danger">*</span></label>
                                    <input type="text" class="form-control phone-mask" placeholder="Enter Your Language"
                                        v-model="item.language" :state="errors[0] ? false : (valid ? true : null)"
                                        :class="errors[0] ? 'validation-border' : ''" />
                                </div>
                            </ValidationProvider>
                        </div>
                        <div class="col-md-3">
                            <div class="form-group">
                                <label class="form-label">Reading <span class="text-danger">*</span></label>
                                <treeselect :options="langProficiences" placeholder="Select Language Proficiency Levels"
                                    v-model="item.reading" />
                            </div>
                        </div>
                        <div class="col-md-3">
                            <div class="form-group">
                                <label class="form-label">Writing <span class="text-danger">*</span></label>
                                <treeselect :options="langProficiences" placeholder="Select Language Proficiency Levels"
                                    v-model="item.writing" />
                            </div>
                        </div>
                        <div class="col-md-3">
                            <div class="form-group">
                                <label class="form-label">Speaking <span class="text-danger">*</span></label>
                                <treeselect :options="langProficiences" placeholder="Select Language Proficiency Levels"
                                    v-model="item.speaking" />
                            </div>
                        </div>

                    </div>
                </div>
                <div class="col-md-1">
                    <div class="row">
                        <div class="col mt-4 d-flex align-items-center">
                            <button v-if="languages.length > 1" @click="remove(item)" type="button" title="Remove"
                                class="btn btn-danger btn-xs remove-btn-margin"
                                :class="languages.length - 1 != index ? 'add-more-btn' : ''">
                                <i class="fa fa-times" style="line-height: 1.8;"></i>
                            </button>
                            <button v-if="languages.length - 1 === index" @click="add_more()" type="button" title="Add"
                                class="btn btn-label-secondary btn-xs add-item-btn"
                                :class="languages.length === 1 ? 'add-more-btn' : ''">
                                <i class="fa fa-plus" style="line-height: 1.8;"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div class="row mt-2 mb-2">
                <!-- <div class="col-md-12">
                    <h6 class="mb-0">Reference <span class="text-danger">*</span></h6>
                    <hr class="mt-0 mb-0">
                </div> -->
                <div class="col-md-12 bg-label-primary">
                    <!-- <h6 class="mb-2 mt-2">Reference</h6> -->
                    
                    <div class="row p-1 text-black">
                        <div class="col-md-11">
                            <h6 class="mb-1 mt-1">Reference</h6>
                        </div>
                        <div class="col-md-1 text-right">
                            <i class="fa fa-plus hand" v-if="!references.length" @click="add_more_reference()"></i>
                        </div>
                    </div>
                </div>
            </div>

            <div class="row mb-2" v-for="(reference, index) in references" :key="index">
                <div class="col-md-11">
                    <div class="row">
                        <div class="col-md-4">
                            <ValidationProvider name="Reference Name" vid="name" rules="required">
                                <div class="form-group" slot-scope="{ valid, errors }">
                                    <label class="form-label">Reference Name</label>
                                    <input type="text" class="form-control phone-mask"
                                        placeholder="Enter Reference Name" v-model="reference.name"
                                        :state="errors[0] ? false : (valid ? true : null)"
                                        :class="errors[0] ? 'validation-border' : ''" />
                                </div>
                            </ValidationProvider>
                        </div>
                        <div class="col-md-4">
                            <ValidationProvider name="Organization" vid="organization" rules="required">
                                <div class="form-group" slot-scope="{ valid, errors }">
                                    <label class="form-label">Organization</label>
                                    <input type="text" class="form-control phone-mask" placeholder="Enter Organization"
                                        v-model="reference.organization"
                                        :state="errors[0] ? false : (valid ? true : null)"
                                        :class="errors[0] ? 'validation-border' : ''" />
                                </div>
                            </ValidationProvider>
                        </div>
                        <div class="col-md-4">
                            <ValidationProvider name="Designation" vid="designation" rules="required">
                                <div class="form-group" slot-scope="{ valid, errors }">
                                    <label class="form-label">Designation</label>
                                    <input type="text" class="form-control phone-mask"
                                        placeholder="Enter Your Designation" v-model="reference.designation"
                                        :state="errors[0] ? false : (valid ? true : null)"
                                        :class="errors[0] ? 'validation-border' : ''" />
                                </div>
                            </ValidationProvider>
                        </div>

                        <div class="col-md-4">
                            <ValidationProvider name="Address" vid="address" rules="required">
                                <div class="form-group" slot-scope="{ valid, errors }">
                                    <label class="form-label">Address</label>
                                    <input type="text" class="form-control phone-mask" placeholder="Enter Address"
                                        v-model="reference.address" :state="errors[0] ? false : (valid ? true : null)"
                                        :class="errors[0] ? 'validation-border' : ''" />
                                </div>
                            </ValidationProvider>
                        </div>
                        <div class="col-md-4">
                            <div class="row">
                                <div class="col-md-6">
                                    <ValidationProvider name="Email" vid="email" rules="required|email">
                                        <div class="form-group" slot-scope="{ valid, errors }">
                                            <label class="form-label">Email</label>
                                            <input type="email" class="form-control phone-mask"
                                                placeholder="Enter Email" v-model="reference.email"
                                                :state="errors[0] ? false : (valid ? true : null)"
                                                :class="errors[0] ? 'validation-border' : ''" />
                                        </div>
                                    </ValidationProvider>
                                </div>

                                <div class="col-md-6 d-flex">
                                    <vue-country-code style="height: 26px; margin-top: 23px;"
                                        @onSelect="onSelect($event, reference)" :defaultCountry="reference.country_code"
                                        :enableSearchField="true" :disabledFetchingCountry="true">
                                    </vue-country-code>

                                    <div class="width-100">
                                        <ValidationProvider name="Phone" vid="phone" rules="required|numeric">
                                            <div class="form-group" slot-scope="{ valid, errors }">
                                                <label class="form-label">Phone</label>
                                                <input type="number" class="form-control phone-mask"
                                                    placeholder="Enter Phone Number" v-model="reference.phone"
                                                    :state="errors[0] ? false : (valid ? true : null)"
                                                    :class="errors[0] ? 'validation-border' : ''" />
                                            </div>
                                        </ValidationProvider>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="col-md-4">
                            <ValidationProvider name="Relation" vid="relation" rules="required">
                                <div class="form-group" slot-scope="{ valid, errors }">
                                    <label class="form-label">Relation</label>
                                    <input type="text" class="form-control phone-mask" placeholder="Enter Relation"
                                        v-model="reference.relation" :state="errors[0] ? false : (valid ? true : null)"
                                        :class="errors[0] ? 'validation-border' : ''" />
                                </div>
                            </ValidationProvider>
                        </div>
                    </div>
                </div>

                <!-- <div class="col-md-1">
                    <div class="row">
                        <div class="col mt-5  d-flex align-items-center mb-1" style="margin-top: -7px;">
                            <button v-if="references.length > 1" @click="remove_reference(reference)" type="button"
                                title="Remove" class="btn btn-danger btn-xs remove-btn-margin"
                                :class="references.length - 1 != index ? 'add-more-btn' : ''">
                                <i class="fa fa-times" style="line-height: 1.8;"></i>
                            </button>
                            <button v-if="references.length - 1 === index" @click="add_more_reference()" type="button"
                                title="Add" class="btn btn-label-secondary btn-xs add-item-btn"
                                :class="references.length === 1 ? 'add-more-btn' : ''">
                                <i class="fa fa-plus" style="line-height: 1.8;"></i>
                            </button>
                        </div>
                    </div>
                </div> -->
                
                <div class="col-md-1 d-flex align-items-center">
                    <button @click="remove_reference(reference)"
                        title="Remove" class="btn btn-danger btn-xs mr-1">
                        <i class="fa fa-times" style="line-height: 1.7;"></i>
                    </button>
                    <button v-if="references.length - 1 == index" @click="add_more_reference()"
                        title="Add" class="btn btn-label-secondary btn-xs">
                        <i class="fa fa-plus" style="line-height: 1.7;"></i>
                    </button>
                </div>
                <div class="col" v-if="references.length != index + 1">
                    <hr style="height: 2px" />
                </div>
            </div>

            <div class="row mt-2">
                <div class="col-md-4">
                    <button @click="previous()" type="button" class="btn btn-light btn-xs">
                        <i class="fa fa-angle-left"></i>
                        Previous
                    </button>
                </div>
                <div class="col-md-4 offset-4">
                    <button type="button" @click="add_other_info('next')" class="btn btn-success btn-xs btn-right">
                        Submit
                    </button>
                    <button type="button" @click="add_other_info('')" class="btn btn-label-secondary btn-xs btn-left">
                        Save
                    </button>
                </div>
            </div>
        </form>
    </div>
</template>

<script>
import Treeselect from "@riophae/vue-treeselect";
// import the styles
import "@riophae/vue-treeselect/dist/vue-treeselect.css";

export default {
    name: "OtherInfo",
    props: ['tabId', 'jobApplicantInfo'],
    components: {
        Treeselect
    },
    data() {
        return {
            job_vacancy_id: null,
            langProficiences: [],
            languageDataList: [],
            referenceDataList: [],
            languages: [
                {
                    language: "",
                    reading: null,
                    writing: null,
                    speaking: null
                }
            ],
            references: []
        }
    },
    computed: {
    },
    methods: {
        onSelect(event, item) {
            item.country_code = event.iso2
        },
        add_more() {
            this.languages.push({
                language: "",
                reading: null,
                writing: null,
                speaking: null
            })
        },
        remove(item) {
            const index = this.languages.indexOf(item);
            this.languages.splice(index, 1)
        },
        add_more_reference() {
            this.references.push({
                name: "",
                designation: "",
                organization: "",
                relation: "",
                email: "",
                phone: "",
                country_code: "",
                address: ""
            })
        },
        remove_reference(item) {
            const index = this.references.indexOf(item);
            this.references.splice(index, 1)
        },
        get_other_info_init_data: async function () {
            let ref = this;
            let url = ref.apiUrl('api/v1/client/ajax/other_info_init_data');
            let jq = ref.jq();
            try {
                let res = await jq.get(url);
                this.langProficiences = res.data.langProficiences.map(item => {
                    return {
                        id: item.id,
                        label: item.name
                    }
                })
            } catch (error) {
            }
        },
        add_other_info: async function (val) {
            let ref = this;
            let url = ref.apiUrl("api/v1/client/ajax/add_other_info");
            let jq = ref.jq();
            try {
                console.log('this.references', this.references)
                let res = await jq.post(url, { employee_id: this.jobApplicantInfo.employee_id, languages: this.languages, references: this.references });
                // this.languages = res.data.languages
                // this.references = res.data.references
                ref.alert(res.msg);
                if (val === 'next') {
                    // this.$emit('tabIndex', this.tabId + 1)
                    this.$store.commit('siteInfo', { key: 'jobApplicantId', val: '' });
                    // this.$emit('tabIndex', { tabId: this.tabId + 1, id: this.jobApplicantInfo.id })
                    this.$router.push({
                        name: 'JobApplicants',
                        params: { job_id: this.job_vacancy_id }
                    });
                } else {
                    this.$store.commit('siteInfo', { key: 'jobApplicantId', val: '' });
                    this.$router.push({
                        name: 'JobApplicants',
                        params: { job_id: this.job_vacancy_id }
                    });
                }
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            }
        },
        get_other_info_data: async function (employeeId) {
            let ref = this;
            let url = ref.apiUrl("api/v1/client/ajax/other_info_data");
            let jq = ref.jq();
            let qstr = {
                id: employeeId
            };
            try {
                ref.wait_me('.wait_otherInfo')
                let res = await jq.get(url, qstr);
                if (res.data.languages && res.data.languages.length) {
                    this.languages = res.data.languages
                }
                if (res.data.references && res.data.references.length) {
                    this.references = res.data.references
                }
                console.log('this.references', this.references)
            } catch (error) {
                ref.alert(error, 'error')
            }
            finally {
                ref.wait_me('.wait_otherInfo', 'hide')
            }
        },
        previous() {
            // this.$emit('tabIndex', this.tabId - 1)
            this.$emit('tabIndex', { tabId: this.tabId - 1, id: this.jobApplicantInfo.id })
        },
    },
    created: async function () {
        this.setup_urls();
        this.job_vacancy_id = this.$route.params.job_id
    },
    mounted: async function () {
        this.get_other_info_init_data();
        // if (this.$route.params.id != undefined && this.$route.name === 'EditApplicant') {
        //     this.get_other_info_data()
        // }

        if (this.jobApplicantInfo) {
            if (this.jobApplicantInfo.employee)
                this.get_other_info_data(this.jobApplicantInfo.employee.id)
        }
    },
}
</script>

<style scoped>
.form-control {
    padding: 0 0 0 8px !important;
    font-size: 0.8rem !important;
    height: 26px !important;
    line-height: 3;
}

.row-height {
    height: 56px !important;
}

.validation-border {
    border: 2px solid red;
}

.remove-btn-margin {
    margin-right: 5px;
    height: 24px;
    margin-left: 20px;
}

.add-item-btn {
    height: 24px;
}

.add-more-btn {
    margin-left: 51px;
}

.btn-right {
    float: right;
}

.btn-left {
    float: right;
    margin-right: 5px;
}

.form-group {
    margin-bottom: 10px !important;
}
</style>