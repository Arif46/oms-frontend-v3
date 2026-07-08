<template>
    <div class="wait_me">
        <form>

            <div class="row mb-3">
                <div class="col-md-12 bg-label-primary">
                    <h6 class="mb-2 mt-2">Education Qualification</h6>
                </div>
            </div>

            <div class="row mb-2">
                <div class="col-md-12">
                    <div class="row">
                        <div class="col-md-4 form-group">
                            <label class="form-label">Education Degree <span class="text-danger">*</span></label>
                            <treeselect :options="education_levels" placeholder="Select Education Level"
                                v-model="education.course_level_id" id="course_level_id" />
                        </div>
                        <div class="col-md-4">
                            <ValidationProvider name="Group Or Concentration" vid="edu_group_or_concentration"
                                rules="required">
                                <div class="form-group" slot-scope="{ valid, errors }">
                                    <label class="form-label">Group Or Course Title <span
                                            class="text-danger">*</span></label>
                                    <input type="text" id="edu_group_or_concentration" class="form-control phone-mask"
                                        placeholder="Enter Group Or Course Title"
                                        v-model="education.edu_group_or_concentration"
                                        :state="errors[0] ? false : (valid ? true : null)"
                                        :class="errors[0] ? 'validation-border' : ''" />
                                </div>
                            </ValidationProvider>
                        </div>
                        <div class="col-md-4">
                            <ValidationProvider name="Institute Name" vid="institute_name" rules="required">
                                <div class="form-group" slot-scope="{ valid, errors }">
                                    <label class="form-label">Institute Name <span class="text-danger">*</span></label>
                                    <input type="text" id="institute_name" class="form-control phone-mask"
                                        placeholder="Enter Your Institute Name" v-model="education.institute_name"
                                        :state="errors[0] ? false : (valid ? true : null)"
                                        :class="errors[0] ? 'validation-border' : ''" />
                                </div>
                            </ValidationProvider>
                        </div>
                    </div>
                    <div class="row">
                        <div class="col-md-4">
                            <div class="row">
                                <div class="col-md-5" style="width: 36.66% !important;">
                                    <div style="margin-top: 20px; margin-left: 20px;">
                                        <input class="form-check-input" type="checkbox" id="is_foreign_institute"
                                            value="1" @change="check_institute($event, education)"
                                            v-model="education.is_foreign_institute">
                                        <label class="form-check-label font-size-12 ml-1"
                                            :for="'Foreign'">Foreign Institute</label>
                                    </div>
                                </div>
                                <div style="width: 63.333333% !important;" class="col-md-7 form-group"
                                    v-if="education.is_foreign_institute === 1">
                                    <label class="form-label">Foreign Institute Country <span
                                            class="text-danger">*</span></label>
                                    <treeselect :options="countries" placeholder="Select Foreign Institute Country"
                                        v-model="education.institute_country_id" id="institute_country_id" />
                                </div>
                            </div>
                        </div>
                        <div class="col-md-3">
                            <div class="row">
                                <div class="col-md-6">
                                    <ValidationProvider name="Year Of Passing" vid="year_of_passing"
                                        :rules="`required|numeric|min_value:1980|max_value:${currentYear}`">
                                        <div class="form-group" slot-scope="{ valid, errors }">
                                            <label class="form-label">Passing Year <span
                                                    class="text-danger">*</span></label>
                                            <input type="number" id="year_of_passing"
                                                class="form-control phone-mask" placeholder="Year Of Passing"
                                                v-model="education.year_of_passing"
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
                                            <input type="number" id="duration"
                                                class="form-control phone-mask" placeholder="Duration"
                                                v-model="education.duration"
                                                :state="errors[0] ? false : (valid ? true : null)"
                                                :class="errors[0] ? 'validation-border' : ''" />
                                        </div>
                                    </ValidationProvider>
                                </div>
                            </div>
                        </div>
                        <div class="col-md-5">
                            <div class="row">
                                <div class="col-md-4 form-group">
                                    <label class="form-label">Result Type <span class="text-danger">*</span></label>
                                    <treeselect :options="result_types" placeholder="Select Result Type"
                                        v-model="education.result_type_id" />
                                </div>
                                <div class="col-md-4" v-if="education.result_type_id === 37">
                                    <ValidationProvider name="Marks" vid="marks" rules="required|numeric">
                                        <div class="form-group" slot-scope="{ valid, errors }">
                                            <label class="form-label" for="basic-default-phone">Marks <span
                                                    class="text-danger">*</span></label>
                                            <input type="number" id="basic-default-phone"
                                                class="form-control phone-mask" placeholder="Enter Your Marks"
                                                v-model="education.marks" :state="errors[0] ? false : (valid ? true : null)"
                                                :class="errors[0] ? 'validation-border' : ''" />
                                        </div>
                                    </ValidationProvider>
                                </div>
                                <div class="col-md-4" v-if="education.result_type_id === 38">
                                    <ValidationProvider name="Grade" vid="grade" rules="required|numeric">
                                        <div class="form-group" slot-scope="{ valid, errors }">
                                            <label class="form-label" for="basic-default-phone">Grade <span
                                                    class="text-danger">*</span></label>
                                            <input type="number" id="basic-default-phone"
                                                class="form-control phone-mask" placeholder="Enter Your Grade"
                                                v-model="education.grade" :state="errors[0] ? false : (valid ? true : null)"
                                                :class="errors[0] ? 'validation-border' : ''" />
                                        </div>
                                    </ValidationProvider>
                                </div>
                                <div class="col-md-4" v-if="education.result_type_id === 38">
                                    <ValidationProvider name="Grade Scale" vid="grade_scale" rules="required|numeric">
                                        <div class="form-group" slot-scope="{ valid, errors }">
                                            <label class="form-label" for="basic-default-phone">Grade Scale <span
                                                    class="text-danger">*</span></label>
                                            <input type="number" id="basic-default-phone"
                                                class="form-control phone-mask" placeholder="Enter Your Grade Scale"
                                                v-model="education.grade_scale"
                                                :state="errors[0] ? false : (valid ? true : null)"
                                                :class="errors[0] ? 'validation-border' : ''" />
                                        </div>
                                    </ValidationProvider>
                                </div>
                            </div>
                        </div>
                        <div class="col-md-4">
                            <div class="form-group">
                                <label for="formFile" class="form-label">Upload Certificate</label>
                                <input type="file" @change="getAttachments($event)" id="formFile" class="form-control">
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="row mt-2">
                <div class="col-md-12 text-right">
                    <button type="button" @click="closeModal()" class="btn btn-danger btn-xs mr-2">
                        Cancel
                    </button>
                    <button type="button" @click="updateData()" class="btn btn-success btn-xs">
                        Save
                    </button>
                </div>
            </div>
        </form>
    </div>
