<template>
    <section class="sign-up">
        <div class="light-style customizer-hide">
            <div class="authentication-wrapper authentication-cover">
                <div class="authentication-inner row m-0">
                    <!-- /Left Text -->

                    <div class="row justify-content-md-center">
                        <div class=".offset-md-3 col-md-6 mt-3 mb-md-0">

                            <div>
                                <h3 class="text-center">Welcome to {{ cn(jobVacancyItem, 'company.company_name', 'loading...') }}.</h3>
                                <p class="text-center">
                                    Apply for the job to join our wonderful software team
                                </p>

                                <div class="card">
                                    <div class="card-body" id="add-applicant">
                                        <div class="row">
                                            <div class="col-md-12 mb-2">
                                                <div class="bg-label-primary p-2">

                                                    <h6 class="mb-0">Apply for the post of <strong>{{
                                                        cn(jobVacancyItem, 'job_title', 'loading...') }}</strong></h6>
                                                </div>
                                            </div>
                                        </div>

                                        <div class="mb-3 row g-2">

                                            <div class="col">
                                                <label class="form-label">
                                                    First Name <span class="text-danger">*</span>
                                                </label>
                                                <input type="text" v-model="applicant.first_name" class="form-control"
                                                    placeholder="First Name">
                                            </div>
                                            <div class="col">
                                                <label class="form-label">
                                                    Last Name <span class="text-danger">*</span>
                                                </label>
                                                <input type="text" v-model="applicant.last_name" class="form-control"
                                                    placeholder="Last Name">
                                            </div>
                                            <div class="col">
                                                <label class="form-label">
                                                    Nickname
                                                </label>
                                                <input type="text" v-model="applicant.nickname" class="form-control"
                                                    placeholder="Nickname Name" />
                                            </div>

                                        </div>

                                        <div class="mb-3 row g-3">
                                            <div class="col-5">
                                                <label class="form-label">Email <span class="text-danger">*</span></label>
                                                <input type="email" v-model="applicant.email" class="form-control"
                                                    placeholder="Enter Email" />
                                            </div>
                                            <div class="col-7">
                                                <label class="form-label">Phone <span class="text-danger">*</span></label>
                                                <div class="row g-2">
                                                    <div class="col-4">
                                                        <treeselect :options="countries"
                                                            v-model="applicant.primary_phone_country_id" />
                                                    </div>
                                                    <div class="col-8">
                                                        <input type="text" v-model="applicant.primary_phone"
                                                            class="form-control" placeholder="Primary Phone Number" />
                                                    </div>
                                                </div>

                                            </div>
                                        </div>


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

                                        <div class="mb-3">
                                            <label class="form-label" for="basic-default-name">Application Summary
                                                <span class="text-danger">*</span></label>
                                            <textarea class="form-control" name="address" id="" rows="5"
                                                style="height: 76px !important;" v-model="applicant.summary"
                                                placeholder="Enter Applicant Summary">
                                            </textarea>
                                        </div>

                                        <div class="mb-3 form-password-toggle">
                                            <label class="form-label" for="basic-default-phone">Upload CV
                                                <span class="text-danger">*</span>
                                            </label>
                                            <input type="file" name="cv" @change="change_file" class="form-control">
                                            <small class="mb-0 text-warning">
                                                <i class="fa fa-warning"></i>
                                                Allowed file format jpg, pdf, doc, docx, xls, xlsx or png. Max size 10MB
                                            </small>
                                        </div>

                                        <div class="row text-right mb-3">
                                            <div class="col-md-12">
                                                <button v-on:click="clearFormData()" type="button"
                                                    class="btn btn-light btn-sm btn-sm-custom mr-2">Clear</button>
                                                <button type="button" @click="store_applicant"
                                                    class="btn btn-label-secondary btn-sm btn-sm-custom">Submit</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <!-- /Left Text -->

                </div>
            </div>
        </div>
    </section>
</template>

<script>
import Treeselect from "@riophae/vue-treeselect";

