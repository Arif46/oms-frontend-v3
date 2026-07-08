<template>
    <section>
        <main-layout>
            
          <div class="breadcrumb-wrapper mb-3">
              <span class="text-secondary text-bold-600">HR<i class='bx bxs-right-arrow-alt'></i></span>
              <span class="text-secondary">Recruitments<i class='bx bxs-right-arrow-alt'></i></span>
              <span class="text-dark">Add New Job</span>
          </div>

            <div class="card">
                <div class="d-flex">
                    <h5 style="width: 88%;" class="card-header">Recruitments</h5>
                    <router-link to="/configs/recruitments">
                        <button type="button" style="height:35px;" class="mt-3 btn btn-label-secondary btn-xs">
                            Recruitment List
                        </button>
                    </router-link>
                </div>
                <div id="wizard-property-listing" class="bs-stepper horizontal mt-2 linear">
                    <div class="bs-stepper-header">
                        <div :class="[ primary_info ? activeClass : '' ,'step']" data-target="#primary_information" style="width: 25%">
                            <button type="button" class="step-trigger" :aria-selected="[primary_info ? 'true': '']" disabled="disabled">
                              <span class="bs-stepper-circle">
                                  <i class="bx bx-user"></i>
                              </span>
                                <span class="bs-stepper-label">
                                  <span class="bs-stepper-title">Primary Info</span>
                              </span>
                            </button>
                        </div>
                        <div class="line"></div>
                        <div :class="[ job_info ? activeClass : '' ,'step']" data-target="#job_information" style="width: 25%">
                            <button type="button" class="step-trigger" style="margin: 0px 5px !important" :aria-selected="[job_info ? 'true': '']" disabled="disabled">
                              <span class="bs-stepper-circle">
                                  <i class='bx bx-briefcase-alt-2'></i>
                              </span>
                                <span class="bs-stepper-label">
                                  <span class="bs-stepper-title">Job Info</span>
                              </span>
                            </button>
                        </div>
                        <div class="line"></div>
                        <div :class="[ educational_info ? activeClass : '' ,'step']" data-target="#educational_information" style="width: 25%">
                            <button type="button" class="step-trigger" style="margin: 0px 5px !important" :aria-selected="[educational_info ? 'true': '']" disabled="disabled">
                              <span class="bs-stepper-circle">
                                  <i class='bx bxs-graduation'></i>
                              </span>
                                <span class="bs-stepper-label">
                                  <span class="bs-stepper-title">Educational Info</span>
                              </span>
                            </button>
                        </div>
                        <div class="line"></div>
                        <div class="line"></div>
                        <div :class="[ preview_info ? activeClass : '' ,'step']" data-target="#preview_area" style="width: 25%; margin-right:5px">
                            <button type="button" class="step-trigger" style="margin: 0px 5px !important" :aria-selected="[preview_info ? 'true': '']" disabled="disabled">
                              <span class="bs-stepper-circle">
                                  <i class='bx bxs-file-find'></i>
                              </span>
                                <span class="bs-stepper-label">
                                  <span class="bs-stepper-title">Preview And Complete</span>
                              </span>
                            </button>
                        </div>
                    </div>
                    <div class="bs-stepper-content">
                        <form id="wizard-property-listing-form" onsubmit="return false">
                            <!-- Personal Details -->
                            <div id="primary_information-details" class="content fv-plugins-bootstrap5 fv-plugins-framework" :class="[ primary_info ? 'active dstepper-block' : '']">
                                <div class="row g-3">

                                    <div class="col-3 mb-3">
                                        <label for="job_title">Job Title</label><span class="error">*</span>
                                        <input
                                            type="text"
                                            class="form-control"
                                            id="job_title"
                                            name="role-name"
                                            v-model="form_data.job_title"
                                            placeholder="Enter Job Title"
                                        />
                                    </div>
                                    <div class="col-3 mb-3">
                                        <label for="no_of_vacancy">No. of Vacancy</label><span class="error">*</span>
                                        <input
                                            type="number"
                                            class="form-control"
                                            id="no_of_vacancy"
                                            name="role-name"
                                            v-model="form_data.no_of_vacancies"
                                            placeholder="Enter No. of Vacancy"
                                        />
                                    </div>
                                    <div class="col-3 mb-3">
                                        <label for="job_category_id">Job Category</label><span class="error">*</span>
                                        <treeselect
                                            :options="list.job_categories"
                                            v-model="form_data.job_category_id"
                                            id="job_category_id"

                                        />
                                    </div>
                                    <div class="col-3 mb-3">
                                        <label for="job_category">Employment Status</label><span class="error">*</span>
                                        <treeselect
                                            :options="list.emp_statuses"
                                            v-model="form_data.employment_status"
                                            id="job_category"
                                        />
                                    </div>
                                    <div class="col-3 mb-3">
                                        <label for="no_of_vacancy">Application Deadline</label><span class="error">*</span>
                                        <div class="input-group">
                                            <flat-pickr class="form-control" v-model="form_data.application_deadline" :config="flatPickrConfigs.application_deadline" placeholder="Enter Application Deadline"></flat-pickr>
                                        </div>
                                    </div>

                                    <div class="col-3 mb-3">
                                        <label for="job_category">Resume Receiving Option</label><span class="error">*</span>
                                        <treeselect
                                            :options="list.resume_receives"
                                            v-model="form_data.resume_receiving_option"
                                            id="resume_receiving_option"
                                        />
                                    </div>

                                    <div class="col-6">
                                        <label for="special_instruction">Special Instruction</label>
                                        <textarea
                                            type="text"
                                            class="form-control"
                                            id="special_instruction"
                                            name="role-name"
                                            v-model="form_data.special_instruction"
                                        />
                                    </div>

                                    <div class="col-3 mb-3">
                                        <label for="required_photo">Required Photo</label> <br>
                                        <label class="switch switch-success">
                                            <input type="checkbox" id="required_photo" v-model="form_data.required_photo" class="switch-input" checked />
                                            <span class="switch-toggle-slider">
                                              <span class="switch-on">
                                                <i class="bx bx-check"></i>
                                              </span>
                                              <span class="switch-off">
                                                <i class="bx bx-x"></i>
                                              </span>
                                          </span>
                                        </label>
                                    </div>

                                    <div class="col-12 d-flex justify-content-between" @click="getPrevTab('primary_info')">
                                        <button class="btn-sm btn-label-secondary btn-prev" disabled="">
                                            <i class="bx bx-chevron-left bx-sm ms-sm-n2"></i>
                                            <span class="d-sm-inline-block d-none">Previous</span>
                                        </button>
                                        <button class="btn-sm btn-label-secondary btn-next" @click="getNextTab('primary_info')">
                                            <span class="d-sm-inline-block d-none me-sm-1">Save & Next</span>
                                            <i class="bx bx-chevron-right bx-sm me-sm-n2"></i>
                                        </button>
                                    </div>
                                </div>
                                <div></div>
                            </div>
                            <!-- job Details -->
                            <div id="job_information" class="content fv-plugins-bootstrap5 fv-plugins-framework" :class="[ job_info ? 'active dstepper-block' : '']">
                                <div class="row g-3">
                                    <div class="col-12" v-if="list.job_levels.length > 0">
                                        <div class="row">
                                            <h5 class="card-header" style="padding-left:13px; padding-bottom:5px">Job Level <span class="error">*</span></h5>
                                            <div class="col-md-2" v-for="(item, index) in list.job_levels" :key="index">
                                                <div class="form-check custom-option custom-option-basic">
                                                    <label class="custom-option-content"
                                                           :for="['job_level_'+index]">
                                                        <input name="customRadioTemp" class="form-check-input"
                                                               type="radio" v-model="form_data.job_level" :value="item.id" :id="['job_level_'+index]">
                                                        <span class="custom-option-header">
                                                        <span class="mb-0">{{ item.label }}</span>
                                                      </span>

                                                    </label>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="col-6">
                                        <label for="job_context">Job Context</label><span class="error">*</span>
                                        <textarea
                                            type="text"
                                            class="form-control"
                                            id="job_context"
                                            v-model="form_data.job_context"
                                        />
                                    </div>
                                    <div class="col-6">
                                        <label for="job_responsibility_id">Job Responsibilities</label><span class="error">*</span>
                                        <textarea
                                            type="text"
                                            class="form-control"
                                            id="job_responsibility_id"
                                            v-model="form_data.job_responsibilities"
                                        />
                                    </div>
                                    <div class="col-3 mb-3">
                                        <label for="workplace_id">Work Place</label><span class="error">*</span>
                                        <treeselect
                                            :options="list.work_places"
                                            v-model="form_data.workplace"
                                            id="workplace_id"
                                        />
                                    </div>
                                    <div class="col-3 mb-3">
                                        <label for="job_location_id">Job Location</label><span class="error">*</span>
                                        <treeselect
                                            :options="list.job_locations"
                                            v-model="form_data.job_location"
                                            id="job_location_id"
                                        />
                                    </div>
                                    <div class="col-3 mb-3">
                                        <label for="minimum_salary">Minimum Salary</label><span class="error">*</span>
                                        <input
                                            type="number"
                                            class="form-control"
                                            id="minimum_salary"
                                            v-model="form_data.min_salary"
                                        />
                                    </div>
                                    <div class="col-3 mb-3">
                                        <label for="maximum_salary">Maximum Salary</label><span class="error">*</span>
                                        <input
                                            type="number"
                                            class="form-control"
                                            id="maximum_salary"
                                            v-model="form_data.max_salary"
                                        />
                                    </div>
                                    <div class="col-6">
                                        <label for="additional_salary_info">Additional Salary Info</label>
                                        <textarea
                                            type="text"
                                            class="form-control"
                                            id="additional_salary_info"
                                            v-model="form_data.additional_salary_info"
                                        />
                                    </div>
                                    <div class="col-6">
                                        <div class="row">
                                            <div class="col-6">
                                                <label for="show_salary_range">Show Salary Range</label> <br>
                                                <label class="switch switch-success">
                                                    <input type="checkbox" id="show_salary_range" v-model="form_data.show_salary_range" class="switch-input" />
                                                    <span class="switch-toggle-slider">
                                                      <span class="switch-on">
                                                        <i class="bx bx-check"></i>
                                                      </span>
                                                      <span class="switch-off">
                                                        <i class="bx bx-x"></i>
                                                      </span>
                                                  </span>
                                                </label>
                                            </div>
                                            <div class="col-6">
                                                <label for="salary_negotiable">Salary Negotiable</label> <br>
                                                <label class="switch switch-success">
                                                    <input type="checkbox" id="salary_negotiable" v-model="form_data.salary_negotiable" class="switch-input" />
                                                    <span class="switch-toggle-slider">
                                                      <span class="switch-on">
                                                        <i class="bx bx-check"></i>
                                                      </span>
                                                      <span class="switch-off">
                                                        <i class="bx bx-x"></i>
                                                      </span>
                                                  </span>
                                                </label>
                                            </div>
                                        </div>
                                    </div>

                                    <div class="col-12 d-flex justify-content-between">
                                        <button class="btn-sm btn-label-secondary btn-prev" @click="getPrevTab('job_info')">
                                            <i class="bx bx-chevron-left bx-sm ms-sm-n2"></i>
                                            <span class="d-sm-inline-block d-none">Previous</span>
                                        </button>
                                        <button class="btn-sm btn-label-secondary btn-next" @click="getNextTab('job_info')">
                                            <span class="d-sm-inline-block d-none me-sm-1">Save & Next</span>
                                            <i class="bx bx-chevron-right bx-sm me-sm-n2"></i>
                                        </button>
                                    </div>
                                </div>
                                <div></div>
                            </div>
                            <!-- education -->
                            <div id="educational_information" class="content fv-plugins-bootstrap5 fv-plugins-framework" :class="[ educational_info ? 'active dstepper-block' : '']">
                                <div class="col-12">
                                    <table class="table">
                                        <thead>
                                        <tr>
                                            <th style="width: 52% !important;padding-left: 0px;">Degree Level<span class="error">*</span></th>
                                            <th style="padding-left: 0px">Degree Name<span class="error">*</span></th>
                                            <th>Action</th>
                                        </tr>
                                        </thead>
                                        <tbody>
                                        <tr v-for="(item, index) in form_data.edu_qualifications" :key="index">
                                            <td style="padding-left:0; border:none">
                                                <treeselect
                                                    :options="list.edu_levels"
                                                    v-model="item.degree_level_id"
                                                    :id="'degree_level_id_'+index"
                                                    @input="getEduNameList(index)"
                                                />
                                            </td>
                                            <td style="padding-left:0; border:none">
                                                <treeselect
                                                    :options="get"
                                                    v-model="item.degree_name_id"
                                                    :id="'degree_name_id_'+index"
                                                />
                                            </td>
                                            <td style="border:none">
                                                <button v-if="index === form_data.edu_qualifications.length - 1" type="button" class="btn btn-label-secondary" @click="add_row()"><i class="fa fa-plus"></i></button>
                                                <button v-if="((index !== form_data.edu_qualifications.length -1) && (form_data.edu_qualifications.length > 1))" type="button" class="btn btn-danger" @click="delete_row(index)"><i class="fa fa-trash"></i></button>
                                            </td>
                                        </tr>
                                        </tbody>
                                    </table>
                                </div>
                                <div class="row g-3">
                                    <div class="col-6">
                                        <label for="preferred_edu_institute_id">Preferred Educational Institution</label>
                                        <input
                                            type="text"
                                            class="form-control"
                                            v-model="form_data.preferred_edu_institute"
                                            id="preferred_edu_institute_id"
                                        />
                                    </div>
                                    <div class="col-6"></div>
                                    <div class="col-6">
                                        <label for="others_edu_qualification_id">Other Educational Qualification</label>
                                        <textarea
                                            class="form-control"
                                            id="others_edu_qualification_id"
                                            v-model="form_data.others_edu_qualification"
                                        />
                                    </div>
                                    <div class="col-6">
                                        <label for="training_and_trade_course_id">Training And Trade Course</label>
                                        <textarea
                                            class="form-control"
                                            id="training_and_trade_course_id"
                                            v-model="form_data.training_and_trade_course"
                                        />
                                    </div>
                                    <div class="col-6">
                                        <label for="professional_certification_id">Professional Certifications</label>
                                        <textarea
                                            class="form-control"
                                            id="professional_certification_id"
                                            v-model="form_data.professional_certification"
                                        />
                                    </div>
                                    <div class="col-6">
                                        <label for="area_of_experience_id">Area of experiance</label>
                                        <textarea
                                            type="text"
                                            class="form-control"
                                            id="area_of_experience_id"
                                            v-model="form_data.area_of_experience"
                                        />
                                    </div>
                                    <div class="col-6">
                                        <label for="skills_id">Skills</label>
                                        <textarea
                                            type="text"
                                            class="form-control"
                                            id="skills_id"
                                            v-model="form_data.skills"
                                        />
                                    </div>
                                    <div class="col-6">
                                        <label for="additional_requirement_id">Additional Requirements</label>
                                        <textarea
                                            type="text"
                                            class="form-control"
                                            id="additional_requirement_id"
                                            v-model="form_data.additional_requirement"
                                        />
                                    </div>
                                    <div class="col-6">
                                        <div class="row">
                                            <div class="col-6">
                                                <label for="salary_negotiable">Fresher can apply</label> <br>
                                                <label class="switch switch-success">
                                                    <input type="checkbox" id="is_apply_fresher_id" v-model="form_data.is_apply_fresher" class="switch-input" />
                                                    <span class="switch-toggle-slider">
                                                      <span class="switch-on">
                                                        <i class="bx bx-check"></i>
                                                      </span>
                                                      <span class="switch-off">
                                                        <i class="bx bx-x"></i>
                                                      </span>
                                                    </span>
                                                </label>
                                            </div>
                                            <div class="col-6">
                                                <label for="salary_negotiable">Experience Required</label> <br>
                                                <label class="switch switch-success">
                                                    <input type="checkbox" id="experience_required_id" v-model="form_data.experience_required" class="switch-input" />
                                                    <span class="switch-toggle-slider">
                                              <span class="switch-on">
                                                <i class="bx bx-check"></i>
                                              </span>
                                              <span class="switch-off">
                                                <i class="bx bx-x"></i>
                                              </span>
                                          </span>
                                                </label>
                                            </div>
                                        </div>
                                    </div>

                                    <div class="col-6" v-if="form_data.experience_required">
                                        <div class="row">
                                            <div class="col-6">
                                                <label for="min_year_experience_id">Minimum Year of Experience</label>
                                                <input
                                                    type="number"
                                                    class="form-control"
                                                    id="min_year_experience_id"
                                                    v-model="form_data.min_year_experience"
                                                />
                                            </div>
                                            <div class="col-6">
                                                <label for="max_year_experience_id">Maximum Year of Experience</label>
                                                <input
                                                    type="number"
                                                    class="form-control"
                                                    id="max_year_experience_id"
                                                    v-model="form_data.max_year_experience"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                    <div class="col-6">
                                        <label for="gender_id">Gender</label><span class="error">*</span>
                                        <treeselect
                                            :options="gender"
                                            v-model="form_data.gender"
                                            id="gender_id"
                                        />
                                    </div>
                                    <div class="col-6">
                                        <div class="row">
                                            <div class="col-6">
                                                <label for="min_age">Minimum Age</label>
                                                <input
                                                    type="number"
                                                    class="form-control"
                                                    id="min_age"
                                                    v-model="form_data.min_age"
                                                />
                                            </div>
                                            <div class="col-6">
                                                <label for="max_age">Maximum Age</label>
                                                <input
                                                    type="number"
                                                    class="form-control"
                                                    id="max_age"
                                                    v-model="form_data.max_age"
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div class="col-12 d-flex justify-content-between">
                                        <button class="btn-sm btn-label-secondary btn-prev" @click="getPrevTab('educational_info')">
                                            <i class="bx bx-chevron-left bx-sm ms-sm-n2"></i>
                                            <span class="d-sm-inline-block d-none">Previous</span>
                                        </button>
                                        <button class="btn-sm btn-label-secondary btn-next" @click="getNextTab('educational_info')">
                                            <span class="d-sm-inline-block d-none me-sm-1">Save & Next</span>
                                            <i class="bx bx-chevron-right bx-sm me-sm-n2"></i>
                                        </button>
                                    </div>
                                </div>
                                <div></div>
                            </div>
                            <!-- preview Details -->
                            <div id="preview_area" class="content fv-plugins-bootstrap5 fv-plugins-framework" :class="[ preview_info ? 'active dstepper-block' : '']">
                                <div class="row g-3" style="margin-bottom:16px">
                                    <h4 class="text-center">Primary Information</h4>
                                    <div class="col-md-6">
                                        <table class="table table-borderless">
                                            <tr>
                                                <th>Job Title:</th><td style="padding-left:10px">{{form_data.job_title}}</td>
                                            </tr>
                                            <tr>
                                                <th>Job Category:</th><td style="padding-left:10px">{{ getJobCategory(form_data.job_category_id) }}</td>
                                            </tr>
                                            <tr>
                                                <th>Application Deadline:</th><td style="padding-left:10px">{{form_data.application_deadline}}</td>
                                            </tr>
                                            <tr>
                                                <th>Special Instruction:</th><td style="padding-left:10px">{{form_data.special_instruction}}</td>
                                            </tr>
                                        </table>
                                    </div>
                                    <div class="col-md-6">
                                        <table class="table table-borderless">
                                            <tr>
                                                <th>No. of Vacancy:</th><td style="padding-left:10px">{{form_data.no_of_vacancies}}</td>
                                            </tr>
                                            <tr>
                                                <th>Employment Status:</th><td style="padding-left:10px">{{getEmpStatus(form_data.employment_status)}}</td>
                                            </tr>
                                            <tr>
                                                <th>Resume Receiving Option:</th><td style="padding-left:10px">{{getResumeReceive(form_data.resume_receiving_option)}}</td>
                                            </tr>
                                            <tr>
                                                <th>Required Photo:</th><td style="padding-left:10px">{{form_data.required_photo ? 'Yes':'No'}}</td>
                                            </tr>
                                        </table>
                                    </div>
                                </div>
                                <div class="row g-3" style="margin-bottom:16px">
                                    <h4 class="text-center">Job Information</h4>
                                    <div class="col-md-6">
                                        <table class="table table-borderless">
                                            <tr>
                                                <th>Job Level:</th><td style="padding-left:10px">{{getJobLevel(form_data.job_level)}}</td>
                                            </tr>
                                            <tr>
                                                <th>Job Context:</th><td style="padding-left:10px">{{form_data.job_context}}</td>
                                            </tr>
                                            <tr>
                                                <th>Work Place:</th><td style="padding-left:10px">{{getWorkPlace(form_data.workplace)}}</td>
                                            </tr>
                                            <tr>
                                                <th>Minimum Salary:</th><td style="padding-left:10px">{{form_data.min_salary}}</td>
                                            </tr>
                                            <tr>
                                                <th>Show Salary Range:</th><td style="padding-left:10px">{{form_data.show_salary_range ? 'Yes':'No'}}</td>
                                            </tr>
                                        </table>
                                    </div>
                                    <div class="col-md-6">
                                        <table class="table table-borderless">
                                            <tr>
                                                <th>Job Responsibilities:</th><td style="padding-left:10px">{{form_data.job_responsibilities}}</td>
                                            </tr>
                                            <tr>
                                                <th>Job Location:</th><td style="padding-left:10px">{{getJobLocation(form_data.job_location)}}</td>
                                            </tr>
                                            <tr>
                                                <th>Additional Salary:</th><td style="padding-left:10px">{{form_data.additional_salary_info}}</td>
                                            </tr>
                                            <tr>
                                                <th>Maximum Salary:</th><td style="padding-left:10px">{{form_data.max_salary}}</td>
                                            </tr>

                                            <tr>
                                                <th>Salary Negotiable:</th><td style="padding-left:10px">{{form_data.salary_negotiable ? 'Yes': 'No'}}</td>
                                            </tr>
                                        </table>
                                    </div>
                                </div>
                                <div class="row g-3" style="margin-bottom:16px">
                                    <h4 class="text-center">Education Information</h4>
                                    <div class="col-md-6">
                                        <table class="table table-borderless">
                                            <tr>
                                                <th>Preferred Educational Institution:</th><td style="padding-left:10px">{{form_data.preferred_edu_institute}}</td>
                                            </tr>
                                            <tr>
                                                <th>Other Educational Qualification:</th><td style="padding-left:10px">{{form_data.others_edu_qualification}}</td>
                                            </tr>
                                            <tr>
                                                <th>Professional Certifications:</th><td style="padding-left:10px">{{form_data.professional_certification}}</td>
                                            </tr>
                                            <tr>
                                                <th>Skills:</th><td style="padding-left:10px">{{form_data.skills}}</td>
                                            </tr>
                                            <tr>
                                                <th>Experience Required:</th><td style="padding-left:10px">{{form_data.experience_required ? 'Yes': 'No'}}</td>
                                            </tr>

                                            <tr>
                                                <th>Minimum Year of Experience:</th><td style="padding-left:10px">{{form_data.min_year_experience}}</td>
                                            </tr>
                                        </table>
                                    </div>
                                    <div class="col-md-6">
                                        <table class="table table-borderless">
                                            <tr>
                                                <th>Training And Trade Course:</th><td style="padding-left:10px">{{form_data.training_and_trade_course}}</td>
                                            </tr>
                                            <tr>
                                                <th>Area of experiance:</th><td style="padding-left:10px">{{form_data.area_of_experience}}</td>
                                            </tr>
                                            <tr>
                                                <th>Additional Requirements:</th><td style="padding-left:10px">{{form_data.additional_requirement}}</td>
                                            </tr>
                                            <tr>
                                                <th>Fresher can apply:</th><td style="padding-left:10px">{{form_data.is_apply_fresher ? 'Yes': 'No'}}</td>
                                            </tr>
                                            <tr>
                                                <th>Maximum Year of Experience:</th><td style="padding-left:10px">{{form_data.max_year_experience}}</td>
                                            </tr>
                                        </table>
                                    </div>
                                </div>
                                <div class="row g3" v-if="form_data.edu_qualifications[0].degree_level_id">
                                    <div class="col-md-12">
                                        <table class="table">
                                            <thead>
                                            <tr>
                                                <th>Degree Level</th>
                                                <th>Course Name</th>
                                            </tr>
                                            </thead>
                                            <tbody>
                                            <tr v-for="(item, index) in form_data.edu_qualifications" :key="index">
                                                <td>{{getEduLevel(item.degree_level_id)}}</td>
                                                <td>{{getEduName(item.degree_name_id)}}</td>
                                            </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                                <div class="row g-3">
                                    <div class="col-md-6">
                                        <table class="table table-borderless">
                                            <tr>
                                                <th>Gender:</th><td style="padding-left:10px">{{form_data.gender}}</td>
                                            </tr>
                                            <tr>
                                                <th>Minimum Age:</th><td style="padding-left:10px">{{form_data.min_age}}</td>
                                            </tr>
                                            <tr>
                                                <th>Maximum Age:</th><td style="padding-left:10px">{{form_data.max_age}}</td>
                                            </tr>
                                        </table>
                                    </div>
                                </div>
                                <div class="row g-3">
                                    <div class="col-12 d-flex justify-content-between">
                                        <button class="btn-sm btn-label-secondary btn-prev" @click="getPrevTab('preview_info')">
                                            <i class="bx bx-chevron-left bx-sm ms-sm-n2"></i>
                                            <span class="d-sm-inline-block d-none">Previous</span>
                                        </button>
                                        <button type="submit" @click="save_recruitment()" class="btn-sm btn-success btn-submit btn-next">Submit</button>
                                    </div>
                                </div>
                                <div></div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </main-layout>
    </section>