</template>

<script>
import Treeselect from "@riophae/vue-treeselect";

export default {
    name: "EducationModal",
    props: ['jobApplicantInfo', 'education'],
    components: {
        Treeselect
    },
    data() {
        return {
            checked: false,
            job_vacancy_id: "",
            currentYear: "",
            countries: [],
            education_levels: [],
            education_degrees: [],
            result_types: [],
            education_degree_list: [],
        }
    },
    methods: {
        closeModal: function () {
            this.$emit('educationModalToggle')
            this.$emit('getApplicantById')
        },
        check_institute(event, item) {
            if (event.target.checked === true) {
                item.is_foreign_institute = 1
            } else {
                item.is_foreign_institute = null
            }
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
        getAttachments(e){
            this.education.file = e.target.files[0];
        },
        updateData: async function () {
            let ref = this;
            let jq = ref.jq();
            
            let formData = new FormData();
            Object.entries(this.education).map((item) => {
                console.log('item', item)
                formData.append(item[0], item[1])
            })
            formData.append('employee_id', this.jobApplicantInfo.id)

            ref.wait_me('.wait_me')
            
            jq.ajax({
                url: this.base_url + '/api/v1/client/ajax/add_or_update_employee_education_single',
                data: formData,
                cache: false,
                contentType: false,
                processData: false,
                type: 'POST',
                success: function ( res ) {
                    ref.alert(res.msg)
                    ref.closeModal()
                    ref.wait_me('.wait_me', 'hide')
                }
            })
        },
        // updateData: async function () {
        //     let ref = this;
        //     let url = ref.apiUrl("api/v1/client/ajax/add_or_update_employee_education");
        //     let jq = ref.jq();
        //     try {
        //         const params = Object.assign(this.education, { employee_id: this.jobApplicantInfo.id })
        //         let res = await jq.post(url, params);
        //         ref.alert(res.msg)
        //         this.closeModal()
        //     } catch (err) {
        //         ref.alert(ref.err_msg(err), "error");
        //     }
        // },
    },
    created: function () {
        this.setup_urls();
    },
    mounted: function () {
        const d = new Date();
        this.currentYear = d.getFullYear();
        this.get_education_training_init_data();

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