export default {
    name: "ApplyJob",
    metaInfo: {
        titleTemplate: '%s | Apply for Job'
    },
    components: {
        Treeselect
    },
    data() {
        return {
            job_vacancy_id: null,
            applicant: {
                id: '',
                company_id: '',
                job_vacancy_id: '',
                first_name: '',
                last_name: '',
                nickname: '',
                summary: '',
                email: '',
                primary_phone: '',
                primary_phone_country_id: 50,
                cv: [],
            },
            checked: false,
            job_vacancy_id: "",
            currentYear: "",
            education_levels: [],
            education_degrees: [],
            result_types: [],
            education_degree_list: [],
            countries: [],
            jobVacancyItem: '',
            // showMessage: false,
            // form: {
            //     sign_up: {
            //         name: "",
            //         username: "",
            //         email: "",
            //         password: "",
            //         agree_to: ""
            //     },
            // },
        };
    },
    methods: {
        clearFormData: function () {
            this.applicant = {
                company_id: '',
                job_vacancy_id: '',
                first_name: '',
                last_name: '',
                nickname: '',
                summary: '',
                email: '',
                primary_phone: '',
                primary_phone_country_id: 50,
                cv: []
            }
        },
        change_file: function (e) {
            let ref = this;
            ref.applicant.cv = e.target.files[0];
        },
        post_sign_up: async function () {
            var ref = this;
            var url = ref.apiUrl("api/v1/client/sign-up");
            var jq = ref.jq();

            ref.wait_me(".sign-up-form");

            try {
                let res = await jq.post(url, ref.form.sign_up);
                this.form.sign_up = '';
                this.showMessage = true;
                ref.alert(res.msg);
            } catch (err) {
                this.showMessage = false;
                ref.alert(ref.err_msg(err), "error");
            } finally {
                ref.wait_me(".sign-up-form", "hide");
            }
        },
        getJobVacancyById: async function (jobId) {
            let ref = this;
            let jq = ref.jq();
            try {
                let qstr = { id: jobId }
                let res = await jq.get(ref.apiUrl("api/v1/get_job_vacancy_by_id"), qstr);
                this.jobVacancyItem = res.data.jobVacancy
                if (res.data.jobVacancy) {
                    this.applicant.company_id = res.data.jobVacancy.company_id
                }
                ref.countries = res.data.countries;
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
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            }
        },
        store_applicant: function () {
            let ref = this;
            let jq = ref.jq();
            let url = ref.apiUrl("api/v1/store_applicant_data");

            ref.wait_me('#add-applicant');

            let form_data = new FormData();

            form_data.append('id', ref.applicant.id);
            form_data.append('company_id', ref.applicant.company_id);
            form_data.append('job_vacancy_id', ref.applicant.job_vacancy_id);
            form_data.append('summary', ref.applicant.summary)
            form_data.append('email', ref.applicant.email)
            form_data.append('cv', ref.applicant.cv);

            let primary_phone = ref.applicant.primary_phone.replace(/\s+/g, '');

            form_data.append('first_name', ref.applicant.first_name);
            form_data.append('last_name', ref.applicant.last_name);
            form_data.append('nickname', ref.applicant.nickname);
            form_data.append('primary_phone', primary_phone);
            form_data.append('primary_phone_country_id', ref.applicant.primary_phone_country_id);

            jq.ajax({
                type: "POST",
                enctype: 'multipart/form-data',
                url: url,
                data: form_data,
                processData: false,
                contentType: false,
                cache: false,
                timeout: 800000,
                success: function (res) {

                    ref.alert(res.msg);
                    ref.wait_me('#add-applicant', 'hide');
                    // ref.clearFormData()

                },
                error: function (err) {
                    ref.alert(ref.err_msg(err), "error");
                    ref.wait_me('#add-applicant', 'hide');
                }
            });
        },
    },
    created: function () {
        this.setup_urls();

        if (this.$route.params.job_id) {
            this.job_vacancy_id = this.hash_id(this.$route.params.job_id, false)[0];
            this.applicant.job_vacancy_id = this.hash_id(this.$route.params.job_id, false)[0]
            this.getJobVacancyById(this.hash_id(this.$route.params.job_id, false)[0]);
        }

        // this.add_applicant_init();
    },
};
</script>

<style scoped>
@import "../../static/frest/assets/vendor/css/pages/page-auth.css";
</style>