</template>
<script>
import MainLayout from '../../Partials/MainLayout.vue';
import Treeselect from '@riophae/vue-treeselect'
//import flatPickr from 'vue-flatpickr-component';
//import 'flatpickr/dist/flatpickr.css';
// import the styles
//import '@riophae/vue-treeselect/dist/vue-treeselect.css'

export default {
    name: 'Form',
    components:{
        MainLayout,
        Treeselect,
        //flatPickr
    },
    data(){
        return{
            activeClass: 'active',
            primary_info: true,
            job_info: false,
            educational_info: false,
            personal_info: false,
            preview_info: false,
            list:{
                job_categories:[],
                edu_levels:[],
                edu_names:[],
                edu_names_by_level:[],
                emp_statuses: [],
                resume_receives:[],
                job_levels:[],
                work_places:[],
                job_locations:[]
            },
            gender:[
                {
                    id: 'Male',
                    label: 'Male'
                },
                {
                    id: 'Female',
                    label: 'Female'
                }
            ],
            form_data:{
                id: null,
                job_title: null,
                no_of_vacancies: null,
                job_category_id: null,
                employment_status: null,
                application_deadline: null,
                resume_receiving_option: null,
                special_instruction: null,
                required_photo: null,
                job_level: null,
                job_context: null,
                job_responsibilities: null,
                workplace: null,
                job_location: null,
                min_salary: null,
                max_salary: null,
                show_salary_range: false,
                salary_negotiable: false,
                additional_salary_info: null,
                edu_qualifications: [
                    {
                        degree_level_id: null,
                        degree_name_id: null
                    }
                ],
                preferred_edu_institute: null,
                others_edu_qualification: null,
                training_and_trade_course: null,
                professional_certification: null,
                area_of_experience: null,
                skills: null,
                min_year_experience: null,
                max_year_experience: null,
                is_apply_fresher: null,
                experience_required: false,
                additional_requirement: null,
                gender: null,
                min_age: null,
                max_age: null
            },
            flatPickrConfigs: {
                application_deadline: {
                    minDate: 'today'
                }
            }
        }
    },
    computed: {
        treeselectEduNameList: function () {
            this.list.edu_names_by_level = []
            this.list.edu_names_by_level = this.list.edu_names.filter(item => item.parent_id === this.form_data.edu_qualifications[index].degree_level_id).map((item) => {
                return {
                    id: item.id,
                    label: item.label
                }
            })
        },
    },
    methods: {
        async getNextTab (tabId) {
            const check = await this.step_validation(tabId)
            if (tabId === 'primary_info') {
                if(check){
                    this.primary_info = false
                    this.job_info = true
                }
            } else if (tabId === 'job_info') {
                // const check = await this.step_validation(tabId)
                if(check){
                    this.job_info = false
                    this.educational_info = true
                }
            } else if (tabId === 'educational_info') {
                // const check = await this.step_validation(tabId)
                if (check){
                    this.educational_info = false
                    this.preview_info = true
                }
            }
        },
        step_validation: async function (step_id) {

            this.form_data.step_id = step_id

            let ref = this;
            let url = ref.apiUrl("api/v1/client/ajax/recruitment_step_validation");
            let jq = ref.jq();
            try {
                const res = await jq.post(url, this.form_data);
                if (res.success) return true
            } catch(err){
                ref.alert(ref.err_msg(err), "error");
                return false
            }
        },
        getPrevTab (tabId) {
            if (tabId === 'job_info') {
                this.job_info = false
                this.primary_info = true
            } else if (tabId === 'educational_info') {
                this.educational_info = false
                this.job_info = true
            }  else if (tabId === 'preview_info') {
                this.preview_info = false
                this.educational_info = true
            }
        },
        add_row () {
            this.form_data.edu_qualifications.push({
                degree_name_id: null,
                degree_level_id: null
            })
        },
        delete_row (index) {
            this.form_data.edu_qualifications.splice(index,1)
        },
        getEduNameList (index) {
            this.list.edu_names_by_level = []
            this.list.edu_names_by_level = this.list.edu_names.filter(item => item.parent_id === this.form_data.edu_qualifications[index].degree_level_id).map((item) => {
                return {
                    id: item.id,
                    label: item.label
                }
            })
        },
        get_recruitment_drop_down: async function(){

            let ref=this;
            let url = ref.apiUrl("api/v1/client/ajax/recruitment_drop_down");
            let jq=ref.jq();

            try {
                let res = await jq.get(url);
                this.list.job_categories=res.data.job_cats
                this.list.edu_levels=res.data.edu_levels
                this.list.edu_names=res.data.edu_names
                this.list.emp_statuses = res.data.emp_status
                this.list.resume_receives=res.data.resume_receive
                this.list.job_levels=res.data.job_levels
                this.list.work_places = res.data.work_places
                this.list.job_locations=res.data.job_locations

            } catch (error) {
            }
        },
        getEduLevel (id) {
            if(id){
                let label = ''
                this.list.edu_levels.forEach((item) => {
                    if(item.id === id){
                        label = item.label
                    }
                })
                return label
            }
        },
        getEduName (id) {
            if(id){
                let label = ''
                this.list.edu_names.forEach((item) => {
                    if(item.id === id){
                        label = item.label
                    }
                })
                return label
            }
        },

        getJobCategory(id){
            if(id){
                let label = ''
                this.list.job_categories.forEach((item) => {
                    if(item.id === id){
                        label = item.label
                    }
                })
                return label
            }
        },

        getEmpStatus(id){
            if(id){
                let label = ''
                this.list.emp_statuses.forEach((item) => {
                    if(item.id === id){
                        label = item.label
                    }
                })
                return label
            }
        },

        getResumeReceive(id){
            if(id){
                let label = ''
                this.list.resume_receives.forEach((item) => {
                    if(item.id === id){
                        label = item.label
                    }
                })
                return label
            }
        },

        getJobLevel(id){
            if(id){
                let label = ''
                this.list.job_levels.forEach((item) => {
                    if(item.id === id){
                        label = item.label
                    }
                })
                return label
            }
        },
        getWorkPlace(id){
            if(id){
                let label = ''
                this.list.work_places.forEach((item) => {
                    if(item.id === id){
                        label = item.label
                    }
                })
                return label
            }
        },

        getJobLocation(id){
            if(id) {
                let label = ''
                this.list.job_locations.forEach((item) => {
                    if (item.id === id) {
                        label = item.label
                    }
                })
                return label
            }
        },
        save_recruitment: async function () {
            let ref = this;
            let url = ref.apiUrl("api/v1/client/ajax/save_recruitment");
            let jq = ref.jq();
            try {
                let res = await jq.post(url, this.form_data);
                ref.alert(res.msg);
                ref.$router.push('/configs/recruitments');
            } catch (err) {
                ref.alert(ref.err_msg(err), "error");
            } finally {
            }
        },
    },
    created: function(){
        this.setup_urls();
        this.get_recruitment_drop_down();
    },
    mounted: function(){

        if(this.$route.params.id){
            this.get_recruitment_by_id();
        }

    }
}
</script>
<style scoped>
@import "../../../../static/frest/assets/vendor/libs/animate-css/animate.css";
@import "../../../../static/frest/assets/vendor/libs/bs-stepper/bs-stepper.css";
.btn-right{
    float:right;
}
</style>
