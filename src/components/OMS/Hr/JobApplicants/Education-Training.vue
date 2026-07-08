<template>
    <div>
        <form>

            <div class="row mb-3">
                <!-- <div class="col-md-12">
                    <h6 class="mb-0">Education Qualification <span class="text-danger">*</span></h6>
                    <hr class="mt-0 mb-0">
                </div> -->
                <div class="col-md-12 bg-label-primary">
                    <h6 class="mb-2 mt-2">Education Qualification</h6>
                </div>
            </div>

            <div class="row mb-2" v-for="(item, index) in educations" :key="'education' + index">
                <div class="col-md-11">
                    <div class="row">
                        <div class="col-md-4 form-group">
                            <label class="form-label">Education Degree <span class="text-danger">*</span></label>
                            <treeselect :options="education_levels" placeholder="Select Education Level"
                                v-model="item.course_level_id" :id="'education' + index" />
                        </div>
                        <div class="col-md-4">
                            <ValidationProvider name="Group Or Concentration" vid="edu_group_or_concentration"
                                rules="required">
                                <div class="form-group" slot-scope="{ valid, errors }">
                                    <label class="form-label">Group Or Course Title <span
                                            class="text-danger">*</span></label>
                                    <input type="text" :id="'education' + index" class="form-control phone-mask"
                                        placeholder="Enter Group Or Course Title"
                                        v-model="item.edu_group_or_concentration"
                                        :state="errors[0] ? false : (valid ? true : null)"
                                        :class="errors[0] ? 'validation-border' : ''" />
                                </div>
                            </ValidationProvider>
                        </div>
                        <div class="col-md-4">
                            <ValidationProvider name="Institute Name" vid="institute_name" rules="required">
                                <div class="form-group" slot-scope="{ valid, errors }">
                                    <label class="form-label">Institute Name <span class="text-danger">*</span></label>
                                    <input type="text" :id="'education' + index" class="form-control phone-mask"
                                        placeholder="Enter Your Institute Name" v-model="item.institute_name"
                                        :state="errors[0] ? false : (valid ? true : null)"
                                        :class="errors[0] ? 'validation-border' : ''" />
                                </div>
                            </ValidationProvider>
                        </div>
                        <!-- <div class="col-md-4">
                            <div class="form-group">
                                <label for="EduFile" class="form-label">Upload Certificate</label>
                                <input type="file" @change="getAttachments($event, index)" id="EduFile" class="form-control">
                            </div>
                        </div> -->
                    </div>
                    <div class="row">
                        <div class="col-md-4">
                            <div class="row">
                                <div class="col-md-5" style="width: 36.66% !important;">
                                    <div style="margin-top: 20px; margin-left: 20px;">
                                        <input class="form-check-input" type="checkbox" :id="'Foreign' + index"
                                            value="1" @change="check_institute($event, item)"
                                            v-model="item.is_foreign_institute">
                                        <label class="form-check-label font-size-12 ml-1"
                                            :for="'Foreign' + index">Foreign Institute</label>
                                    </div>
                                </div>
                                <div style="width: 63.333333% !important;" class="col-md-7 form-group"
                                    v-if="item.is_foreign_institute === 1">
                                    <label class="form-label">Foreign Institute Country <span
                                            class="text-danger">*</span></label>
                                    <treeselect :options="countries" placeholder="Select Foreign Institute Country"
                                        v-model="item.institute_country_id" :id="'education' + index" />
                                </div>
                            </div>
                        </div>
                        <div class="col-md-4">
                            <div class="row">
                                <div class="col-md-6">
                                    <ValidationProvider name="Year Of Passing" vid="year_of_passing"
                                        :rules="`required|numeric|min_value:1980|max_value:${currentYear}`">
                                        <div class="form-group" slot-scope="{ valid, errors }">
                                            <label class="form-label">Passing Year <span
                                                    class="text-danger">*</span></label>
                                            <input type="number" :id="'education' + index"
                                                class="form-control phone-mask" placeholder="Year Of Passing"
                                                v-model="item.year_of_passing"
                                                :state="errors[0] ? false : (valid ? true : null)"
                                                :class="errors[0] ? 'validation-border' : ''" />
                                        </div>
                                    </ValidationProvider>
                                </div>
                                <div class="col-md-6">
                                    <ValidationProvider name="Duration" vid="duration" rules="required|numeric">
                                        <div class="form-group" slot-scope="{ valid, errors }">
                                            <label class="form-label">Duration <span
                                                    class="text-danger">*</span></label>
                                            <input type="number" :id="'education' + index"
                                                class="form-control phone-mask" placeholder="Duration"
                                                v-model="item.duration"
                                                :state="errors[0] ? false : (valid ? true : null)"
                                                :class="errors[0] ? 'validation-border' : ''" />
                                        </div>
                                    </ValidationProvider>
                                </div>
                            </div>
                        </div>
                        <div class="col-md-4">
                            <div class="row">
                                <div class="col-md-4 form-group">
                                    <label class="form-label">Result Type <span class="text-danger">*</span></label>
                                    <treeselect :options="result_types" placeholder="Select Result Type"
                                        v-model="item.result_type_id" />
                                </div>
                                <div class="col-md-4" v-if="item.result_type_id === 37">
                                    <ValidationProvider name="Marks" vid="marks" rules="">
                                        <div class="form-group">
                                            <label class="form-label" for="basic-default-phone">Marks <span
                                                    class="text-danger">*</span></label>
                                            <input type="number" id="basic-default-phone"
                                                class="form-control phone-mask" placeholder="Enter Your Marks"
                                                v-model="item.marks" />
                                        </div>
                                    </ValidationProvider>
                                </div>
                                <div class="col-md-4" v-if="item.result_type_id === 38">
                                    <ValidationProvider name="Grade" vid="grade" rules="">
                                        <div class="form-group">
                                            <label class="form-label" for="basic-default-phone">Grade <span
                                                    class="text-danger">*</span></label>
                                            <input type="number" id="basic-default-phone"
                                                class="form-control phone-mask" placeholder="Enter Your Grade"
                                                v-model="item.grade" />
                                        </div>
                                    </ValidationProvider>
                                </div>
                                <div class="col-md-4" v-if="item.result_type_id === 38">
                                    <ValidationProvider name="Grade Scale" vid="grade_scale" rules="">
                                        <div class="form-group">
                                            <label class="form-label" for="basic-default-phone">Grade Scale <span
                                                    class="text-danger">*</span></label>
                                            <input type="number" id="basic-default-phone"
                                                class="form-control phone-mask" placeholder="Enter Your Grade Scale"
                                                v-model="item.grade_scale"/>
                                        </div>
                                    </ValidationProvider>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="col-md-1 d-flex align-items-center">
                    <button v-if="educations.length > 1" @click="remove(item)" type="button" title="Remove"
                        class="btn btn-danger btn-xs remove-btn-margin"
                        :class="educations.length - 1 != index ? 'add-more-btn' : ''">
                        <i class="fa fa-times" style="line-height: 1.8;"></i>
                    </button>
                    <button v-if="educations.length - 1 == index" @click="add_more()" type="button" title="Add"
                        class="btn btn-label-secondary btn-xs add-item-btn"
                        :class="educations.length == 1 ? 'add-more-btn' : ''">
                        <i class="fa fa-plus" style="line-height: 1.8;"></i>
                    </button>
                </div>
                <div class="col" v-if="educations.length != index + 1">
                    <hr style="height: 2px" />
                </div>
            </div>


            <!-- Start Employee Training -->
            <div class="row mb-2 mt-3">
                <div class="col-md-12 bg-label-primary">
                    <div class="row p-1 text-black">
                        <div class="col-md-11">
                            <h6 class="mb-1 mt-1">Employee Training</h6>
                        </div>
                        <div class="col-md-1 text-right">
                            <i class="fa fa-plus hand" v-if="!employee_trainings.length" @click="add_more_training()"></i>
                        </div>
                    </div>
                </div>
            </div>

            <div class="row mb-2" v-for="(training, indexTraning) in employee_trainings" :key="indexTraning">
                <div class="col-md-11">
                    <div class="row">
                        <div class="col-md-7">
                            <div class="row">
                                <div class="col-md-4">
                                    <ValidationProvider name="Training Title" vid="training_title" rules="">
                                        <div class="form-group" slot-scope="{ valid, errors }">
                                            <label class="form-label">Training Title</label>
                                            <input type="text" :id="'training' + indexTraning"
                                                class="form-control phone-mask" placeholder="Enter Your Training Title"
                                                v-model="training.training_title"
                                                :state="errors[0] ? false : (valid ? true : null)"
                                                :class="errors[0] ? 'validation-border' : ''" />
                                        </div>
                                    </ValidationProvider>
                                </div>
                                <div class="col-md-4">
                                    <ValidationProvider name="Institute" vid="institute" rules="">
                                        <div class="form-group" slot-scope="{ valid, errors }">
                                            <label class="form-label">Institute</label>
                                            <input type="text" :id="'training' + indexTraning"
                                                class="form-control phone-mask" placeholder="Enter Your Institute"
                                                v-model="training.institute"
                                                :state="errors[0] ? false : (valid ? true : null)"
                                                :class="errors[0] ? 'validation-border' : ''" />
                                        </div>
                                    </ValidationProvider>
                                </div>
                                <div class="col-md-4">
                                    <label class="form-label">Country</label>
                                    <treeselect :options="countries" placeholder="Select Country"
                                        v-model="training.country_id" :id="'training' + indexTraning" />
                                </div>
                            </div>
                            <div class="row">
                                <div class="col-md-3">
                                    <ValidationProvider name="Training Year" vid="training_year"
                                        :rules="`numeric|max_value:${currentYear}`">
                                        <div class="form-group" slot-scope="{ valid, errors }">
                                            <label class="form-label">Training Year</label>
                                            <input type="number" class="form-control phone-mask"
                                                placeholder="Enter Your Training Year" v-model="training.training_year"
                                                :state="errors[0] ? false : (valid ? true : null)"
                                                :class="errors[0] ? 'validation-border' : ''" />
                                        </div>
                                    </ValidationProvider>
                                </div>
                                <div class="col-md-3">
                                    <ValidationProvider name="Duration" vid="duration" rules="numeric">
                                        <div class="form-group" slot-scope="{ valid, errors }">
                                            <label class="form-label">Duration</label>
                                            <input type="number" :id="'training' + indexTraning"
                                                class="form-control phone-mask" placeholder="Enter Duration"
                                                v-model="training.duration"
                                                :state="errors[0] ? false : (valid ? true : null)"
                                                :class="errors[0] ? 'validation-border' : ''" />
                                        </div>
                                    </ValidationProvider>
                                </div>
                                <div class="col-md-6">
                                    <ValidationProvider name="Location" vid="location" rules="">
                                        <div class="form-group" slot-scope="{ valid, errors }">
                                            <label class="form-label">Location</label>
                                            <input type="text" :id="'training' + indexTraning"
                                                class="form-control phone-mask" placeholder="Enter Location"
                                                v-model="training.location"
                                                :state="errors[0] ? false : (valid ? true : null)"
                                                :class="errors[0] ? 'validation-border' : ''" />
                                        </div>
                                    </ValidationProvider>
                                </div>
                            </div>
                        </div>
                        <div class="col-md-5">
                            <ValidationProvider name="Description" vid="description" rules="">
                                <div class="form-group" slot-scope="{ valid, errors }">
                                    <label class="form-label">Description</label>
                                    <textarea style="height: 81px !important;" rows="5" class="form-control"
                                        :id="'training' + indexTraning" placeholder="Enter Description"
                                        v-model="training.description"
                                        :state="errors[0] ? false : (valid ? true : null)"
                                        :class="errors[0] ? 'validation-border' : ''"></textarea>
                                </div>
                            </ValidationProvider>
                        </div>
                        <!-- <div class="col-md-4">
                            <div class="form-group">
                                <label for="formFile" class="form-label">Upload Certificate</label>
                                <input type="file" @change="getTrainingAttachments($event, indexTraning)" id="formFile" class="form-control">
                            </div>
                        </div> -->
                    </div>
                </div>
                <div class="col-md-1 d-flex align-items-center">
                    <button @click="remove_training(training)"
                        title="Remove" class="btn btn-danger btn-xs mr-1">
                        <i class="fa fa-times" style="line-height: 1.7;"></i>
                    </button>
                    <button v-if="employee_trainings.length - 1 == indexTraning" @click="add_more_training()"
                        title="Add" class="btn btn-label-secondary btn-xs">
                        <i class="fa fa-plus" style="line-height: 1.7;"></i>
                    </button>
                </div>
                <div class="col" v-if="employee_trainings.length != indexTraning + 1">
                    <hr style="height: 2px" />
                </div>
            </div>
            <!-- End Employee Training -->

            <div class="row mt-2">
                <div class="col-md-4">
                    <button @click="previous()" type="button" class="btn btn-light btn-xs">
                        <i class="fa fa-angle-left"></i>
                        Previous
                    </button>
                </div>
                <div class="col-md-4 offset-4">
                    <button type="button" @click="add_education_training('next')"
                        class="btn btn-success btn-xs btn-right">
                        Save & Next
                    </button>
                    <button type="button" @click="add_education_training('')" class="btn btn-label-secondary btn-xs btn-left">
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
    name: "EducationTraining",
    props: ['tabId', 'jobApplicantInfo'],
    components: {
        Treeselect
    },
    data() {
        return {
            checked: false,
            trainingExpand: false,
            job_vacancy_id: "",
            currentYear: "",
            countries: [],
            education_levels: [],
            education_degrees: [],
            result_types: [],
            education_degree_list: [],
            educations: [
                {
                    institute_country_id: null,
                    course_level_id: null,
                    course_name: null,
                    edu_group_or_concentration: "",
                    institute_name: "",
                    is_foreign_institute: null,
                    result_type_id: null,
                    marks: null,
                    grade: null,
                    grade_scale: null,
                    year_of_passing: null,
                    duration: null,
                    file: null
                }
            ],
            employee_trainings: []
        }
    },
    methods: {
        toggleTraingExpand: function() {
            this.trainingExpand = !this.trainingExpand
        },
        getDegree(id) {
            const obj = this.education_degree_list.filter(item => item.parent_id === id);
            this.education_degrees = [];
            this.education_degrees = obj;
        },
        check_institute(event, item) {
            if (event.target.checked === true) {
                item.is_foreign_institute = 1
            } else {
                item.is_foreign_institute = null
            }
        },
        add_more() {
            this.educations.push({
                institute_country_id: null,
                course_level_id: null,
                course_name: null,
                edu_group_or_concentration: "",
                institute_name: "",
                is_foreign_institute: null,
                result_type_id: null,
                marks: null,
                grade: null,
                grade_scale: null,
                year_of_passing: null,
                duration: null,
                file: null
            })
        },
        remove(item) {
            const index = this.educations.indexOf(item);
            this.educations.splice(index, 1)
        },
        add_more_training() {
            this.employee_trainings.push({
                training_title: "",
                country_id: null,
                description: "",
                training_year: "",
                institute: "",
                duration: "",
                location: "",
                file: null
            })
        },
        remove_training(item) {
            const index = this.employee_trainings.indexOf(item);
            this.employee_trainings.splice(index, 1)
        },
        get_education_training_init_data: async function () {
            let ref = this;
            let url = ref.apiUrl('api/v1/client/ajax/education_training_init_data');
            let jq = ref.jq();

            try {
                let res = await jq.get(url);
                this.education_levels = res.data.edu_levels;
                this.education_degree_list = res.data.edu_degrees;
                this.result_types = res.data.result_types.map((item) => {
                    return {
                        id: item.id,
                        label: item.name
                    }
                })
                this.countries = res.data.country_list.map((item) => {
                    return {
                        id: item.id,
                        label: item.name
                    }
                })
            } catch (error) {
            }
        },
        getAttachments(e, index){
            this.educations[index].file = e.target.files[0]
        },
        getTrainingAttachments(e, index){
            this.employee_trainings[index].file = e.target.files[0]
        },
        // add_education_training: async function (val) {
        //     let ref = this;
        //     let jq = ref.jq();

        //     let formData = new FormData();
        //     this.educations.map((education, eduIndex) => {
        //         Object.entries(education).map((item, index) => {
        //             console.log('item', item)
        //             formData.append(`educations[`+ [eduIndex] + '][' + item[0] + ']', item[1])
        //         })
        //     })
        //     this.employee_trainings.map((training, trainingIndex) => {
        //         Object.entries(training).map((item, index) => {
        //             console.log('item', item)
        //             formData.append(`employee_trainings[`+ [trainingIndex] + '][' + item[0] + ']', item[1])
        //         })
        //     })
        //     formData.append('employee_id', this.jobApplicantInfo.id)

        //     jq.ajax({
        //         url: this.base_url + '/api/v1/client/ajax/add_education_training_data_multiple',
        //         data: formData,
        //         cache: false,
        //         contentType: false,
        //         processData: false,
        //         type: 'POST',
        //         success: function ( res ) {
        //             ref.alert(res.msg);
        //             if (val === 'next' && this.tabId < 5) {
        //                 this.$emit('tabIndex', { tabId: this.tabId + 1, id: this.jobApplicantInfo.id })
        //             } else {
        //                 this.$store.commit('siteInfo', { key: 'jobApplicantId', val: '' });
        //                 this.$router.push({
        //                     name: 'JobApplicants',
        //                     params: { job_id: this.job_vacancy_id }
        //                 });
        //             }
        //         }
        //     })
        // },
        add_education_training: async function (val) {
            let ref = this;
            let url = ref.apiUrl("api/v1/client/ajax/add_education_training_data");
            let jq = ref.jq();
            try {
                let res = await jq.post(url, { employee_id: this.jobApplicantInfo.employee_id, educations: this.educations, employee_trainings: this.employee_trainings });
                this.educations = res.data.employee_educations
                this.employee_trainings = res.data.employee_trainings
                ref.alert(res.msg);
                if (val === 'next' && this.tabId < 5) {
                    this.$emit('tabIndex', { tabId: this.tabId + 1, id: this.jobApplicantInfo.id })
                } else {
                    this.$store.commit('siteInfo', { key: 'jobApplicantId', val: '' });
                    this.$router.push({
                        name: 'JobApplicants',
                        params: { job_id: this.job_vacancy_id }
                    });
                }
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            } finally {
            }
        },
        get_education_training_data: async function (employeeId) {
            let ref = this;
            let url = ref.apiUrl("api/v1/client/ajax/education_training_data");
            let jq = ref.jq();
            let qstr = {
                id: employeeId
            };
            try {
                let res = await jq.get(url, qstr);
                if (res.data.employee_educations && res.data.employee_educations.length) {
                    this.educations = res.data.employee_educations
                }

                if (res.data.employee_trainings && res.data.employee_trainings.length) {
                    this.employee_trainings = res.data.employee_trainings
                }
            } catch (error) {
            }
        },
        previous() {
            // this.$emit('tabIndex', this.tabId - 1)
            this.$emit('tabIndex', { tabId: this.tabId - 1, id: this.jobApplicantInfo.id })
        },
    },
    created: function () {
        this.setup_urls();
        this.job_vacancy_id = this.$route.params.job_id
    },
    mounted: function () {
        const d = new Date();
        this.currentYear = d.getFullYear();
        this.get_education_training_init_data();
        // if (this.$route.params.id != undefined && this.$route.name === 'EditApplicant') {
        //     this.get_education_training_data()
        // }

        if (this.jobApplicantInfo) {
            if (this.jobApplicantInfo.employee)
                this.get_education_training_data(this.jobApplicantInfo.employee.id)
        }

    }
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
}

.add-item-btn {
    height: 24px;
}

.add-more-btn {
    margin-left: 28px;
}

.btn-right {
    float: right;
}

.btn-left {
    float: right;
    margin-right: 5px;
}
</style>